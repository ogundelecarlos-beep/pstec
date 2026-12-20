import { company } from '@/content/site';
import { SectionTitle } from './ui';
import { YearsSeal } from './YearsSeal';

export function SealsSection() {
  return (
    <section className="section section--muted" aria-labelledby="selos">
      <div className="container reveal">
        <SectionTitle
          id="selos"
          eyebrow="Selos"
          title="Experiência e trajetória"
        />
        <ul className="seals">
          <li className="seal-card">
            <YearsSeal size={150} tone="light" />
            <h3>{company.yearsInMarket.value} anos no mercado</h3>
            <p>Tempo de atuação da PSTEC no fornecimento de componentes técnicos.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
