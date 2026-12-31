import React, { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { AvailabilityStatus, CategoryId, ProductSort } from '../types';
import { filterAndSortProducts } from '../utils/logic';
import { ProductCard } from '../components/product/ProductCard';

interface CatalogPageProps {
  initialCategory?: CategoryId;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({ initialCategory }) => {
  const { state, navigate } = useStore();
  const [query, setQuery] = useState('');
  const [categoryId, setCategoryId] = useState<CategoryId | 'all'>(initialCategory ?? 'all');
  const [availability, setAvailability] = useState<AvailabilityStatus | 'all'>('all');
  const [sort, setSort] = useState<ProductSort>('vedette');

  useEffect(() => {
    setCategoryId(initialCategory ?? 'all');
  }, [initialCategory]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(state.products, {
        query,
        categoryId,
        availability,
        sort,
        includeArchived: false,
      }),
    [state.products, query, categoryId, availability, sort]
  );

  const hasActiveFilters = query.trim() !== '' || categoryId !== 'all' || availability !== 'all';

  const resetFilters = () => {
    setQuery('');
    setCategoryId('all');
    setAvailability('all');
    setSort('vedette');
    navigate({ page: 'catalog' });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-earth">
          Collection réelle · Atelier Vina
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-ink leading-tight">
          Catalogue des créations
        </h1>
        <p className="mt-3 text-sm sm:text-base text-ink-soft leading-relaxed">
          Toutes nos pièces crochetées à la main, photographiées portées. Ajoutez vos coups de cœur
          à votre sélection ou personnalisez les teintes.
        </p>
      </div>

      {/* Interactive Filter Toolbar */}
      <div className="mt-8 sm:mt-9 pb-5 sm:pb-6 border-b border-taupe/70 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
          {/* Category segmented buttons (horizontal scroll on very small screens) */}
          <div
            role="tablist"
            aria-label="Filtrer par catégorie"
            className="flex items-center gap-1.5 p-1 bg-oat rounded-[6px] border border-taupe/50 overflow-x-auto max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={categoryId === 'all'}
              onClick={() => setCategoryId('all')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryId === 'all'
                  ? 'bg-parchment text-plum shadow-xs'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              Tout voir
            </button>
            {state.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={categoryId === cat.id}
                onClick={() => setCategoryId(cat.id)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryId === cat.id
                    ? 'bg-parchment text-plum shadow-xs'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-earth absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="catalog-search" className="sr-only">
              Rechercher une création
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher une création..."
              className="w-full pl-9 pr-8 py-2 text-sm bg-parchment border border-taupe rounded-[4px] text-ink focus:border-plum"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Effacer la recherche"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-earth hover:text-ink"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Secondary row: Availability + Sort + Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs text-earth">
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Affiner :</span>
            </span>

            <label htmlFor="catalog-availability" className="sr-only">
              Disponibilité
            </label>
            <select
              id="catalog-availability"
              value={availability}
              onChange={(e) => setAvailability(e.target.value as AvailabilityStatus | 'all')}
              className="px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm bg-parchment border border-taupe rounded-[4px] text-ink"
            >
              <option value="all">Toutes disponibilités</option>
              <option value="disponible">Disponible</option>
              <option value="limite">Pièce limitée</option>
              <option value="sur_commande">Sur commande</option>
            </select>

            <label htmlFor="catalog-sort" className="sr-only">
              Trier par
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as ProductSort)}
              className="px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm bg-parchment border border-taupe rounded-[4px] text-ink"
            >
              <option value="vedette">Sélection de l’atelier</option>
              <option value="prix_asc">Prix croissant</option>
              <option value="prix_desc">Prix décroissant</option>
              <option value="nom">Ordre alphabétique</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-medium text-plum hover:underline underline-offset-4 cursor-pointer"
              >
                Réinitialiser
              </button>
            )}
          </div>

          <p className="text-xs text-earth tabular-nums font-lining">
            {filteredProducts.length} création{filteredProducts.length > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Results grid (crisp 2-col on mobile, 3-col on desktop) */}
      {filteredProducts.length === 0 ? (
        <div className="my-16 text-center max-w-md mx-auto py-12 px-6 bg-parchment border border-taupe/60 rounded-[6px]">
          <p className="font-display text-2xl font-semibold text-ink">Aucune création trouvée</p>
          <p className="mt-2 text-sm text-ink-soft leading-relaxed">
            Aucun modèle ne correspond à votre recherche actuelle. Essayez d’autres mots-clés ou
            décrivez directement votre idée à l’atelier.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-deep transition-colors"
            >
              Afficher tout le catalogue
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'custom' })}
              className="px-4 py-2 text-sm font-medium border border-taupe text-ink rounded-[4px] hover:bg-oat transition-colors"
            >
              Demande sur mesure
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-3 gap-x-3.5 sm:gap-x-7 gap-y-8 sm:gap-y-12">
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx < 3} />
          ))}
        </div>
      )}

      {/* Custom creation invitation */}
      <div className="mt-16 pt-10 border-t border-taupe/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-display text-2xl font-semibold text-ink">
            Une teinte ou un modèle absent du catalogue ?
          </p>
          <p className="text-sm text-ink-soft mt-1">
            Nous réalisons vos demandes personnalisées : couleurs, tailles et ensembles assortis.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'custom' })}
          className="px-5 py-2.5 text-sm font-medium border border-plum text-plum rounded-[4px] hover:bg-plum hover:text-parchment transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
        >
          Lancer une demande sur mesure
        </button>
      </div>
    </div>
  );
};
