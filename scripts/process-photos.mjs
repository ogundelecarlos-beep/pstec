// Tratamento das imagens antigas do briefing e dos PNGs consolidados de dez/2026.
// As novas imagens de estúdio e as vistas explodidas são convertidas sem recorte
// ou alteração de conteúdo, preservando as anotações e a composição original.
// Uso: npm run media
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'public/media/fotos-originais';
const OUT = 'public/media/fotos';
mkdirSync(OUT, { recursive: true });

const jobs = [
  { src: '2.png', out: 'conexao-laminada', crop: { left: 20, top: 0, width: 160, height: 425 } },
  { src: '2.png', out: 'cordoalha-terminais', crop: { left: 165, top: 0, width: 146, height: 425 } },
  { src: '3.png', out: 'conjunto-cordoalha', crop: { left: 95, top: 0, width: 170, height: 429 } },
  { src: '4.png', out: 'barra-aluminio', crop: { left: 40, top: 80, width: 220, height: 300 } },
  { src: '5.png', out: 'contato-cordoalha', crop: { left: 45, top: 0, width: 120, height: 214 } },
];

const SCALE = 3;

for (const j of jobs) {
  const w = j.crop.width * SCALE;
  const h = j.crop.height * SCALE;
  const info = await sharp(`${SRC}/${j.src}`)
    .extract(j.crop)
    .median(3)
    .resize(w, h, { kernel: 'lanczos3' })
    .normalise({ lower: 1, upper: 99 })
    .modulate({ brightness: 1.04, saturation: 1.12 })
    .sharpen({ sigma: 1.4, m1: 0.6, m2: 2.2 })
    .webp({ quality: 82 })
    .toFile(`${OUT}/${j.out}.webp`);
  console.log(j.out, info.width, info.height, `${Math.round(info.size / 1024)} KB`);
}

const partsOut = `${OUT}/pecas`;
mkdirSync(partsOut, { recursive: true });

// PEÇAS 01–04: fotos pendentes, sem gerar imagens fictícias.
// PEÇAS 05–07: somente a vista explodida é substituída por estes PNGs;
// as imagens principais pré-existentes permanecem como apoio a confirmar.
const parts = [
  { src: 'Esfera Anticorona_ Vista Explodida.png', out: 'esfera-anticorona-vista-explodida' },
  { src: 'Peça 06_ Eixo com Alavanca.png', out: 'eixo-alavanca-acionamento-vista-explodida' },
  { src: 'Contato Elétrico Tipo Garra_ Vista Explodida.png', out: 'contato-garra-base-roscada-vista-explodida' },
  { src: 'Presilhas metálicas em múltiplas vistas.png', out: 'lamina-elastica-contato' },
  { src: 'Conector flexível de cobre laminado em S.png', out: 'conexao-flexivel-laminada' },
  { src: 'Suporte de Cobre Usinado em Estúdio.png', out: 'placa-condutora-recortes' },
  { src: 'Conector metálico curvo com quatro furos.png', out: 'conexao-compensacao-dilatacao' },
  { src: 'Conector de barramento laminado em S.png', out: 'conexao-laminada-s' },
];

for (const part of parts) {
  const info = await sharp(`${SRC}/${part.src}`)
    .resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(`${partsOut}/${part.out}.webp`);
  console.log(part.out, info.width, info.height, `${Math.round(info.size / 1024)} KB`);
}
