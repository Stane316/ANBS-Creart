import React, { useEffect, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import type {
  AvailabilityStatus,
  Category,
  CategoryId,
  Product,
  ProductPublicationStatus,
  ProductVariant,
} from '../../types';
import { VINA_PHOTOS } from '../../data/seed';
import { validateProductForm, type ValidationErrors } from '../../utils/logic';

interface AdminProductModalProps {
  open: boolean;
  product: Product | null;
  categories: Category[];
  currencyLabel: string;
  onSave: (
    data: Omit<Product, 'id' | 'slug' | 'createdAt' | 'updatedAt'> & { id?: string }
  ) => void;
  onClose: () => void;
}

const DEFAULT_FALLBACK_IMAGE = VINA_PHOTOS.bonnetChatVioletTopRose;

export const AdminProductModal: React.FC<AdminProductModalProps> = ({
  open,
  product,
  categories,
  currencyLabel,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState<CategoryId>('tops');
  const [price, setPrice] = useState<number>(8500);
  const [priceNote, setPriceNote] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [availability, setAvailability] = useState<AvailabilityStatus>('sur_commande');
  const [publicationStatus, setPublicationStatus] = useState<ProductPublicationStatus>('publie');
  const [featured, setFeatured] = useState(false);
  const [customizable, setCustomizable] = useState(true);
  const [imageUrl, setImageUrl] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [materials, setMaterials] = useState('');
  const [careInstructions, setCareInstructions] = useState('');
  const [leadTime, setLeadTime] = useState('');
  const [variantLabel, setVariantLabel] = useState('Prune d’atelier');
  const [variantColor, setVariantColor] = useState('#472952');
  const [errors, setErrors] = useState<ValidationErrors<string>>({});

  useEffect(() => {
    if (!open) return;
    if (product) {
      setName(product.name);
      setCategoryId(product.categoryId);
      setPrice(product.price ?? 0);
      setPriceNote(product.priceNote ?? '');
      setShortDescription(product.shortDescription);
      setDescription(product.description);
      setAvailability(product.availability);
      setPublicationStatus(product.publicationStatus);
      setFeatured(product.featured);
      setCustomizable(product.customizable);
      setImageUrl(product.images[0] ?? '');
      setDimensions(product.dimensions);
      setMaterials(product.materials);
      setCareInstructions(product.careInstructions);
      setLeadTime(product.leadTime);
      setVariantLabel(product.variants[0]?.label ?? 'Standard');
      setVariantColor(product.variants[0]?.colorHex ?? '#472952');
    } else {
      setName('');
      setCategoryId('tops');
      setPrice(8500);
      setPriceNote('Tarif indicatif · à confirmer avec Vina');
      setShortDescription('');
      setDescription('');
      setAvailability('sur_commande');
      setPublicationStatus('publie');
      setFeatured(false);
      setCustomizable(true);
      setImageUrl(DEFAULT_FALLBACK_IMAGE);
      setDimensions('');
      setMaterials('Fil doux fait main');
      setCareInstructions('Lavage délicat à la main à l’eau froide.');
      setLeadTime('À confirmer selon planning d’atelier');
      setVariantLabel('Prune d’atelier');
      setVariantColor('#472952');
    }
    setErrors({});
  }, [open, product]);

  if (!open) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateProductForm({
      name,
      price,
      shortDescription,
      description,
      categoryId,
      leadTime,
    });
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const variants: ProductVariant[] =
      product && product.variants.length > 1
        ? product.variants
        : [{ id: `v-${Date.now()}`, label: variantLabel.trim() || 'Standard', colorHex: variantColor, priceDelta: 0 }];

    const finalImage = imageUrl.trim() || DEFAULT_FALLBACK_IMAGE;
    const isRealWorkshopPhoto = finalImage.includes('WhatsApp_Image_');

    onSave({
      id: product?.id,
      name: name.trim(),
      categoryId,
      price: Math.round(price),
      priceNote: priceNote.trim() || undefined,
      shortDescription: shortDescription.trim(),
      description: description.trim(),
      availability,
      publicationStatus,
      featured,
      customizable,
      images: [finalImage],
      isDemoMedia: !isRealWorkshopPhoto && finalImage.startsWith('/assets/'),
      variants,
      dimensions: dimensions.trim() || 'À préciser avec l’atelier',
      materials: materials.trim() || 'Fil doux fait main',
      careInstructions: careInstructions.trim() || 'Lavage délicat à la main.',
      leadTime: leadTime.trim() || 'À confirmer selon planning',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-ink/45 animate-atelier-fade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-parchment border border-taupe rounded-[6px] p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-taupe/70">
          <h2 id="product-modal-title" className="font-display text-2xl font-semibold text-ink">
            {product ? 'Modifier la création' : 'Ajouter une création'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="p-1.5 text-earth hover:text-ink rounded-[4px]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="pm-name" className="block text-sm font-medium text-ink mb-1">
                Nom de la création *
              </label>
              <input
                id="pm-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink"
              />
              {errors.name && <p className="mt-1 text-xs text-rust">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="pm-cat" className="block text-sm font-medium text-ink mb-1">
                Catégorie *
              </label>
              <select
                id="pm-cat"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value as CategoryId)}
                className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="pm-price" className="block text-sm font-medium text-ink mb-1">
                Prix indicatif ({currencyLabel}) *
              </label>
              <input
                id="pm-price"
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink tabular-nums"
              />
              {errors.price && <p className="mt-1 text-xs text-rust">{errors.price}</p>}
            </div>

            <div>
              <label htmlFor="pm-avail" className="block text-sm font-medium text-ink mb-1">
                Disponibilité
              </label>
              <select
                id="pm-avail"
                value={availability}
                onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
                className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink"
              >
                <option value="disponible">Disponible</option>
                <option value="sur_commande">Sur commande</option>
                <option value="limite">Pièce limitée</option>
              </select>
            </div>

            <div>
              <label htmlFor="pm-pub" className="block text-sm font-medium text-ink mb-1">
                Publication
              </label>
              <select
                id="pm-pub"
                value={publicationStatus}
                onChange={(e) => setPublicationStatus(e.target.value as ProductPublicationStatus)}
                className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink"
              >
                <option value="publie">Publié</option>
                <option value="archive">Archivé</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="pm-short" className="block text-sm font-medium text-ink mb-1">
              Présentation courte (carte catalogue) *
            </label>
            <input
              id="pm-short"
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink"
            />
            {errors.shortDescription && (
              <p className="mt-1 text-xs text-rust">{errors.shortDescription}</p>
            )}
          </div>

          <div>
            <label htmlFor="pm-desc" className="block text-sm font-medium text-ink mb-1">
              Description détaillée *
            </label>
            <textarea
              id="pm-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink resize-y"
            />
            {errors.description && <p className="mt-1 text-xs text-rust">{errors.description}</p>}
          </div>

          {/* Media picker */}
          <div className="p-3.5 rounded-[4px] bg-linen border border-taupe/70 space-y-2.5">
            <label htmlFor="pm-img" className="block text-sm font-medium text-ink">
              Visuel principal (URL ou image locale)
            </label>
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt="Aperçu produit"
                  className="w-20 h-16 object-cover rounded-[4px] border border-taupe shrink-0"
                />
              )}
              <div className="flex-1 w-full space-y-2">
                <input
                  id="pm-img"
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="/assets/photos/... ou https://..."
                  className="w-full px-3 py-2 text-xs bg-parchment border border-taupe rounded-[4px] text-ink"
                />
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-plum cursor-pointer hover:underline">
                  <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Importer une image depuis l’appareil (stockage local)</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="sr-only" />
                </label>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="pm-dim" className="block text-sm font-medium text-ink mb-1">
                Dimensions / taille
              </label>
              <input
                id="pm-dim"
                type="text"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink"
              />
            </div>
            <div>
              <label htmlFor="pm-lead" className="block text-sm font-medium text-ink mb-1">
                Délai indicatif
              </label>
              <input
                id="pm-lead"
                type="text"
                value={leadTime}
                onChange={(e) => setLeadTime(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink"
              />
            </div>
          </div>

          {!product && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="pm-var" className="block text-sm font-medium text-ink mb-1">
                  Teinte principale
                </label>
                <input
                  id="pm-var"
                  type="text"
                  value={variantLabel}
                  onChange={(e) => setVariantLabel(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink"
                />
              </div>
              <div>
                <label htmlFor="pm-color" className="block text-sm font-medium text-ink mb-1">
                  Couleur pastille
                </label>
                <input
                  id="pm-color"
                  type="color"
                  value={variantColor}
                  onChange={(e) => setVariantColor(e.target.value)}
                  className="w-full h-[38px] p-1 bg-linen border border-taupe rounded-[4px] cursor-pointer"
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="accent-plum w-4 h-4"
              />
              <span>Mettre en avant sur l’accueil</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={customizable}
                onChange={(e) => setCustomizable(e.target.checked)}
                className="accent-plum w-4 h-4"
              />
              <span>Personnalisable sur mesure</span>
            </label>
          </div>

          <div className="pt-4 border-t border-taupe/70 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-ink border border-taupe rounded-[4px] hover:bg-oat transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-hover transition-colors cursor-pointer"
            >
              {product ? 'Enregistrer les modifications' : 'Créer la fiche'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
