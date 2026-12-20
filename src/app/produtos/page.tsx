import type { Metadata } from 'next';
import Link from 'next/link';
import { ProductCatalog } from '@/components/ProductCatalog';
import { PageHero } from '@/components/ui';
import { families, products } from '@/content/products';

export const metadata: Metadata = {
  title: 'Produtos',
  description: 'Catálogo da PSTEC: conexões e condutores elétricos, barramentos, contatos, componentes de acionamento, esferas anticorona e componentes estruturais.',
  alternates: { canonical: '/produtos' },
};

export default function ProdutosPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: '/', label: 'Início' }, { label: 'Produtos' }]}
        eyebrow="Catálogo"
        title="Produtos e famílias de componentes"
        lead="Busque por nome ou filtre por família. Para dimensões e detalhes técnicos, fale com a equipe da PSTEC."
      />
      <section className="section" aria-label="Catálogo">
        <div className="container">
          <ProductCatalog products={products} families={families} />
          <p className="action-note" style={{ marginTop: 32 }}>
            Não encontrou a peça que procura?{' '}
            <Link href="/contato#formulario">Fale com a equipe da PSTEC</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
