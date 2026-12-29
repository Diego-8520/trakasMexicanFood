"""Quita las dos banderas del logo editando solo esos píxeles (la placa negra queda intacta).
Entrada: marca/logo/v2-con-banderas/{logo,logo-sticker}.png -> salida: marca/logo/. Requiere numpy y Pillow."""
from pathlib import Path
import numpy as np
from PIL import Image

LOGOS = Path(__file__).resolve().parent.parent / "marca" / "logo"
# Cajas de cada bandera (lienzo de 2000 px); su borde es placa negra pura en ambos archivos
CAJAS = [(296, 1680, 486, 1845), (1630, 1585, 1822, 1745)]

for nombre in ("logo", "logo-sticker"):
    im = np.array(Image.open(LOGOS / "v2-con-banderas" / f"{nombre}.png").convert("RGBA"))
    for x0, y0, x1, y1 in CAJAS:
        caja = im[y0:y1, x0:x1]
        borde = np.concatenate([caja[0], caja[-1], caja[:, 0], caja[:, -1]])
        assert borde[:, :3].max() == 0 and borde[:, 3].min() == 255, "la caja toca algo más que la bandera"
        caja[:] = (0, 0, 0, 255)
    Image.fromarray(im).save(LOGOS / f"{nombre}.png", optimize=True)
