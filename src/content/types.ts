/**
 * Tipos de conteúdo do protótipo PSTEC.
 * Todo dado de negócio carrega status e origem: um valor sintaticamente válido
 * não é, por si só, um dado aprovado para publicação.
 */

export type ContentStatus =
  | 'briefing'
  | 'referencia_publica_nao_validada'
  | 'proposta'
  | 'pendente'
  | 'aprovado';

export type Field<T> = {
  value: T | null;
  status: ContentStatus;
  source?: string;
  note?: string;
};

export type ProductFamilyId =
  | 'conexoes'
  | 'barramentos'
  | 'contatos'
  | 'acionamento'
  | 'campo-eletrico'
  | 'estruturais';

export type ProductFamily = {
  id: ProductFamilyId;
  name: string;
  /** Rótulo curto para filtros. */
  shortName: string;
  summary: string;
  status: ContentStatus;
};

/** Mídia com rótulo visível obrigatório quando não é registro real aprovado. */
export type MediaKind = 'ilustracao' | 'foto-real-provisoria' | 'foto-real-aprovada' | 'placeholder';

export type MediaAsset = {
  id: string;
  src: string | null;
  width: number;
  height: number;
  alt: string;
  kind: MediaKind;
  /** Texto curto exibido junto da mídia. */
  label: string;
  caption?: string;
};

/** Vista explodida enviada pela PSTEC (ilustrativa). */
export type ExplodedView = {
  image: MediaAsset;
  /** Componentes nomeados na vista. */
  components: string[];
  /** Especificações ilustrativas, separadas da ficha técnica principal. */
  materialNote: string;
  function: string;
  application: string;
};

export type Product = {
  slug: string;
  /** Numeração da peça na lista enviada pela PSTEC (ex.: '01'). */
  code: string;
  name: string;
  family: ProductFamilyId;
  /** Categoria técnica informada; a família continua a agrupar os filtros. */
  category: string;
  /** Indica quando a função informada é provável, não confirmada. */
  probableFunction?: boolean;
  summary: string;
  description: string;
  /** Imagem principal usada nos cards, no slider e no topo da ficha. */
  image: MediaAsset;
  exploded?: ExplodedView;
  /** Códigos ou marcações visíveis na peça. */
  marking?: Field<string>;
  materials: Field<string[]>;
  function: Field<string>;
  features: Field<string[]>;
  applications: Field<string[]>;
  dimensions: Field<string>;
  finish: Field<string>;
  technicalDocument: Field<string>;
  /** “Observação” enviada pela PSTEC: o que ainda depende de confirmação. */
  reviewNote: string;
  status: ContentStatus;
  keywords: string[];
};

export type Service = {
  id: string;
  title: string;
  summary: string;
  scopeStatus: ContentStatus;
  note?: string;
};

/** Setores desenhados na ilustração conceitual da produção. */
export type SectorId = 'conformacao' | 'montagem' | 'inspecao' | 'estoque' | 'expedicao';

export type StructureCategory = 'Estrutura' | 'Equipamentos' | 'Processos' | 'Automações';

export type StructureItem = {
  id: string;
  category: StructureCategory;
  title: string;
  summary: string;
  mediaType: 'video' | 'foto';
  /** URL do vídeo aprovado; null mantém o estado “em preparação”. */
  videoSrc: string | null;
  /** Duração exibida apenas quando conhecida (ex.: '1:42'). */
  duration: string | null;
  poster: MediaAsset | null;
  captionsSrc: string | null;
  transcript: string | null;
  status: ContentStatus;
};

export type ClientReference = {
  id: string;
  internalCandidateName: string;
  relationshipConfirmed: boolean;
  logoAuthorized: boolean;
  approvedLabel: string | null;
  assetPath: string | null;
  note?: string;
};
