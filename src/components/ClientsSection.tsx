import { publicClients } from '@/content/clients';
import { SectionTitle } from './ui';

/**
 * Grade de clientes com divisórias. Nomes e logos só com relação e uso
 * aprovados; sem contadores ou depoimentos. Nome em texto até haver logo oficial.
 */
export function ClientsSection() {
  const clients = publicClients().filter((c) => c.approved);
  if (clients.length === 0) return null;

  return (
    <section className="section" aria-labelledby="clientes">
      <div className="container reveal">
        <SectionTitle
          id="clientes"
          eyebrow="Referências comerciais"
          title="Clientes que confiam na PSTEC"
          lead="Algumas das empresas atendidas pela PSTEC."
        />
        <ul className="brand-grid">
          {clients.map((c) => (
            <li key={c.id} className="brand-cell">
              {c.logo ? (
                <img src={c.logo} alt={c.label} loading="lazy" style={{ maxHeight: 48, width: 'auto' }} />
              ) : (
                <span className="brand-cell__name">{c.label}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
