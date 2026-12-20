import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/Icon';
import { ProductCatalog } from '@/components/ProductCatalog';
import { MediaFigure, Notice, PageHero } from '@/components/ui';
import { families, familyName, getProduct, products } from '@/content/products';
import { company, isApproved, siteUrl } from '@/content/site';
import type { Field } from '@/content/types';
import { telHref, whatsappUrl } from '@/lib/channels';

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name === familyName(product.family) ? product.name : `${product.name} — ${familyName(product.family)}`,
    description: product.summary,
    alternates: { canonical: `/produtos/${product.slug}` },
  };
}

function SpecValue({ field }: { field: Field<string | string[]> & { value: string | string[] } }) {
  const content = Array.isArray(field.value) ? (
    field.value.length > 1 ? (
      <ul className="spec-list">
        {field.value.map((v) => <li key={v}>{v}</li>)}
      </ul>
    ) : (
      field.value[0]
    )
  ) : (
    field.value
  );
  return <>{content}</>;
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const productUrl = `${siteUrl}/produtos/${product.slug}`;
  const phone = isApproved(company.phone) ? company.phone.value : null;
  const email = isApproved(company.email) ? company.email.value : null;
  const wa = whatsappUrl(`Produto: ${product.name} — ${productUrl}`);
  const related = products.filter((p) => p.slug !== product.slug && p.family === product.family).concat(
    products.filter((p) => p.slug !== product.slug && p.family !== product.family),
  ).slice(0, 3);

  type Row = [string, Field<string | string[]>];
  type FilledRow = [string, Field<string | string[]> & { value: string | string[] }];
  const allSpecs: Row[] = [
    ...(product.marking ? [['Código / marcação', product.marking] as [string, Field<string>]] : []),
    ['Material provável', product.materials],
    [product.probableFunction ? 'Função provável' : 'Função', product.function],
    ['Características', product.features],
    ['Aplicações prováveis', product.applications],
    ['Dimensões', product.dimensions],
    ['Acabamento', product.finish],
    ['Documento técnico', product.technicalDocument],
  ];
  const specs = allSpecs.filter((row): row is FilledRow => row[1].value !== null);

  return (
    <>
      <PageHero
        crumbs={[
          { href: '/', label: 'Início' },
          { href: '/produtos', label: 'Produtos' },
          { label: product.name },
        ]}
        eyebrow={`Peça ${product.code} · ${product.category}`}
        title={product.name}
        lead={product.summary}
      >
        <div className="btn-row" style={{ marginTop: 24 }}>
          <Link href={"/contato#formulario"} className="btn btn--primary">
            Fale com a PSTEC
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container product-layout">
          <div style={{ display: 'grid', gap: 32 }}>
            {product.image.kind === 'ilustracao' ? (
              <MediaFigure media={product.image} priority showCaption sizes="(min-width: 960px) 58vw, 100vw" />
            ) : (
              <MediaFigure media={product.image} priority showCaption contain sizes="(min-width: 960px) 58vw, 100vw" className="photo-frame" />
            )}

            <div className="prose">
              <h2>Descrição</h2>
              <p>{product.description}</p>
            </div>

            <Notice title="Validação técnica pendente">{product.reviewNote}</Notice>

            <div>
              <h2 style={{ marginBottom: 16 }}>Especificações</h2>
              <table className="spec-table">
                <caption className="visually-hidden">Especificações de {product.name}</caption>
                <tbody>
                  {specs.map(([label, field]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td><SpecValue field={field} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {product.applications.value === null && <p className="hint" style={{ marginTop: 12 }}>{product.applications.note}</p>}
            </div>

            {product.exploded && (
              <div className="exploded">
                <h2 style={{ marginBottom: 16 }}>Vista explodida</h2>
                <div className="exploded__grid">
                  <MediaFigure
                    media={product.exploded.image}
                    showCaption
                    contain
                    sizes="(min-width: 960px) 58vw, 100vw"
                    className="photo-frame"
                  />
                  <div>
                    <h3 className="exploded__title">Componentes principais</h3>
                    <ul className="spec-list">
                      {product.exploded.components.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                    <dl className="exploded__specs">
                      <dt>Material indicado na vista</dt><dd>{product.exploded.materialNote}</dd>
                      <dt>Função</dt><dd>{product.exploded.function}</dd>
                      <dt>Aplicação provável</dt><dd>{product.exploded.application}</dd>
                    </dl>
                  </div>
                </div>
              </div>
            )}
          </div>

          <aside className="sticky-aside" aria-label="Contato">
            <div className="panel">
              <h2 style={{ fontSize: 'var(--h3)', color: 'var(--text-primary)' }}>Interessado nesta peça?</h2>
              <p style={{ color: 'var(--text-secondary)' }}>
                Deixe seu contato e a equipe da PSTEC retorna para conversar sobre a sua aplicação.
              </p>
              <Link href={"/contato#formulario"} className="btn btn--primary btn--block btn--shine">
                Fale com a PSTEC
                <Icon name="arrow" />
              </Link>
              {wa ? (
                <a href={wa} className="btn btn--ghost btn--block" target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" />
                  Falar pelo WhatsApp
                </a>
              ) : null}
            </div>
            {(phone || email) && (
              <div className="panel panel--muted">
                <p style={{ fontWeight: 600 }}>Atendimento</p>
                {phone && (
                  <p style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Icon name="phone" className="inline-icon" />
                    <a href={telHref(phone)}>{phone}</a>
                  </p>
                )}
                {email && (
                  <p style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Icon name="mail" className="inline-icon" />
                    <a href={`mailto:${email}?subject=${encodeURIComponent(`Peça ${product.code} — ${product.name}`)}`}>{email}</a>
                  </p>
                )}
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="section section--muted" aria-labelledby="relacionados">
        <div className="container">
          <h2 id="relacionados" style={{ marginBottom: 32 }}>Outros itens do catálogo</h2>
          <ProductCatalog products={related} families={families} showFilters={false} headingLevel="h3" />
        </div>
      </section>
    </>
  );
}
