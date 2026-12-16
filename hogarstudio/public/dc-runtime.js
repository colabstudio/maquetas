/*
 * Runtime mínimo para las pantallas exportadas del canvas de Claude (formato .dc.html).
 * Reemplaza los {{huecos}} de estilos, textos y eventos con lo que devuelve renderVals()
 * y vuelve a pintar solo lo que cambió cada vez que la lógica llama a setState().
 */
(function () {
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;

  function lookup(vals, path) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.'), v = vals;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }

  function interpolate(tpl, vals) {
    return tpl.replace(HOLE, function (_, p) {
      var v = lookup(vals, p);
      return v == null || v === false ? '' : String(v);
    });
  }

  function DCLogic(props) {
    this.props = props || {};
    this.state = {};
  }
  DCLogic.prototype.setState = function (update, cb) {
    var self = this;
    (self.__queue || (self.__queue = [])).push([update, cb]);
    if (self.__scheduled) return;
    self.__scheduled = true;
    Promise.resolve().then(function () { self.__flush(); });
  };
  DCLogic.prototype.forceUpdate = function (cb) {
    this.setState({}, cb);
  };
  DCLogic.prototype.__flush = function () {
    this.__scheduled = false;
    var q = this.__queue || [];
    this.__queue = [];
    if (!q.length) return;
    var prevState = this.state, next = Object.assign({}, prevState), cbs = [];
    q.forEach(function (item) {
      var u = typeof item[0] === 'function' ? item[0].call(this, next, this.props) : item[0];
      if (u) Object.assign(next, u);
      if (item[1]) cbs.push(item[1]);
    }, this);
    this.state = next;
    this.__render();
    if (this.componentDidUpdate) this.componentDidUpdate(this.props, prevState);
    cbs.forEach(function (cb) { cb.call(this); }, this);
  };
  DCLogic.prototype.__render = function () {
    var vals = (this.renderVals && this.renderVals()) || {};
    this.__vals = vals;
    this.__bindings.forEach(function (b) { b(vals); });
  };

  function bind(root, inst) {
    var bindings = [];

    // Estilos con huecos (data-dc-style) → cssText, solo si cambia
    root.querySelectorAll('[data-dc-style]').forEach(function (el) {
      var tpl = el.getAttribute('data-dc-style'), last = null;
      el.removeAttribute('data-dc-style');
      bindings.push(function (vals) {
        var css = interpolate(tpl, vals);
        if (css !== last) { el.style.cssText = css; last = css; }
      });
    });

    // Otros atributos con huecos (data-dc-attr-*)
    root.querySelectorAll('*').forEach(function (el) {
      Array.prototype.slice.call(el.attributes).forEach(function (a) {
        if (a.name.indexOf('data-dc-attr-') !== 0) return;
        var name = a.name.slice(13), tpl = a.value, last = null;
        el.removeAttribute(a.name);
        bindings.push(function (vals) {
          var v = interpolate(tpl, vals);
          if (v !== last) { el.setAttribute(name, v); last = v; }
        });
      });
    });

    // Eventos (data-dc-on-*) → un listener estable que llama al handler vigente
    root.querySelectorAll('*').forEach(function (el) {
      Array.prototype.slice.call(el.attributes).forEach(function (a) {
        if (a.name.indexOf('data-dc-on-') !== 0) return;
        var type = a.name.slice(11), path = a.value;
        el.removeAttribute(a.name);
        el.addEventListener(type, function (e) {
          var fn = lookup(inst.__vals || {}, path);
          if (typeof fn === 'function') return fn(e);
        }, type === 'wheel' || type === 'scroll' ? { passive: true } : false);
      });
    });

    // Textos con huecos
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var texts = [];
    while (walker.nextNode()) {
      if (walker.currentNode.nodeValue.indexOf('{{') !== -1) texts.push(walker.currentNode);
    }
    texts.forEach(function (node) {
      var tpl = node.nodeValue, last = null;
      bindings.push(function (vals) {
        var v = interpolate(tpl, vals);
        if (v !== last) { node.nodeValue = v; last = v; }
      });
    });

    return bindings;
  }

  function fit(frame, opts) {
    var vw = window.innerWidth, vh = window.innerHeight, s, h;
    if (opts.mobile && vw >= 768) {
      // Pantalla móvil vista en un computador: se muestra entera, como un teléfono
      s = Math.min(vw / opts.width, vh / opts.height);
      h = opts.height;
    } else {
      // Llena todo el ancho; el alto se estira hasta el borde de la ventana
      s = vw / opts.width;
      h = vh / s;
      var minH = opts.mobile ? 560 : 640;
      if (h < minH) { h = minH; s = vh / h; }
    }
    frame.style.width = opts.width + 'px';
    frame.style.height = h + 'px';
    frame.style.setProperty('--hs-h', h + 'px');
    frame.style.transform = 'scale(' + s + ')';
  }

  window.DCLogic = DCLogic;
  window.DC = {
    mount: function (frame, Component, props, opts) {
      var resize = function () { fit(frame, opts); };
      resize();
      window.addEventListener('resize', resize);
      var inst = new Component(props);
      if (!inst.state) inst.state = {};
      inst.__bindings = bind(frame, inst);
      inst.__render();
      if (inst.componentDidMount) inst.componentDidMount();
      // #conversemos abre el formulario de contacto de la pantalla
      var talk = function () {
        if (location.hash !== '#conversemos') return;
        history.replaceState(null, '', location.pathname + location.search);
        var open = inst.__vals && inst.__vals.openDrawer;
        if (inst.state.menu) inst.setState({ menu: false });
        if (typeof open === 'function') open();
      };
      talk();
      window.addEventListener('hashchange', talk);
      // Al volver con el botón Atrás, partir de cero en vez de mostrar la animación de salida
      window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });
      return inst;
    }
  };
})();
