import type { Metadata } from 'next';
import { PageHero } from '@/components/ui';
import { company } from '@/content/site';

export const metadata: Metadata = {
  title: 'Privacidade',
  description: 'Como o site da PSTEC trata as informações de quem entra em contato.',
  alternates: { canonical: '/privacidade' },
};

export default function PrivacidadePage() {
  const email = company.email.value;
  return (
    <>
      <PageHero
        crumbs={[{ href: '/', label: 'Início' }, { label: 'Privacidade' }]}
        eyebrow="Privacidade"
        title="Aviso de privacidade"
        lead="Como o site da PSTEC — Produtos e Serviços Técnicos trata as informações de quem entra em contato."
      />
      <section className="section">
        <div className="container prose">
          <h2>Formulário de contato</h2>
          <p>
            O formulário não envia nem armazena dados em servidor. Ao clicar em “Enviar mensagem”, o seu próprio aplicativo de e-mail é aberto
            com a mensagem pronta, e o envio só acontece quando você confirma. As informações (nome, e-mail, mensagem e, se quiser, empresa e
            telefone) são usadas apenas para responder ao seu contato.
          </p>
          <h2>Serviços externos</h2>
          <ul>
            <li>
              <strong>Mapa:</strong> carregado do Google Maps somente quando você clica em “Carregar mapa”. A partir daí, o provedor pode receber
              dados técnicos de acesso, conforme a política dele.
            </li>
            <li>
              <strong>Links externos:</strong> abrem serviços de terceiros (como o Google Maps) em nova aba, apenas por ação sua.
            </li>
            <li>
              <strong>Fontes:</strong> hospedadas junto com o site, sem requisição a serviço externo durante a navegação.
            </li>
          </ul>
          <h2>Cookies e armazenamento local</h2>
          <p>
            O site não usa cookies de rastreamento nem ferramentas de análise. Ele guarda no armazenamento da sessão do navegador apenas quais
            seções já foram animadas, para não repetir efeitos.
          </p>
          <h2>Contato</h2>
          <p>
            Dúvidas sobre este aviso ou sobre seus dados podem ser enviadas para{' '}
            {email ? <a href={`mailto:${email}`}>{email}</a> : 'os canais da página de contato'}.
          </p>
        </div>
      </section>
    </>
  );
}
