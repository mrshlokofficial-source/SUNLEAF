import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Package } from 'lucide-react';
import type { Product } from '@/types/database';
import { ProductImage } from '@/components/common/ProductImage';
import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { formatINR } from '@/lib/format';
import { getPrimaryProductImage, hasImageUrl } from '@/lib/productImages';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const { wishlistIds, toggleWishlist } = useAuthStore();
  const isWishlisted = wishlistIds.includes(product.id);

  const retailVariant =
    product.variants.find((v) => !v.is_bulk && v.active) ?? product.variants[0];
  const bulkVariant = product.variants.find((v) => v.is_bulk && v.active);
  const primaryImage = getPrimaryProductImage(product);

  const isOutOfStock = !retailVariant || retailVariant.stock <= 0;
  const hidePrice = !retailVariant || Boolean(retailVariant.price_tbc) || isOutOfStock;
  const isLifestylePhoto =
    Boolean(primaryImage?.studio_url) && !primaryImage?.cutout_url && hasImageUrl(primaryImage);

  const handleAddToCart = () => {
    if (!retailVariant || isOutOfStock) return;
    addItem({
      productId: product.id,
      variantId: retailVariant.id,
      slug: product.slug,
      sku: retailVariant.sku,
      name: product.name,
      packLabel: retailVariant.pack_label,
      unitPrice: retailVariant.price,
      mrp: retailVariant.mrp,
      priceTbc: retailVariant.price_tbc,
      gstRate: product.gst_rate ?? 5,
      weightG: retailVariant.weight_g,
      qty: retailVariant.moq_retail || 1,
      imageUrl: primaryImage?.thumb_url || primaryImage?.studio_url || primaryImage?.cutout_url || null,
      altText: primaryImage?.alt_text || product.name,
      maxStock: retailVariant.stock,
    });
  };

  return (
    <article className="group flex flex-col rounded-card bg-white/85 border border-ink/10 p-4 shadow-soft hover:-translate-y-1 transition-transform duration-300">
      <div className="relative mb-4 overflow-hidden rounded-card-sm bg-white">
        <Link to={`/products/${product.slug}`} className="block">
          <ProductImage
            image={primaryImage}
            productName={product.name}
            variant="studio"
            width={480}
            height={560}
            className={`w-full h-56 transition-transform duration-300 group-hover:scale-[1.03] ${
              isLifestylePhoto ? 'object-cover' : 'object-contain p-3'
            }`}
          />
        </Link>

        {isOutOfStock ? (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-chilli/90 px-3 py-1 text-[11px] font-semibold text-white">
            Out of Stock
          </span>
        ) : (
          product.badge && (
            <span className="absolute top-2.5 left-2.5 rounded-full bg-deep/90 px-3 py-1 text-[11px] font-semibold text-cream">
              {product.badge}
            </span>
          )
        )}

        <button
          type="button"
          onClick={() => void toggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute top-2.5 right-2.5 rounded-full p-2 backdrop-blur-sm transition-colors ${
            isWishlisted
              ? 'bg-chilli text-white'
              : 'bg-cream/90 text-ink/70 hover:text-chilli'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-wider text-leaf">
          <Link to={`/category/${product.category_slug}`} className="hover:underline">
            {product.category_name}
          </Link>
          {bulkVariant && (
            <span className="inline-flex items-center gap-1 text-ink/60">
              <Package className="h-3 w-3" aria-hidden="true" /> Bulk Ready
            </span>
          )}
        </div>

        <Link to={`/products/${product.slug}`} className="mt-1.5 block">
          <h3 className="font-serif text-xl font-bold text-deep leading-snug group-hover:text-leaf transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs text-ink/70 line-clamp-2 flex-1">
          {product.short_description}
        </p>

        {retailVariant && (
          <div className="mt-4 pt-3 border-t border-ink/10 flex items-center justify-between gap-2">
            <div>
              {hidePrice ? (
                <>
                  <span className="text-xs font-semibold text-chilli">
                    Out of Stock
                  </span>
                  <p className="text-[11px] text-ink/65">{retailVariant.pack_label}</p>
                </>
              ) : (
                <>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-base font-bold text-deep">
                      {formatINR(retailVariant.price)}
                    </span>
                    {retailVariant.mrp > retailVariant.price && (
                      <span className="text-xs text-ink/45 line-through">
                        {formatINR(retailVariant.mrp)}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-ink/65">{retailVariant.pack_label}</p>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className="inline-flex items-center gap-1.5 rounded-full bg-deep px-3.5 py-2 text-xs font-semibold text-cream hover:bg-leaf disabled:bg-ink/20 disabled:text-ink/55 disabled:cursor-not-allowed transition-colors"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              {isOutOfStock ? 'Out of Stock' : 'Add'}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
