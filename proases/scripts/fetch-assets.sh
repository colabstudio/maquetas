#!/usr/bin/env bash
# Descarga los assets del archivo de Figma "Sitio Proases" (URLs temporales del MCP de Figma).
set -euo pipefail
cd "$(dirname "$0")/../raw"
B=https://www.figma.com/api/mcp/asset
H=$B/a63c38c4-5760-4add-a8bc-5424eb7df93d
S=$B/b6aa7e30-313c-4244-8786-73792cf2900b
P=$B/ca494114-504b-4ef8-b977-d2879800e1ba
Q=$B/602b9adf-e67e-424b-ae3a-a13b3b8b4a5a
C=$B/c86716f0-99b6-4a19-b9f6-808ee65a732a
get(){ curl -sf -L -o "$1" "$2" && echo "ok  $1" || echo "ERR $1"; }
mkdir -p svg img
# SVG
get svg/chevron-down.svg      $H/11f04.svg
get svg/arrow-cyan.svg        $H/ac487.svg
get svg/arrow-light.svg       $H/173d9.svg
get svg/arrow-navy.svg        $S/26278.svg
get svg/slider-prev-light.svg $H/f36a0.svg
get svg/slider-next-light.svg $H/44497.svg
get svg/slider-prev-navy.svg  $P/65f36.svg
get svg/slider-next-navy.svg  $P/ac52d.svg
get svg/band-mask.svg         $H/c0603.svg
get svg/hero-mask.svg         $S/378e8.svg
get svg/hero-clip.svg         $P/4bf6c.svg
get svg/triangle.svg          $S/aee8e.svg
get svg/logo-territoria.svg   $H/d0d12.svg
get svg/icon-presupuesto.svg  $H/f889a.svg
get svg/icon-filter.svg       $H/907fa.svg
get svg/icon-graph.svg        $H/40db5.svg
get svg/pin.svg               $H/c92d9.svg
get svg/phone.svg             $H/42b39.svg
get svg/mail.svg              $H/ad684.svg
get svg/pin-cyan.svg          $C/f855e.svg
get svg/map-dot.svg           $C/1bedd.svg
get svg/line.svg              $Q/9b545.svg
get svg/map-mask.svg          $C/d8aae.svg
get svg/logo-header.svg       $B/e9719908-9fae-4bd4-8e47-271885fb50b9.svg
get svg/logo-footer.svg       $B/e3c7da44-520a-4274-b2c0-993d0743525c.svg
get svg/logo-avo.svg          $B/1f83a7c4-ec44-421f-8c04-51160a7d7793.svg
# Raster
get img/building-city.png     $H/5fdb8.png
get img/engineers.png         $H/87baf.png
get img/engineers-q.png       $Q/5b326.png
get img/project-tobalaba.png  $H/3e0a6.png
get img/priority.png          $H/f0c5f.png
get img/puente.png            $H/68ebc.png
get img/obra-gruesa.png       $H/3973a.png
get img/inclusion.png         $H/a226a.png
get img/client-aguasandinas.png $H/2a087.png
get img/client-iquique.png    $H/bcb09.png
get img/client-norte.png      $H/07b49.png
get img/client-metro.png      $H/65cad.png
get img/servicios-intro.png   $S/5fb3c.png
get img/servicios-hero.png    $S/500ee.png
get img/paisajismo.png        $S/e5849.png
get img/vial.png              $S/74479.png
get img/impermeabilizacion.png $S/66041.png
get img/estanques.png         $S/8dcbc.png
get img/complementarios.png   $S/5b12b.png
get img/demarcacion-banner.png $P/5de90.png
get img/demarcacion-intro.png $P/56231.png
get img/parking.png           $P/0477a.png
get img/empresa-komatsu.png   $Q/0f2af.png
get img/empresa-2.png         $Q/4b99e.png
get img/empresa-3.png         $Q/17475.png
get img/rse-1.png             $Q/0690b.png
get img/rse-2.png             $Q/87b59.png
get img/equipo.png            $Q/66314.png
get img/map.png               $C/47f01.png
