import Link from 'next/link';
import { company, displayable, isApproved } from '@/content/site';
import { mapTargets, telHref, whatsappUrl } from '@/lib/channels';
import { CopyButton } from './CopyButton';
import { Icon } from './Icon';
import { MapEmbed } from './MapEmbed';
import { SectionTitle } from './ui';

/**
 * Faixa Contato & Localização — encerramento visual do site.
 * Ordem de leitura: canais → ações → mapa (no celular o mapa fica por último).
 */
export function ContactLocation() {
  const map = mapTargets();
  const wa = whatsappUrl();
  const phone = displayable(company.phone);
  const email = displayable(company.email);
  const hours = displayable(company.hours);
  const street = displayable(company.street);
  const number = displayable(company.number);
  const district = displayable(company.district);
  const zip = displayable(company.zip);

  return (
    <section className="section contact-close on-dark" aria-labelledby="contato-localizacao" data-hide-fab>
      <div className="container">
        <SectionTitle
          id="contato-localizacao"
          eyebrow="Contato & Localização"
          title="Fale com a PSTEC"
          lead="Canais de atendimento e localização para clientes, parceiros e fornecedores."
        />
        <div className="contact-band">
          <div>
            <ul className="channel-grid">
              <li className="channel channel--wide">
                <span className="channel__head"><Icon name="pin" />Endereço</span>
                <span className="channel__value">
                  {street}
                  {number ? `, ${number}` : ''}
                  {district ? ` — ${district}` : ''}
                </span>
                <span className="channel__sub">
                  {company.city.value}
                  {zip ? ` — CEP ${zip}` : ''}
                </span>
              </li>

              <li className="channel">
                <span className="channel__head"><Icon name="phone" />Telefone</span>
                {phone ? (
                  <>
                    <span className="channel__value">
                      {isApproved(company.phone) ? <a href={telHref(phone)}>{phone}</a> : phone}
                    </span>
                    <span className="channel__row">
                      <CopyButton value={phone} label="telefone" />
                    </span>
                  </>
                ) : null}
              </li>

              <li className="channel">
                <span className="channel__head"><Icon name="mail" />E-mail</span>
                {email ? (
                  <>
                    <span className="channel__value">
                      {isApproved(company.email) ? <a href={`mailto:${email}`}>{email}</a> : email}
                    </span>
                    <span className="channel__row">
                      <CopyButton value={email} label="e-mail" />
                    </span>
                  </>
                ) : null}
              </li>

              {hours && (
                <li className="channel channel--wide">
                  <span className="channel__head"><Icon name="clock" />Horário de atendimento</span>
                  <span className="channel__value">{hours}</span>
                </li>
              )}
            </ul>

            <div className="contact-actions">
              <Link className="btn btn--primary btn--shine" href="/contato#formulario">
                <Icon name="mail" />
                Enviar mensagem
              </Link>
              {wa ? (
                <a className="btn btn--ghost" href={wa} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" />
                  Falar pelo WhatsApp
                  <span className="visually-hidden"> (abre em nova aba)</span>
                </a>
              ) : null}
              <a className="btn btn--ghost" href={map.openUrl} target="_blank" rel="noopener noreferrer">
                <Icon name="external" />
                Abrir no Google Maps
                <span className="visually-hidden"> (abre em nova aba)</span>
              </a>
              {map.routeUrl ? (
                <a className="btn btn--secondary" href={map.routeUrl} target="_blank" rel="noopener noreferrer">
                  <Icon name="route" />
                  Traçar rota
                  <span className="visually-hidden"> (abre em nova aba)</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="map-frame">
            <MapEmbed
              embedUrl={map.embedUrl}
              title={map.embedTitle}
              provider={map.approved ? 'Google Maps' : 'OpenStreetMap'}
              approximate={!map.approved}
              openUrl={map.openUrl}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
