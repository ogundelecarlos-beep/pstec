import type { ExplodedView, Field, MediaAsset, Product, ProductFamily } from './types';

/**
 * Catálogo com as 12 peças enviadas pela PSTEC (dez/2026).
 * Textos (categoria, material provável, função, descrição, aplicações e
 * observação) transcritos da lista enviada. A própria PSTEC marcou nome técnico,
 * material, dimensões e aplicação como “sujeitos à confirmação”: por isso todos
 * os campos ficam com status `briefing` e aparecem com o selo “A validar”.
 * Nada foi completado por conta própria: o que não veio na lista fica null.
 */

const SOURCE = 'Dados consolidados das peças (20/12/2026) — sujeitos à confirmação da PSTEC';

export const families: ProductFamily[] = [
  {
    id: 'conexoes',
    shortName: 'Conexões e condutores',
    name: 'Conexões e condutores elétricos',
    summary: 'Conexões rígidas e flexíveis — cordoalhas, malhas trançadas e conexões laminadas — para continuidade elétrica entre componentes.',
    status: 'aprovado',
  },
  {
    id: 'barramentos',
    shortName: 'Barramentos',
    name: 'Barramentos e componentes condutores',
    summary: 'Placas e peças condutoras conformadas para integração em conjuntos elétricos.',
    status: 'aprovado',
  },
  {
    id: 'contatos',
    shortName: 'Contatos',
    name: 'Contatos e componentes de contato',
    summary: 'Contatos elétricos e lâminas de contato para equipamentos de manobra.',
    status: 'aprovado',
  },
  {
    id: 'acionamento',
    shortName: 'Acionamento',
    name: 'Componentes mecânicos de acionamento',
    summary: 'Eixos, alavancas e acoplamentos que transmitem movimento e torque a mecanismos de manobra.',
    status: 'aprovado',
  },
  {
    id: 'campo-eletrico',
    shortName: 'Campo elétrico',
    name: 'Proteção e controle do campo elétrico',
    summary: 'Componentes que distribuem o campo elétrico e reduzem o efeito corona em equipamentos de alta tensão.',
    status: 'aprovado',
  },
  {
    id: 'estruturais',
    shortName: 'Estruturais',
    name: 'Componentes estruturais industriais',
    summary: 'Carcaças e estruturas para alojamento, sustentação e fixação de componentes.',
    status: 'aprovado',
  },
];

const given = <T,>(value: T): Field<T> => ({ value, status: 'briefing', source: SOURCE });

const pending = <T,>(note = 'Sob consulta — a confirmar pela PSTEC'): Field<T> => ({
  value: null,
  status: 'pendente',
  note,
});

const photo = (slug: string, width: number, height: number, alt: string, label = 'Imagem recebida'): MediaAsset => ({
  id: `photo-${slug}`,
  src: `/media/fotos/pecas/${slug}.webp`,
  width,
  height,
  alt,
  kind: 'foto-real-provisoria',
  label,
});

const awaitingPhoto = (slug: string, name: string): MediaAsset => ({
  id: `photo-${slug}`,
  src: null,
  width: 1254,
  height: 1254,
  alt: `Foto de ${name} pendente`,
  kind: 'placeholder',
  label: 'Foto pendente',
});

const exploded = (
  slug: string,
  alt: string,
  components: string[],
  materialNote: string,
  viewFunction: string,
  application: string,
): ExplodedView => ({
  image: {
    id: `exploded-${slug}`,
    src: `/media/fotos/pecas/${slug}-vista-explodida.webp`,
    width: 1254,
    height: 1254,
    alt,
    kind: 'ilustracao',
    label: 'Vista explodida ilustrativa',
    caption: 'Representação ilustrativa; composição, material e encaixes sujeitos à validação da PSTEC. Não é desenho técnico aprovado.',
  },
  components,
  materialNote,
  function: viewFunction,
  application,
});

/** Campos que nenhuma peça trouxe na lista. */
const notInformed = {
  dimensions: pending<string>('Dimensões sob consulta'),
  finish: pending<string>('Acabamento a confirmar'),
  technicalDocument: pending<string>('Documento técnico não disponível'),
};

export const products: Product[] = [
  {
    slug: 'carcaca-flangeada-aluminio',
    code: '01',
    name: 'Carcaça flangeada de alumínio',
    family: 'estruturais',
    category: 'Componentes estruturais industriais',
    summary: 'Alojamento, sustentação e fixação de componentes mecânicos e eletromecânicos.',
    description:
      'Carcaça metálica com estrutura soldada, flanges usinadas e furações destinadas à montagem e integração de componentes em equipamentos industriais.',
    image: photo('carcaca-flangeada-aluminio', 1400, 933, 'Carcaça flangeada de alumínio', 'Imagem de apoio — a confirmar'),
    materials: given(['Alumínio']),
    function: given('Alojamento, sustentação e fixação de componentes mecânicos e eletromecânicos.'),
    features: given(['Estrutura soldada', 'Flanges usinadas', 'Furações para montagem e integração de componentes']),
    applications: given(['Equipamentos do setor de energia elétrica']),
    ...notInformed,
    reviewNote: 'Nome técnico, material e aplicação sujeitos à confirmação pela PSTEC.',
    status: 'briefing',
    keywords: ['carcaça', 'flange', 'alumínio', 'estrutura', 'soldada', 'usinada'],
  },
  {
    slug: 'conexao-jumper',
    code: '02',
    name: 'Conexão Jumper',
    family: 'conexoes',
    category: 'Conexões e condutores elétricos',
    summary: 'Conexão elétrica entre dois pontos, garantindo a continuidade do circuito.',
    description:
      'Conexão metálica composta por duas lâminas condutoras sobrepostas, com corpo levemente curvado e extremidades dobradas para integração aos pontos de contato elétrico.',
    image: photo('conexao-jumper', 1400, 1400, 'Conexão jumper', 'Imagem de apoio — a confirmar'),
    marking: given('Código de identificação 620.712736 · código adicional 5-02-00799'),
    materials: given(['Cobre']),
    function: given('Estabelecer a conexão elétrica entre dois pontos, permitindo a passagem de corrente e garantindo a continuidade do circuito.'),
    features: given(['Duas lâminas condutoras sobrepostas', 'Corpo levemente curvado', 'Extremidades dobradas para os pontos de contato']),
    applications: given([
      'Equipamentos de geração, transmissão e distribuição de energia elétrica',
      'Sistemas de conexão e manobra',
    ]),
    ...notInformed,
    reviewNote: 'Material, dimensões, capacidade de corrente e aplicação específica sujeitos à confirmação pela PSTEC.',
    status: 'briefing',
    keywords: ['jumper', 'conexão', 'cobre', 'lâminas', '620.712736', '5-02-00799'],
  },
  {
    slug: 'conexao-flexivel-cordoalha',
    code: '03',
    name: 'Conexão flexível de cordoalha',
    family: 'conexoes',
    category: 'Conexões e condutores elétricos',
    summary: 'Conduz corrente entre componentes permitindo movimentações mecânicas e absorção de vibrações.',
    description:
      'Condutor flexível composto por fios metálicos encordoados, com terminais tipo olhal e um furo de fixação em cada extremidade.',
    image: photo('conexao-flexivel-cordoalha', 1400, 416, 'Conexão flexível de cordoalha', 'Imagem de apoio — a confirmar'),
    marking: given('Marcação do terminal: ES-240'),
    materials: given(['Cobre estanhado']),
    function: given('Conduzir corrente elétrica entre componentes, permitindo movimentações mecânicas e absorção de vibrações.'),
    features: given(['Fios metálicos encordoados', 'Terminais tipo olhal', 'Um furo de fixação em cada extremidade']),
    applications: given(['Barramentos', 'Chaves seccionadoras', 'Equipamentos de transmissão e distribuição de energia']),
    ...notInformed,
    reviewNote: 'Material, dimensões e capacidade de corrente sujeitos à confirmação pela PSTEC.',
    status: 'briefing',
    keywords: ['cordoalha', 'flexível', 'olhal', 'estanhado', 'ES-240', 'terminal'],
  },
  {
    slug: 'conexao-flexivel-malha-trancada',
    code: '04',
    name: 'Conexão flexível de malha trançada',
    family: 'conexoes',
    category: 'Conexões e condutores elétricos',
    summary: 'Continuidade elétrica entre componentes, acomodando vibrações, movimentações e dilatações térmicas.',
    // A descrição recebida termina em “e dois”; conservar o trecho sem completar por inferência.
    description:
      'Condutor flexível constituído por fios metálicos trançados, com terminais planos prensados e dois [INCOMPLETO — pendente de confirmação].',
    image: photo('conexao-flexivel-malha-trancada', 1400, 426, 'Conexão flexível de malha trançada', 'Imagem de apoio — a confirmar'),
    materials: given(['Cobre estanhado']),
    function: given('Garantir a continuidade elétrica entre componentes, acomodando vibrações, movimentações mecânicas e dilatações térmicas.'),
    features: given(['Fios metálicos trançados', 'Terminais planos prensados']),
    applications: pending('Aplicação não informada — a confirmar pela PSTEC'),
    ...notInformed,
    reviewNote: 'Texto cortado após “e dois”; aguardar confirmação da PSTEC para completar a descrição e a aplicação.',
    status: 'briefing',
    keywords: ['malha', 'trançada', 'flexível', 'estanhado', 'terminal'],
  },
  {
    slug: 'esfera-anticorona',
    code: '05',
    name: 'Esfera anticorona',
    family: 'campo-eletrico',
    category: 'Componentes de proteção e controle do campo elétrico',
    summary: 'Distribui o campo elétrico de forma mais uniforme e minimiza o efeito corona em alta tensão.',
    description:
      'Componente metálico constituído por uma estrutura esférica, haste tubular com furações e base circular de geometria arredondada.',
    image: photo('esfera-anticorona', 1254, 1254, 'Imagem de apoio da esfera anticorona metálica', 'Imagem de apoio — a confirmar'),
    exploded: exploded(
      'esfera-anticorona',
      'Vista explodida ilustrativa da esfera anticorona: esfera, haste tubular e base de fixação',
      ['Esfera metálica', 'Haste tubular', 'Base de fixação'],
      'Alumínio',
      'Uniformizar o campo elétrico e reduzir o efeito corona',
      'Equipamentos de alta tensão e subestações elétricas',
    ),
    materials: given(['Alumínio']),
    function: given('Distribuir o campo elétrico de maneira mais uniforme, reduzindo a concentração de cargas elétricas e minimizando o efeito corona em equipamentos de alta tensão.'),
    features: given(['Estrutura esférica', 'Haste tubular com furações', 'Base circular de geometria arredondada']),
    applications: given([
      'Chaves seccionadoras de alta tensão',
      'Subestações elétricas',
      'Sistemas de transmissão de energia',
      'Equipamentos de alta e extra-alta tensão',
    ]),
    ...notInformed,
    reviewNote: 'Denominação técnica, material, dimensões, classe de tensão e encaixes sujeitos à validação da PSTEC.',
    status: 'briefing',
    keywords: ['anticorona', 'esfera', 'corona', 'alta tensão', 'campo elétrico', 'alumínio'],
  },
  {
    slug: 'eixo-alavanca-acionamento',
    code: '06',
    name: 'Eixo com alavanca de acionamento',
    family: 'acionamento',
    category: 'Componentes mecânicos de acionamento',
    probableFunction: true,
    summary: 'Função provável: transmitir movimentos mecânicos e torque para o acionamento de mecanismos.',
    description:
      'Conjunto metálico composto por corpo cilíndrico com furações de fixação, acoplamento transversal e haste curva com extremidade usinada.',
    image: photo('eixo-alavanca-acionamento', 1254, 1254, 'Imagem de apoio do eixo com alavanca de acionamento', 'Imagem de apoio — a confirmar'),
    exploded: exploded(
      'eixo-alavanca-acionamento',
      'Vista explodida ilustrativa do eixo com alavanca: eixo cilíndrico, acoplamento e alavanca de acionamento',
      ['Eixo cilíndrico', 'Acoplamento', 'Alavanca de acionamento'],
      'Aço usinado',
      'Transmitir movimentos mecânicos e torque para mecanismos de acionamento',
      'Chaves seccionadoras e equipamentos de manobra elétrica',
    ),
    materials: given(['Aço ou aço inoxidável']),
    function: given('Transmitir movimentos mecânicos e torque para o acionamento de mecanismos industriais.'),
    features: given(['Corpo cilíndrico com furações de fixação', 'Acoplamento transversal', 'Haste curva com extremidade usinada']),
    applications: given([
      'Chaves seccionadoras',
      'Sistemas de acionamento mecânico',
      'Equipamentos de manobra elétrica',
      'Mecanismos de transmissão de movimento',
    ]),
    ...notInformed,
    reviewNote: 'Nome técnico, material, dimensões, componentes e encaixes sujeitos à validação da PSTEC.',
    status: 'briefing',
    keywords: ['eixo', 'alavanca', 'acionamento', 'torque', 'acoplamento', 'aço'],
  },
  {
    slug: 'contato-garra-base-roscada',
    code: '07',
    name: 'Contato elétrico tipo garra com base roscada',
    family: 'contatos',
    category: 'Contatos e conexões elétricas',
    probableFunction: true,
    summary: 'Função provável: receber e estabelecer contato com um componente condutor, permitindo a passagem de corrente.',
    description:
      'Componente metálico formado por uma garra com duas lâminas paralelas, abertura central alongada e base cilíndrica com rosca externa para montagem e fixação.',
    image: photo('contato-garra-base-roscada', 1254, 1254, 'Imagem de apoio do contato tipo garra com base roscada', 'Imagem de apoio — a confirmar'),
    exploded: exploded(
      'contato-garra-base-roscada',
      'Vista explodida ilustrativa do contato tipo garra: garra de contato e base roscada de fixação',
      ['Garra de contato', 'Base roscada de fixação'],
      'Cobre e aço',
      'Estabelecer contato elétrico entre componentes condutores',
      'Chaves seccionadoras e equipamentos de manobra elétrica',
    ),
    materials: given(['Cobre ou liga de cobre, com base metálica usinada']),
    function: given('Receber e estabelecer contato com um componente condutor, permitindo a passagem de corrente elétrica.'),
    features: given(['Garra com duas lâminas paralelas', 'Abertura central alongada', 'Base cilíndrica com rosca externa']),
    applications: given([
      'Chaves seccionadoras',
      'Equipamentos de manobra elétrica',
      'Sistemas de transmissão e distribuição de energia',
      'Conjuntos de contatos elétricos industriais',
    ]),
    ...notInformed,
    reviewNote: 'Nome técnico, composição, capacidade, componentes e encaixes sujeitos à validação da PSTEC.',
    status: 'briefing',
    keywords: ['contato', 'garra', 'rosca', 'cobre', 'seccionadora'],
  },
  {
    slug: 'lamina-elastica-contato',
    code: '08',
    name: 'Lâmina elástica de contato',
    family: 'contatos',
    category: 'Componentes de contato e acionamento eletromecânico',
    probableFunction: true,
    summary: 'Função provável: exercer pressão elástica, auxiliar o encaixe e manter o contato ou a retenção entre componentes.',
    description:
      'Componente fabricado em lâmina metálica conformada em formato de U, com extremidade de engate, torção intermediária e furações para fixação.',
    image: photo('lamina-elastica-contato', 1254, 1254, 'Imagem de apoio de presilhas metálicas em múltiplas vistas', 'Imagem de apoio — a confirmar'),
    materials: given(['Aço inoxidável ou liga metálica com propriedades elásticas']),
    function: given('Exercer pressão elástica, auxiliar no encaixe e manter o contato ou a retenção entre componentes de um mecanismo.'),
    features: given(['Lâmina conformada em U', 'Extremidade de engate', 'Torção intermediária', 'Furações para fixação']),
    applications: given([
      'Chaves seccionadoras',
      'Mecanismos de manobra elétrica',
      'Conjuntos de contatos auxiliares',
      'Sistemas de engate e retenção',
    ]),
    ...notInformed,
    reviewNote: 'Nome técnico, material e função específica sujeitos à confirmação pela PSTEC.',
    status: 'briefing',
    keywords: ['lâmina', 'mola', 'elástica', 'contato', 'engate', 'inox'],
  },
  {
    slug: 'conexao-flexivel-laminada',
    code: '09',
    name: 'Conexão flexível laminada de cobre',
    family: 'conexoes',
    category: 'Conexões e condutores elétricos',
    summary: 'Conduz corrente compensando dilatações térmicas, vibrações e pequenos deslocamentos.',
    description:
      'Conexão elétrica flexível composta por múltiplas lâminas metálicas sobrepostas, com curvatura central e terminais planos contendo quatro furos de fixação em cada extremidade, totalizando oito furos.',
    image: photo('conexao-flexivel-laminada', 1254, 1254, 'Conexão flexível de lâminas de cobre sobrepostas com terminais de quatro furos'),
    materials: given(['Lâminas de cobre com terminais de acabamento metálico, possivelmente estanhados']),
    function: given('Conduzir corrente elétrica entre componentes, compensando dilatações térmicas, vibrações e pequenos deslocamentos mecânicos.'),
    features: given(['Múltiplas lâminas sobrepostas', 'Curvatura central', 'Terminais planos com quatro furos cada (oito no total)']),
    applications: given([
      'Barramentos elétricos',
      'Chaves seccionadoras',
      'Subestações elétricas',
      'Equipamentos de alta corrente',
      'Sistemas de transmissão e distribuição de energia',
    ]),
    ...notInformed,
    reviewNote: 'Material, dimensões, acabamento dos terminais e capacidade de corrente sujeitos à confirmação pela PSTEC.',
    status: 'briefing',
    keywords: ['shunt', 'laminada', 'lâminas', 'flexível', 'cobre', 'barramento'],
  },
  {
    slug: 'placa-condutora-recortes',
    code: '10',
    name: 'Placa condutora de cobre com recortes especiais',
    family: 'barramentos',
    category: 'Barramentos e componentes condutores elétricos',
    probableFunction: true,
    summary: 'Função provável: conduzir corrente e integrar componentes em conjuntos elétricos industriais.',
    description:
      'Placa metálica conformada, com curvatura longitudinal, uma abertura circular fechada, dois recortes circulares abertos e quatro furos de fixação.',
    image: photo('placa-condutora-recortes', 1254, 1254, 'Imagem de apoio de suporte de cobre com recortes e furos, em estúdio', 'Imagem de apoio — a confirmar'),
    materials: given(['Cobre']),
    function: given('Conduzir corrente elétrica e permitir a integração de componentes em conjuntos elétricos industriais.'),
    features: given([
      'Curvatura longitudinal',
      'Uma abertura circular fechada',
      'Dois recortes circulares abertos',
      'Quatro furos de fixação',
    ]),
    applications: given([
      'Barramentos elétricos',
      'Chaves seccionadoras',
      'Equipamentos de manobra elétrica',
      'Sistemas de transmissão e distribuição de energia',
    ]),
    ...notInformed,
    reviewNote: 'Nome técnico, composição do material, dimensões e aplicação específica sujeitos à confirmação pela PSTEC.',
    status: 'briefing',
    keywords: ['placa', 'barramento', 'cobre', 'recorte', 'condutor'],
  },
  {
    slug: 'conexao-compensacao-dilatacao',
    code: '11',
    name: 'Conexão elétrica com compensação de dilatação',
    family: 'conexoes',
    category: 'Conexões e barramentos elétricos',
    probableFunction: true,
    summary: 'Função provável: garantir a continuidade elétrica entre componentes, compensando pequenas movimentações e dilatações térmicas.',
    description:
      'Conexão metálica com curvatura central elevada e terminais planos, contendo dois furos de fixação dispostos diagonalmente em cada extremidade, totalizando quatro furos.',
    image: photo('conexao-compensacao-dilatacao', 1254, 1254, 'Imagem de apoio de conector metálico curvo com quatro furos', 'Imagem de apoio — a confirmar'),
    materials: given(['Cobre com acabamento estanhado']),
    function: given('Estabelecer a continuidade elétrica entre componentes, permitindo a compensação de pequenas movimentações e dilatações térmicas.'),
    features: given(['Curvatura central elevada', 'Terminais planos', 'Dois furos em diagonal por extremidade (quatro no total)']),
    applications: given([
      'Barramentos elétricos',
      'Chaves seccionadoras',
      'Subestações elétricas',
      'Equipamentos de transmissão e distribuição de energia',
    ]),
    ...notInformed,
    reviewNote: 'Nome técnico, material, construção interna, dimensões e capacidade de corrente sujeitos à confirmação pela PSTEC.',
    status: 'briefing',
    keywords: ['dilatação', 'expansão', 'conexão', 'estanhado', 'barramento'],
  },
  {
    slug: 'conexao-laminada-s',
    code: '12',
    name: 'Conexão flexível laminada em S',
    family: 'conexoes',
    category: 'Conexões e condutores elétricos',
    summary: 'Conduz corrente compensando dilatações térmicas, vibrações e deslocamentos mecânicos.',
    description:
      'Conexão flexível formada por múltiplas lâminas metálicas sobrepostas, com dupla curvatura em formato de S e terminais planos com um furo de fixação em cada extremidade.',
    image: photo('conexao-laminada-s', 1254, 1254, 'Conexão flexível laminada com dupla curvatura em S e terminais de um furo'),
    materials: given(['Lâminas de cobre com terminais estanhados']),
    function: given('Conduzir corrente elétrica entre componentes, compensando dilatações térmicas, vibrações e deslocamentos mecânicos.'),
    features: given(['Múltiplas lâminas sobrepostas', 'Dupla curvatura em S', 'Terminais planos com um furo em cada extremidade']),
    applications: given([
      'Barramentos elétricos',
      'Chaves seccionadoras',
      'Subestações elétricas',
      'Equipamentos de alta corrente',
      'Sistemas de transmissão e distribuição de energia',
    ]),
    ...notInformed,
    reviewNote: 'Nome técnico, material, quantidade de lâminas, dimensões e capacidade de corrente sujeitos à confirmação pela PSTEC.',
    status: 'briefing',
    keywords: ['laminada', 'S', 'flexível', 'cobre', 'shunt', 'barramento'],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function familyName(id: string) {
  return families.find((f) => f.id === id)?.name ?? id;
}
