// Vista previa de la portada en un solo archivo .html (imágenes, fuentes y videos incluidos) para compartir sin publicar.
// Uso: npm run build && node scripts/html-unico.mjs salida.html [--archivos]
import { readFileSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const DIST = 'dist';
const MIME = { '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg' };
const leer = (ruta) => readFileSync(join(DIST, ruta));
const uri = (ruta) => `data:${MIME[extname(ruta)]};base64,${leer(ruta).toString('base64')}`;
const css = (t) => t.replace(/url\(["']?(\/[^"')]+\.woff2)["']?\)/g, (_m, r) => `url(${uri(r)})`)
  .replace(/@font-face\{[^}]*url\(\/_astro[^}]*\}/g, '');

let html = leer('index.html').toString();
html = html.replace(/<link rel="stylesheet" href="([^"]+)"[^>]*>/g, (_m, r) => `<style>${leer(r)}</style>`);
html = html.replace(/<style>([\s\S]*?)<\/style>/g, (_m, t) => `<style>${css(t)}</style>`);
html = html.replace(/<script type="module" src="([^"]+)"><\/script>/g, (_m, r) => `<script type="module">${leer(r)}</script>`);
html = html.replace(/<link rel="(?:icon|apple-touch-icon|preload|canonical|sitemap)"[^>]*>/g, '');
// Cada imagen: la versión más grande de su srcset, a 1400 px como máximo
const imagenes = [...html.matchAll(/<img [^>]*>/g)].map((m) => m[0]);
for (const img of new Set(imagenes)) {
  const srcset = img.match(/srcset="([^"]+)"/)?.[1];
  const grande = srcset ? srcset.split(', ').map((s) => s.split(' ')).sort((a, b) => parseFloat(b[1]) - parseFloat(a[1]))[0][0] : img.match(/ src="([^"]+)"/)[1];
  const buf = await sharp(leer(grande)).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
  html = html.replaceAll(img, img.replace(/ (srcset|sizes|loading)="[^"]*"/g, '').replace(/ src="[^"]+"/, ` src="data:image/webp;base64,${buf.toString('base64')}"`));
}
// Videos: con --archivos quedan al lado (videos/x.mp4); si no, viajan dentro y se abren como blob (Safari no reproduce data: URI)
const aparte = process.argv.includes('--archivos');
const clips = {};
html = html.replace(/data-src="\/videos\/([^"]+)"( data-inicio="([^"]+)")?/g, (_m, c, _i, t) => {
  if (aparte) return `src="videos/${c}.mp4${t ? `#t=${t}` : ''}" data-clip="${c}"`;
  clips[c] = leer(`videos/${c}-720.mp4`).toString('base64');
  return `data-clip="${c}"${t ? ` data-t="${t}"` : ''}`;
});
const guion = `(async()=>{const C=${JSON.stringify(clips)};const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)return;
const io=new IntersectionObserver(es=>{for(const e of es){const v=e.target;if(!e.isIntersecting){v.pause();continue}
if(!v.src&&C[v.dataset.clip]){v.src=URL.createObjectURL(new Blob([Uint8Array.from(atob(C[v.dataset.clip]),c=>c.charCodeAt(0))],{type:'video/mp4'}))+(v.dataset.t?'#t='+v.dataset.t:'')}
v.muted=true;v.addEventListener('playing',()=>v.classList.add('listo'),{once:true});v.play().catch(()=>{})}},{threshold:.2});
document.querySelectorAll('video[data-clip]').forEach(v=>io.observe(v))})()`;
html = html.replace('</body>', () => `<script>${guion}</script></body>`);
html = html.replaceAll('href="/menu"', 'href="#menu"').replaceAll('href="/"', 'href="#"'); // /menu no va en este archivo
html = html.replaceAll('data-video=', 'data-vs='); // el cargador del sitio no actúa aquí
html = html.replace('</title>', '</title><meta name="claude:search" content="Portada de Trakas Mexican Food, sitio de comida mexicana con pedidos por WhatsApp. Muestra platos con precio, el oficio de la cocina, la mascota El Chile, domicilios, adelanto de ropa y horario. Estética street-luxury en negro, hueso y rojo.">');
writeFileSync(process.argv[2], html);
console.log(`${(html.length / 1048576).toFixed(1)} MB · rutas sueltas: ${[...new Set(html.match(/(?:src|href)="\/[^"]{0,60}/g) ?? [])].join(' ') || 'ninguna'}`);
