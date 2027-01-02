import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { buildWhatsAppUrl } from '../../utils/logic';

export const Footer: React.FC = () => {
  const { navigate, state, openSizeGuide } = useStore();
  const { settings } = state;
  const generalWaUrl = buildWhatsAppUrl(
    settings.whatsappPhone,
    `Bonjour ${settings.brandName}, je découvre vos créations au crochet et j’aimerais échanger avec vous.`
  );

  return (
    <footer className="mt-20 bg-plum-deep text-parchment">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 pb-32">
        {/* Top editorial CTA strip */}
        <div className="pb-12 border-b border-parchment/15 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.12em] text-lavender-light">
              Fait main à Porto-Novo · Bénin
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-medium leading-[1.08] text-parchment">
              Une pièce pensée pour vous,{' '}
              <em className="italic text-lavender-light font-normal">maille après maille.</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'custom' })}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-parchment text-plum-deep rounded-[4px] hover:bg-oat transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              <span>Commander sur mesure</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-parchment/35 text-parchment rounded-[4px] hover:bg-parchment/10 transition-colors whitespace-nowrap min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Écrire sur WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-semibold text-parchment tracking-tight">
              {settings.brandName}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-parchment/75 max-w-sm">
              Créations au crochet façonnées à la main par {settings.artisanName}. Des bonnets
              oreilles de chat, bobs volantés, tops granny, sacs et chouchous portés au quotidien et
              adaptés à vos teintes.
            </p>
            <p className="mt-4 text-xs text-lavender-light">{settings.locationLabel}</p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.1em] text-lavender-light">
              Explorer
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'catalog' })}
                  className="text-parchment/80 hover:text-parchment transition-colors cursor-pointer"
                >
                  Catalogue complet
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'custom' })}
                  className="text-parchment/80 hover:text-parchment transition-colors cursor-pointer"
                >
                  Demande sur mesure
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openSizeGuide('tops')}
                  className="text-parchment/80 hover:text-parchment transition-colors cursor-pointer"
                >
                  Guide des tailles interactif
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'atelier' })}
                  className="text-parchment/80 hover:text-parchment transition-colors cursor-pointer"
                >
                  L’atelier & savoir-faire
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.1em] text-lavender-light">
              Atelier & contact
            </h3>
            <p className="mt-4 text-sm text-parchment/75 leading-relaxed">
              Les tarifs affichés sont indicatifs. Disponibilités, délais exacts et livraison sont
              confirmés directement avec {settings.artisanName} sur WhatsApp.
            </p>
            <p className="mt-3 text-xs text-parchment/65">
              Ligne : {settings.whatsappDisplay}
              <br />
              Instagram : {settings.instagramHandle}
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-parchment/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-parchment/60">
          <p>© {new Date().getFullYear()} {settings.brandName}. Tous droits réservés.</p>
          <p>
            Photographies réelles des créations de {settings.artisanName} ·{' '}
            {state.mode === 'connected'
              ? 'Données en direct depuis la base de l’atelier.'
              : 'Mode démonstration — données fictives, sauvegarde locale.'}
          </p>
        </div>
      </div>
    </footer>
  );
};
