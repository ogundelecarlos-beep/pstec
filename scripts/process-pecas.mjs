// Fotos das 12 peças enviadas pela PSTEC (dez/2026).
// Copia para public/media/fotos/pecas/, redimensiona e converte para webp.
// A imagem 3 traz as peças 03 (cordoalha) e 04 (malha trançada) juntas: é recortada em duas.
// Uso: node scripts/process-pecas.mjs <pasta-com-1.webp…14.webp>
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = process.argv[2];
if (!SRC) throw new Error('Informe a pasta das imagens recebidas');
const OUT = 'public/media/fotos/pecas';
mkdirSync(OUT, { recursive: true });

const jobs = [
  { src: '1.webp', out: 'carcaca-flangeada-aluminio' },
  { src: '2.webp', out: 'conexao-jumper' },
  { src: '3.webp', out: 'conexao-flexivel-cordoalha', crop: { left: 40, top: 320, width: 1520, height: 452 } },
  { src: '3.webp', out: 'conexao-flexivel-malha-trancada', crop: { left: 40, top: 772, width: 1520, height: 463 } },
  { src: '4.webp', out: 'esfera-anticorona' },
  { src: '5.webp', out: 'eixo-alavanca-acionamento' },
  { src: '6.webp', out: 'contato-garra-base-roscada' },
  { src: '7.webp', out: 'lamina-elastica-contato' },
  { src: '8.webp', out: 'conexao-flexivel-laminada' },
  { src: '9.webp', out: 'placa-condutora-recortes' },
  { src: '10.webp', out: 'conexao-compensacao-dilatacao' },
  { src: '11.webp', out: 'conexao-laminada-s' },
  { src: '12.webp', out: 'esfera-anticorona-vista-explodida' },
  { src: '13.webp', out: 'eixo-alavanca-acionamento-vista-explodida' },
  { src: '14.webp', out: 'contato-garra-base-roscada-vista-explodida' },
];

for (const j of jobs) {
  const meta = await sharp(`${SRC}/${j.src}`).metadata();
  let img = sharp(`${SRC}/${j.src}`);
  if (j.crop) img = img.extract(j.crop);
  const info = await img
    .resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(`${OUT}/${j.out}.webp`);
  console.log(j.out, `${meta.width}x${meta.height} ->`, info.width, info.height, `${Math.round(info.size / 1024)} KB`);
}
