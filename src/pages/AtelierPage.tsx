import React, { useState } from 'react';
import { ChevronDown, MessageCircle, Ruler } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { VINA_PHOTOS } from '../data/seed';
import { buildWhatsAppUrl } from '../utils/logic';
import { SafeImage } from '../components/ui/SafeImage';
import { ScrollReveal } from '../components/ui/EditorialMotion';

const FAQS = [
  {
    q: 'Comment fonctionne une commande chez ANBS’ Créart ?',
    a: 'Vous composez votre sélection dans le catalogue ou décrivez une création sur mesure. Aucun débit en ligne n’est effectué : nous confirmons ensemble les couleurs, les dimensions, le délai exact et le montant avant de lancer la fabrication.',
  },
  {
    q: 'Puis-je choisir mes propres couleurs ?',
    a: 'Oui. Chaque modèle présenté (bonnet oreilles de chat, top bandana granny, bob volanté, sac ou chouchou) peut être adapté selon les fils disponibles à l’atelier.',
  },
  {
    q: 'Quels sont les modes de livraison et zones desservies ?',
    a: 'Le retrait à Porto-Novo et les livraisons vers Sèmè-Podji, Abomey-Calavi, Cotonou ou l’Afrique de l’Ouest sont organisés au cas par cas selon la commande et confirmés sur WhatsApp.',
  },
  {
    q: 'Combien de temps faut-il prévoir pour une pièce faite main ?',
    a: 'Les délais varient selon le type de création et les commandes déjà en cours dans l’atelier. Un délai précis est annoncé avant validation définitive.',
  },
];

export const AtelierPage: React.FC = () => {
  const { state, navigate, openSizeGuide } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { settings } = state;

  const waUrl = buildWhatsAppUrl(
    settings.whatsappPhone,
    `Bonjour ${settings.artisanName}, je vous écris depuis la page L’atelier de ${settings.brandName}.`
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Editorial Story */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 animate-atelier-enter">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-lavender">
            Histoire & savoir-faire
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-ink leading-[1.06]">
            L’atelier de {settings.artisanName}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-soft">
            {settings.brandName} est né de l’envie de façonner à la main des pièces expressives,
            confortables et durables. Au crochet, chaque maille demande patience, régularité et sens
            du contraste.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Basé à Porto-Novo avec une ouverture vers l’Afrique de l’Ouest, l’atelier privilégie un
            rapport direct et humain : vous échangez sans intermédiaire pour ajuster une taille,
            composer un duo de teintes ou imaginer un cadeau vraiment personnel.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'custom' })}
              className="px-5 py-3 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-deep transition-colors cursor-pointer min-h-[44px]"
            >
              Imaginer une pièce sur mesure
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-plum text-plum rounded-[4px] hover:bg-lavender-tint transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Contacter sur WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => openSizeGuide('tops')}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-ink border border-taupe rounded-[4px] hover:bg-oat transition-colors cursor-pointer min-h-[44px]"
            >
              <Ruler className="w-4 h-4 text-lavender" aria-hidden="true" />
              <span>Guide des tailles</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 animate-atelier-fade">
          <div className="aspect-[4/3] overflow-hidden rounded-[6px] border border-taupe/60 bg-oat">
            <SafeImage
              src={VINA_PHOTOS.atelierMoodT2}
              alt="Pelotes de fil prune et lavande de l’univers Violet d’Atelier d’ANBS’ Créart"
              loading="eager"
            />
          </div>
        </div>
      </div>

      {/* Real Worn Creations Mosaic */}
      <ScrollReveal className="mt-16 pt-12 border-t border-taupe/70">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-earth">
              Porté au quotidien
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-ink">
              L’atelier en images réelles
            </h2>
          </div>
          <p className="text-xs text-earth max-w-xs">
            Trois silhouettes réalisées à la main par {settings.artisanName}, entre mailles granny,
            couleurs solaires et finitions volantées.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {[
            {
              src: VINA_PHOTOS.bonnetChatVioletTopRose,
              caption: 'Bonnet oreilles de chat violet & écru',
              productId: 'prod-bonnet-chat-violet',
            },
            {
              src: VINA_PHOTOS.topPecheChocolat,
              caption: 'Top bandana granny pêche & chocolat',
              productId: 'prod-top-granny-peche',
            },
            {
              src: VINA_PHOTOS.sacTerracottaVolants,
              caption: 'Sac épaule terracotta à volants crème',
              productId: 'prod-sac-terracotta-volants',
            },
          ].map((item) => (
            <button
              key={item.productId}
              type="button"
              onClick={() => navigate({ page: 'product', productId: item.productId })}
              className="group text-left cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-[6px] border border-taupe/55 bg-oat">
                <SafeImage
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                />
              </div>
              <p className="mt-2.5 text-sm font-medium text-ink group-hover:text-plum transition-colors">
                {item.caption}
              </p>
            </button>
          ))}
        </div>
      </ScrollReveal>

      {/* Configurable commercial info */}
      <ScrollReveal className="mt-16 pt-12 border-t border-taupe/70 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="font-display text-2xl font-semibold text-plum">Livraison & remise</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{settings.deliveryZones}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold text-plum">Délais de confection</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{settings.leadTimeNotice}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold text-plum">Modalités d’acompte</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{settings.depositNotice}</p>
        </div>
      </ScrollReveal>

      {/* FAQ */}
      <section className="mt-16 pt-12 border-t border-taupe/70 max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-earth">
          Questions fréquentes
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink mb-6">
          Avant de passer commande
        </h2>
        <div className="border-t border-taupe/70 divide-y divide-taupe/70">
          {FAQS.map((item, idx) => (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full py-4 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-ink cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-earth shrink-0 transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openFaq === idx && (
                <p className="pb-4 text-sm leading-relaxed text-ink-soft">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
