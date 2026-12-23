#!/usr/bin/env python3
"""Convierte las pantallas del canvas de Claude (.dc.html) en páginas estáticas para public/.

Uso: python3 scripts/convert-canvas.py <carpeta con los .dc.html>
Las imágenes del canvas (/_blob/<id>) deben estar en public/assets/<id>.jpg|.svg.
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
PUBLIC = os.path.join(HERE, '..', 'public')
ASSETS = os.path.join(PUBLIC, 'assets')

# pantalla del canvas -> (página, título, pareja escritorio/móvil, es móvil)
PAGES = {
    'Main':             ('index.html',            'Portada',    'movil.html',            False),
    'Mobile':           ('movil.html',            'Portada',    'index.html',            True),
    'Fotografia':       ('fotografia.html',       'Fotografía', 'fotografia-movil.html', False),
    'Fotografia-movil': ('fotografia-movil.html', 'Fotografía', 'fotografia.html',       True),
    'Tatuajes':         ('tatuajes.html',         'Tattoo',     'tatuajes-movil.html',   False),
    'Tatuajes-movil':   ('tatuajes-movil.html',   'Tattoo',     'tatuajes.html',         True),
    'Nosotros':         ('nosotros.html',         'Nosotros',   'nosotros-movil.html',   False),
    'Nosotros-movil':   ('nosotros-movil.html',   'Nosotros',   'nosotros.html',         True),
}

EVENTS = {
    'onClick': 'click', 'onMouseEnter': 'mouseenter', 'onMouseLeave': 'mouseleave',
    'onSubmit': 'submit', 'onScroll': 'scroll', 'onWheel': 'wheel', 'onFocus': 'focus',
    'onBlur': 'blur', 'onMouseMove': 'mousemove', 'onInput': 'input', 'onChange': 'input',
    'onKeyDown': 'keydown',
}


def asset(m):
    bid = m.group(1)
    for ext in ('jpg', 'svg', 'png'):
        if os.path.exists(os.path.join(ASSETS, f'{bid}.{ext}')):
            return f'assets/{bid}.{ext}'
    raise SystemExit(f'Falta la imagen {bid} en public/assets')


INSTAGRAM = 'https://www.instagram.com/hogar.studio/'
EMAIL = 'mailto:hola@hogarstudio.art'


CONTACT_CSS = '''<style>
.hs-contacto{text-decoration:underline transparent;text-underline-offset:5px;transition:color 200ms,text-decoration-color 200ms,border-color 200ms}
.hs-contacto[style*="border-bottom"]{text-decoration:none}
.hs-contacto:hover,.hs-contacto:focus-visible,.hs-contacto:active{color:#ffd449;text-decoration-color:#ffd449;border-color:#ffd449!important}
</style>'''


def link_contacts(tpl, name, mobile):
    """Conecta los links que en el canvas quedaron en href="#"."""
    home = 'movil.html' if mobile else 'index.html'
    # Sin formulario en la pantalla, "Conversemos" abre el de Nosotros
    talk = 'nosotros.html#conversemos' if name == 'Main' else '#conversemos'

    def a(m):
        attrs, inner = m.group(1), m.group(2)
        text = re.sub(r'<[^>]+>', '', inner).strip()
        if 'aria-label="Hogar Studio, inicio"' in attrs:
            href, extra = home, ''
        elif text.startswith('Instagram'):
            href, extra = INSTAGRAM, ' target="_blank" rel="noopener"'
        elif text.startswith('hola@') or text.startswith('Correo'):
            href, extra = EMAIL, ''
        elif text.startswith('WhatsApp') or text.startswith('Contacto'):
            href, extra = talk, ''
        else:
            return m.group(0)
        return f'<a href="{href}"{extra}{attrs}>{inner}</a>'

    tpl = re.sub(r'<a href="#"([^>]*)>(.*?)</a>', a, tpl, flags=re.S)
    if name == 'Main':
        # En la portada, <main> cubre toda la pantalla y tapaba los links del menú superior
        tpl = tpl.replace('<header data-dc-style="position: absolute;', '<header data-dc-style="z-index: 4; position: absolute;', 1)
    tpl = tpl.replace('hola@hogar.studio', 'hola@hogarstudio.art')  # hogar.studio no es de Hogar
    tpl = tpl.replace('<span>hola@hogarstudio.art</span>', f'<a href="{EMAIL}">hola@hogarstudio.art</a>')
    tpl = tpl.replace('<span>WhatsApp</span>', f'<a href="{talk}">WhatsApp</a>')
    if not mobile:
        # Links de correo y WhatsApp: en escritorio se subrayan y pasan a amarillo (ver CONTACT_CSS)
        tpl = re.sub(r'<a (?=[^>]*>(?:WhatsApp|Correo|hola@hogarstudio\.art)</a>)', '<a class="hs-contacto" ', tpl)
    return tpl


def convert(src, name):
    page, title, pair, mobile = PAGES[name]
    s = open(src, encoding='utf-8').read()
    helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S).group(1).strip()
    tpl = re.search(r'</helmet>(.*?)</x-dc>', s, re.S).group(1).strip()
    m = re.search(r"<script type=\"text/x-dc\"[^>]*data-props='([^']*)'[^>]*>(.*?)</script>", s, re.S)
    meta, code = json.loads(m.group(1)), m.group(2).strip()
    w, h = meta['$preview']['width'], meta['$preview']['height']
    props = {k: v.get('default') for k, v in meta.items() if not k.startswith('$') and isinstance(v, dict)}

    def attr(mm):
        key, val = mm.group(1), mm.group(2)
        if '{{' not in val:
            return mm.group(0)
        if key == 'style':
            return f' data-dc-style="{val}"'
        if key in EVENTS:
            return f' data-dc-on-{EVENTS[key]}="{val.strip("{} ")}"'
        if key.startswith('on'):
            raise SystemExit(f'Evento sin mapear: {key}')
        return f' data-dc-attr-{key}="{val}"'

    tpl = re.sub(r'\s([\w:-]+)="([^"]*)"', attr, tpl)
    # La raíz toma el alto del marco (en el teléfono crece al alto de la pantalla)
    tpl = tpl.replace(f'height: {h}px', 'height: 100%', 1)
    # Otros elementos del alto de la pantalla siguen el alto real del marco
    tpl = tpl.replace(f'height: {h}px', f'height: var(--hs-h, {h}px)')
    # La salida de la portada centra la palabra elegida en el marco, sea cual sea su alto
    code = code.replace(f'scrollTop / {h})', 'scrollTop / e.currentTarget.clientHeight)')
    code = code.replace(f'Math.round({h // 2} -', "Math.round(document.getElementById('hs-frame').offsetHeight / 2 -")

    def fix(text):
        text = re.sub(r'/_blob/([0-9a-f]{32})', asset, text)
        text = re.sub(r'href="([\w-]+)\.dc\.html"', lambda mm: f'href="{PAGES[mm.group(1)][0]}"', text)
        return text

    helmet, tpl = fix(helmet), fix(tpl)
    tpl = link_contacts(tpl, name, mobile)
    # En pantallas angostas, la versión de escritorio salta a su pareja móvil.
    # Las pantallas móviles se pueden ver en cualquier pantalla.
    redirect = '' if mobile else f"if (window.innerWidth < 768) location.replace('{pair}');"
    opts = json.dumps({'width': w, 'height': h, 'mobile': mobile})

    html = f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>Hogar Studio · {title}</title>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
{'<script>' + redirect + '</script>' + chr(10) if redirect else ''}{helmet}{'' if mobile else chr(10) + CONTACT_CSS}
<style>
html, body {{ margin: 0; height: 100%; background: #171615; overflow: hidden; }}
#hs-stage {{ position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; overflow: hidden; }}
#hs-frame {{ flex: none; position: relative; transform-origin: center center; }}
</style>
</head>
<body>
<div id="hs-stage"><div id="hs-frame" style="width: {w}px; height: {h}px">
{tpl}
</div></div>
<script src="dc-runtime.js"></script>
<script>
(function () {{
{code}
DC.mount(document.getElementById('hs-frame'), Component, {json.dumps(props)}, {opts});
}})();
</script>
</body>
</html>
'''
    open(os.path.join(PUBLIC, page), 'w', encoding='utf-8').write(html)
    print(name, '->', page)


if __name__ == '__main__':
    folder = sys.argv[1]
    for name in PAGES:
        convert(os.path.join(folder, f'{name}.dc.html'), name)
