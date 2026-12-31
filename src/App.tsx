import React from 'react';
import { MotionConfig } from 'motion/react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { StoreDock } from './components/layout/StoreDock';
import { SelectionDrawer } from './components/cart/SelectionDrawer';
import { ToastRegion } from './components/ui/ToastRegion';
import { ScrollProgressBar } from './components/ui/EditorialMotion';
import { SizeGuideModal } from './components/size-guide/SizeGuideModal';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CustomRequestPage } from './pages/CustomRequestPage';
import { AtelierPage } from './pages/AtelierPage';
import { AdminPage } from './pages/AdminPage';

const AppShell: React.FC = () => {
  const {
    route,
    isSizeGuideOpen,
    sizeGuideCategory,
    closeSizeGuide,
    applySizeGuideResult,
    pushToast,
  } = useStore();

  // Standalone full-bleed /admin shell — isolated from storefront navigation & Dock
  if (route.page === 'admin') {
    return (
      <>
        <AdminPage />
        <ToastRegion />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-linen text-ink">
      <ScrollProgressBar />
      <Header />
      <main id="main-content" className="flex-1 w-full">
        {route.page === 'home' && <HomePage />}
        {route.page === 'catalog' && <CatalogPage initialCategory={route.category} />}
        {route.page === 'product' && <ProductDetailPage productId={route.productId} />}
        {route.page === 'custom' && <CustomRequestPage inspirationId={route.inspirationId} />}
        {route.page === 'atelier' && <AtelierPage />}
      </main>
      <Footer />
      <StoreDock />
      <SelectionDrawer />
      <SizeGuideModal
        open={isSizeGuideOpen}
        initialCategory={sizeGuideCategory}
        onClose={closeSizeGuide}
        onApply={applySizeGuideResult}
        onCopySuccess={() => pushToast('Mensurations copiées dans le presse-papiers.', 'success')}
      />
      <ToastRegion />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </MotionConfig>
  );
}
