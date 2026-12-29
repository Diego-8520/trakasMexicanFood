#!/usr/bin/env bash
# Corrección de color de los videos de la portada, escena por escena.
# Baja la dominante amarilla de la cocina, apaga la pared celeste y lleva los clips al negro cálido del ramen.
# Uso: scripts/corregir-color.sh <carpeta-de-entrada con {clip}-1080.mp4 SIN corregir> <carpeta-de-salida> [clip…]
# Ojo: no usar como entrada un video ya corregido (la corrección se aplicaría dos veces).
set -euo pipefail

FIN="curves=master='0/0 0.12/0.055 0.5/0.49 0.85/0.87 1/0.96',vignette=PI/6.5"
AZUL="huesaturation=colors=b+c:saturation=-0.95:intensity=-0.35:strength=3"

# escena INICIO FIN temperatura(>6500 enfría) mezcla sat_amarillo sat_rojo matiz_amarillo gamma
escena() {
  local en="enable='between(t,$1,$2)'"
  echo "colortemperature=temperature=$3:mix=$4:pl=0.4:$en,huesaturation=colors=y:saturation=$5:hue=$7:strength=2:$en,huesaturation=colors=r:saturation=$6:$en,eq=gamma=$8:$en"
}
gradacion() {
  case $1 in
    hero) echo "$(escena 0 3.95 9000 .75 -.38 -.08 -5 1.08),$(escena 3.951 7.05 11200 .85 -.46 -.18 -13 1.26),eq=saturation=.84:enable='between(t,3.951,7.05)',$(escena 7.051 11.42 10200 .78 -.5 -.1 -11 1.08),$(escena 11.421 14.75 8400 .65 -.36 -.05 -9 1.02),$(escena 14.751 18.06 7600 .55 -.32 -.05 -6 1.02),$(escena 18.061 99 10000 .78 -.48 -.1 -11 1.12),$AZUL,$FIN" ;;
    birria) echo "colortemperature=temperature=7800:mix=.6,huesaturation=colors=y:saturation=-.58:hue=-14:strength=1.6,huesaturation=colors=b+c+m:saturation=-.7,eq=gamma=.82:contrast=1.08,$FIN" ;;
    volcanes) echo "huesaturation=colors=b+c:saturation=-.9:intensity=-.35,colortemperature=temperature=5700:mix=.55,eq=gamma=.68:contrast=1.12:saturation=1.05,$FIN" ;;
    gringas) echo "colortemperature=temperature=7400:mix=.5,huesaturation=colors=y:saturation=-.25,huesaturation=colors=b+c:saturation=-.5,eq=gamma=.78:contrast=1.07,$FIN" ;;
    *) echo null ;; # ramen: ya es la referencia
  esac
}
[[ "${BASH_SOURCE[0]}" != "$0" ]] && return 0

entrada=$1; salida=$2; shift 2
clips=("$@"); ((${#clips[@]})) || clips=(hero birria volcanes gringas)
mkdir -p "$salida"
# mismos ajustes de peso que scripts/procesar-media.mjs
for c in "${clips[@]}"; do
  v="split[a][b];[a]null[x];[b]scale=720:-2:flags=lanczos[y]"
  ffmpeg -v error -y -i "$entrada/$c-1080.mp4" -an -filter_complex "[0:v]$(gradacion "$c"),format=yuv420p,$v;[x]split[x1][x2];[y]split[y1][y2]" \
    -map '[x1]' -c:v libx264 -preset medium -profile:v high -crf 25 -maxrate 2400k -bufsize 4800k -movflags +faststart "$salida/$c-1080.mp4" \
    -map '[y1]' -c:v libx264 -preset medium -profile:v high -crf 27 -maxrate 1000k -bufsize 2000k -movflags +faststart "$salida/$c-720.mp4" \
    -map '[x2]' -c:v libsvtav1 -preset 7 -crf 38 -svtav1-params mbr=2000 "$salida/$c-1080.webm" \
    -map '[y2]' -c:v libsvtav1 -preset 7 -crf 42 -svtav1-params mbr=900 "$salida/$c-720.webm" 2> >(grep -v '^Svt' >&2)
done
