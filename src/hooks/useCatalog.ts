import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { CATEGORIES, DEFAULT_SETTINGS } from '@/data/categories';
import { FALLBACK_HERO_BANNERS, FALLBACK_PRODUCTS } from '@/data/catalogFallback';
import { hasImageUrl, sortProductImages } from '@/lib/productImages';
import type { Banner, BlogPost, Product, SiteSettings, Testimonial } from '@/types/database';

export function useSiteSettings() {
  return useQuery<SiteSettings>({
    queryKey: ['site-settings'],
    initialData: DEFAULT_SETTINGS,
    staleTime: 1000 * 60 * 5,
    queryFn: async () => {
      if (!supabase) return DEFAULT_SETTINGS;
      try {
        const { data, error } = await supabase.from('settings').select('key, value');
        if (error || !data || data.length === 0) return DEFAULT_SETTINGS;
        const map: Record<string, unknown> = {};
        for (const row of data) {
          map[row.key as string] = row.value;
        }
        return {
          ...DEFAULT_SETTINGS,
          ...(map as Partial<SiteSettings>),
          free_shipping_threshold: Number(map.free_shipping_threshold ?? DEFAULT_SETTINGS.free_shipping_threshold),
          cod_limit: Number(map.cod_limit ?? DEFAULT_SETTINGS.cod_limit),
          cod_enabled: map.cod_enabled === undefined ? DEFAULT_SETTINGS.cod_enabled : Boolean(map.cod_enabled),
        };
      } catch {
        return DEFAULT_SETTINGS;
      }
    },
  });
}

export function useProducts() {
  return useQuery<Product[]>({
    queryKey: ['products-published'],
    initialData: FALLBACK_PRODUCTS,
    staleTime: 1000 * 60 * 2,
    queryFn: async () => {
      if (!supabase) return FALLBACK_PRODUCTS;
      try {
        const { data, error } = await supabase
          .from('products')
          .select(`
            *,
            category:categories(id, slug, name),
            images:product_images(*),
            variants:product_variants(*, bulk_price_tiers(*))
          `)
          .eq('status', 'published')
          .order('featured', { ascending: false })
          .order('name', { ascending: true });

        if (error || !data || data.length === 0) return FALLBACK_PRODUCTS;

        return data.map((row: Record<string, unknown>) => {
          const cat = row.category as { id: string; slug: string; name: string } | null;
          const dbImages = Array.isArray(row.images)
            ? sortProductImages(row.images as Product['images'])
            : [];
          const fallbackMatch = FALLBACK_PRODUCTS.find(
            (fp) => fp.slug === row.slug || fp.sku === row.sku
          );
          const resolvedImages =
            dbImages.some(hasImageUrl)
              ? dbImages
              : fallbackMatch && fallbackMatch.images.some(hasImageUrl)
                ? fallbackMatch.images
                : dbImages;

          return {
            ...(row as unknown as Product),
            category_slug: cat?.slug ?? 'spices',
            category_name: cat?.name ?? 'Spices',
            benefits: Array.isArray(row.benefits) ? (row.benefits as string[]) : [],
            nutrition: (row.nutrition as Record<string, string>) ?? {},
            images: resolvedImages,
            variants: Array.isArray(row.variants)
              ? (row.variants as Product['variants']).filter((v) => v.active)
              : [],
          };
        });
      } catch {
        return FALLBACK_PRODUCTS;
      }
    },
  });
}

export function useCategories() {
  const { data: products = FALLBACK_PRODUCTS } = useProducts();
  return CATEGORIES.map((cat) => ({
    ...cat,
    productCount: products.filter((p) => p.category_slug === cat.slug).length,
  }));
}

export function useHeroBanners() {
  return useQuery<Banner[]>({
    queryKey: ['hero-banners'],
    initialData: FALLBACK_HERO_BANNERS,
    staleTime: 1000 * 60 * 5,
    queryFn: async () => {
      if (!supabase) return FALLBACK_HERO_BANNERS;
      try {
        const { data, error } = await supabase
          .from('banners')
          .select('*')
          .eq('active', true)
          .order('sort_order', { ascending: true });
        if (error || !data || data.length === 0) return FALLBACK_HERO_BANNERS;
        return data as Banner[];
      } catch {
        return FALLBACK_HERO_BANNERS;
      }
    },
  });
}

export function useTestimonials() {
  return useQuery<Testimonial[]>({
    queryKey: ['testimonials'],
    staleTime: 1000 * 60 * 5,
    queryFn: async () => {
      if (!supabase) return [];
      try {
        const { data, error } = await supabase
          .from('testimonials')
          .select('*')
          .eq('active', true)
          .order('created_at', { ascending: false });
        if (error || !data) return [];
        return data as Testimonial[];
      } catch {
        return [];
      }
    },
  });
}

export function useBlogPosts() {
  return useQuery<BlogPost[]>({
    queryKey: ['blog-posts'],
    staleTime: 1000 * 60 * 5,
    queryFn: async () => {
      if (!supabase) return [];
      try {
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('published', true)
          .order('published_at', { ascending: false });
        if (error || !data) return [];
        return data as BlogPost[];
      } catch {
        return [];
      }
    },
  });
}
