import React, { useMemo } from 'react';
import {
  Feather,
  Home,
  LayoutGrid,
  MessageCircle,
  Ruler,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { buildWhatsAppUrl } from '../../utils/logic';
import Dock, { type DockItemData } from '../ui/Dock';

export const StoreDock: React.FC = () => {
  const { route, navigate, cartCount, setSelectionOpen, openSizeGuide, state } = useStore();

  const waUrl = buildWhatsAppUrl(
    state.settings.whatsappPhone,
    `Bonjour ${state.settings.brandName}, j’aimerais échanger au sujet d’une création au crochet.`
  );

  const items = useMemo<DockItemData[]>(
    () => [
      {
        icon: <Home size={20} strokeWidth={1.85} aria-hidden="true" />,
        label: 'Accueil',
        active: route.page === 'home',
        onClick: () => navigate({ page: 'home' }),
      },
      {
        icon: <LayoutGrid size={20} strokeWidth={1.85} aria-hidden="true" />,
        label: 'Catalogue',
        active: route.page === 'catalog' || route.page === 'product',
        onClick: () => navigate({ page: 'catalog' }),
        menu: [
          { label: 'Tout le catalogue', onClick: () => navigate({ page: 'catalog' }) },
          { separator: true },
          {
            label: 'Bonnets, Bobs & Cagoules',
            onClick: () => navigate({ page: 'catalog', category: 'chapeaux' }),
          },
          {
            label: 'Tops & Jupes',
            onClick: () => navigate({ page: 'catalog', category: 'tops' }),
          },
          {
            label: 'Sacs volantés',
            onClick: () => navigate({ page: 'catalog', category: 'sacs' }),
          },
          {
            label: 'Chouchous & Accessoires',
            onClick: () => navigate({ page: 'catalog', category: 'accessoires' }),
          },
        ],
      },
      {
        icon: <Sparkles size={20} strokeWidth={1.85} aria-hidden="true" />,
        label: 'Sur-mesure',
        active: route.page === 'custom',
        onClick: () => navigate({ page: 'custom' }),
      },
      {
        icon: <Feather size={20} strokeWidth={1.85} aria-hidden="true" />,
        label: 'L’atelier',
        active: route.page === 'atelier',
        onClick: () => navigate({ page: 'atelier' }),
      },
      {
        icon: <Ruler size={20} strokeWidth={1.85} aria-hidden="true" />,
        label: 'Guide des tailles',
        onClick: () => openSizeGuide('tops'),
      },
      { separator: true },
      {
        icon: <ShoppingBag size={20} strokeWidth={1.85} aria-hidden="true" />,
        label: 'Ma sélection',
        badge: cartCount > 0 ? cartCount : undefined,
        onClick: () => setSelectionOpen(true),
      },
      {
        icon: <MessageCircle size={20} strokeWidth={1.85} aria-hidden="true" />,
        label: 'WhatsApp',
        onClick: () => {
          const link = document.createElement('a');
          link.href = waUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.click();
        },
      },
    ],
    [route.page, navigate, openSizeGuide, setSelectionOpen, cartCount, waUrl]
  );

  return (
    <Dock
      items={items}
      position="bottom"
      theme="atelier"
      fixed
      baseItemSize={46}
      magnification={64}
      distance={185}
      panelHeight={64}
      gap={8}
      roundness={0.56}
      badgeColor="#472952"
      accentColor="#472952"
      ariaLabel="Menu horizontal de la boutique"
    />
  );
};
