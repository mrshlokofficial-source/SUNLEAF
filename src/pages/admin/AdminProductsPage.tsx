import { useEffect, useState } from 'react';
import { Plus, Upload, Save, Trash2 } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { CATEGORIES } from '@/data/categories';
import { recordAuditLog } from '@/lib/audit';
import { formatINR } from '@/lib/format';
import type { Product } from '@/types/database';

export function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [newProd, setNewProd] = useState({
    name: '',
    sku: '',
    slug: '',
    category_slug: 'spices',
    short_description: '',
    ingredients: '',
    shelf_life: '12 months',
    gst_rate: 5,
    pack_label: '100 g Pouch',
    weight_g: 100,
    price: 150,
    mrp: 175,
    stock: 100,
    bulk_pack_label: '5 kg Bag',
    bulk_price: 1100,
    bulk_tier_20: 990,
  });

  const loadProducts = async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from('products')
      .select('*, category:categories(id, slug, name), images:product_images(*), variants:product_variants(*, bulk_price_tiers(*))')
      .order('name', { ascending: true });
    if (data) {
      setProducts(
        data.map((r: Record<string, unknown>) => ({
          ...(r as unknown as Product),
          category_slug: (r.category as { slug?: string } | null)?.slug || 'spices',
          category_name: (r.category as { name?: string } | null)?.name || 'Spices',
        }))
      );
    }
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setStatusMsg(null);

    const { data: catRow } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', newProd.category_slug)
      .single();

    if (!catRow) return;

    const slug =
      newProd.slug.trim() ||
      newProd.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

    const { data: created, error } = await supabase
      .from('products')
      .insert({
        name: newProd.name.trim(),
        sku: newProd.sku.trim().toUpperCase(),
        slug,
        category_id: catRow.id,
        short_description: newProd.short_description,
        description: newProd.short_description,
        ingredients: newProd.ingredients || `100% ${newProd.name}`,
        shelf_life: newProd.shelf_life,
        gst_rate: newProd.gst_rate,
        status: 'published',
        featured: false,
      })
      .select('id')
      .single();

    if (error || !created) {
      setStatusMsg(error?.message || 'Could not create product.');
      return;
    }

    await supabase.from('product_images').insert({
      product_id: created.id,
      alt_text: `Sunleaf Spices ${newProd.name}`,
      needs_reshoot: true,
      is_primary: true,
    });

    await supabase.from('product_variants').insert({
      product_id: created.id,
      sku: `${newProd.sku.trim().toUpperCase()}-R1`,
      pack_label: newProd.pack_label,
      weight_g: newProd.weight_g,
      price: newProd.price,
      mrp: newProd.mrp,
      price_tbc: false,
      stock: newProd.stock,
      is_bulk: false,
      active: true,
    });

    const { data: bulkVar } = await supabase
      .from('product_variants')
      .insert({
        product_id: created.id,
        sku: `${newProd.sku.trim().toUpperCase()}-B1`,
        pack_label: newProd.bulk_pack_label,
        weight_g: 5000,
        price: newProd.bulk_price,
        mrp: Math.round(newProd.bulk_price * 1.15),
        price_tbc: false,
        stock: 40,
        moq_bulk: 5,
        is_bulk: true,
        active: true,
      })
      .select('id')
      .single();

    if (bulkVar) {
      await supabase.from('bulk_price_tiers').insert([
        { variant_id: bulkVar.id, min_qty: 5, unit_price: newProd.bulk_price },
        { variant_id: bulkVar.id, min_qty: 20, unit_price: newProd.bulk_tier_20 },
      ]);
    }

    await recordAuditLog({
      action: 'create_product',
      entity_type: 'product',
      entity_id: created.id,
      metadata: { sku: newProd.sku, name: newProd.name },
    });

    setStatusMsg(`Created ${newProd.name} with retail & bulk variants!`);
    setNewProd({ ...newProd, name: '', sku: '', slug: '', short_description: '' });
    await loadProducts();
  };

  const handleUpdateVariant = async (variantId: string, price: number, stock: number, priceTbc: boolean) => {
    if (!supabase) return;
    await supabase
      .from('product_variants')
      .update({ price, stock, price_tbc: priceTbc })
      .eq('id', variantId);
    await recordAuditLog({
      action: 'update_variant',
      entity_type: 'product_variant',
      entity_id: variantId,
      metadata: { price, stock, price_tbc: priceTbc },
    });
    setStatusMsg('Variant updated.');
    await loadProducts();
  };

  const handleImageUpload = async (productId: string, file: File) => {
    if (!supabase) return;
    const ext = file.name.split('.').pop() || 'webp';
    const path = `products/${productId}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from('product-images').upload(path, file);
    if (error) {
      setStatusMsg(error.message);
      return;
    }
    const { data: pub } = supabase.storage.from('product-images').getPublicUrl(path);
    const { data: existingImgs } = await supabase
      .from('product_images')
      .select('id, is_primary')
      .eq('product_id', productId)
      .order('is_primary', { ascending: false })
      .order('sort_order', { ascending: true });

    const targetImgId = existingImgs?.[0]?.id;
    if (targetImgId) {
      await supabase
        .from('product_images')
        .update({
          studio_url: pub.publicUrl,
          cutout_url: pub.publicUrl,
          thumb_url: pub.publicUrl,
          needs_reshoot: false,
        })
        .eq('id', targetImgId);
    } else {
      const prodName = products.find((p) => p.id === productId)?.name ?? 'Sunleaf product';
      await supabase.from('product_images').insert({
        product_id: productId,
        studio_url: pub.publicUrl,
        cutout_url: pub.publicUrl,
        thumb_url: pub.publicUrl,
        alt_text: `Sunleaf Spices ${prodName}`,
        needs_reshoot: false,
        is_primary: true,
        sort_order: 0,
      });
    }

    await recordAuditLog({
      action: 'upload_product_image',
      entity_type: 'product',
      entity_id: productId,
      metadata: { url: pub.publicUrl },
    });
    setStatusMsg('Product image uploaded and live!');
    await loadProducts();
  };

  const handleDeleteProduct = async (productId: string, name: string) => {
    if (!supabase) return;
    await supabase.from('products').delete().eq('id', productId);
    await recordAuditLog({
      action: 'delete_product',
      entity_type: 'product',
      entity_id: productId,
      metadata: { name },
    });
    await loadProducts();
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout title="Products & Inventory">
      <div className="space-y-6">
        {statusMsg && (
          <p className="rounded-2xl bg-leaf/10 px-4 py-3 text-xs font-semibold text-leaf">
            {statusMsg}
          </p>
        )}

        {/* Create Product Form */}
        <form
          onSubmit={handleCreateProduct}
          className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft space-y-4"
        >
          <h2 className="font-serif text-2xl font-bold text-deep flex items-center gap-2">
            <Plus className="h-5 w-5 text-leaf" /> Add New Product with Retail &amp; Bulk Tiers
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              required
              placeholder="Product Name"
              value={newProd.name}
              onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
              className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="SKU (e.g. SL-SP-099)"
              value={newProd.sku}
              onChange={(e) => setNewProd({ ...newProd, sku: e.target.value })}
              className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs uppercase"
            />
            <select
              value={newProd.category_slug}
              onChange={(e) => setNewProd({ ...newProd, category_slug: e.target.value })}
              className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
            <input
              required
              placeholder="Short Description"
              value={newProd.short_description}
              onChange={(e) => setNewProd({ ...newProd, short_description: e.target.value })}
              className="sm:col-span-3 rounded-xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
            />
            <input
              placeholder="Retail Pack (e.g. 100 g Pouch)"
              value={newProd.pack_label}
              onChange={(e) => setNewProd({ ...newProd, pack_label: e.target.value })}
              className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
            />
            <input
              type="number"
              placeholder="Retail Price (INR)"
              value={newProd.price}
              onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })}
              className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
            />
            <input
              type="number"
              placeholder="Initial Stock"
              value={newProd.stock}
              onChange={(e) => setNewProd({ ...newProd, stock: Number(e.target.value) })}
              className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
            />
            <input
              placeholder="Bulk Pack (e.g. 5 kg Bag)"
              value={newProd.bulk_pack_label}
              onChange={(e) => setNewProd({ ...newProd, bulk_pack_label: e.target.value })}
              className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
            />
            <input
              type="number"
              placeholder="Bulk Price 5+ (INR)"
              value={newProd.bulk_price}
              onChange={(e) => setNewProd({ ...newProd, bulk_price: Number(e.target.value) })}
              className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
            />
            <input
              type="number"
              placeholder="Bulk Tier 20+ (INR)"
              value={newProd.bulk_tier_20}
              onChange={(e) => setNewProd({ ...newProd, bulk_tier_20: Number(e.target.value) })}
              className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-deep px-5 py-2 text-xs font-semibold text-cream hover:bg-leaf"
          >
            Create Product
          </button>
        </form>

        {/* Product List & Quick Price/Stock Editor */}
        <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl font-bold text-deep">
              Catalogue ({filtered.length})
            </h2>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter products..."
              className="rounded-full border border-ink/15 bg-cream/50 px-4 py-1.5 text-xs"
            />
          </div>

          <div className="space-y-3">
            {filtered.map((p) => {
              const isOpen = selectedId === p.id;
              return (
                <div key={p.id} className="rounded-2xl border border-ink/10 bg-cream/50 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-leaf">
                        {p.sku} · {p.category_name} · {p.status}
                      </p>
                      <p className="font-serif text-lg font-bold text-deep">{p.name}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1 rounded-full border border-deep/20 bg-white px-3 py-1.5 text-xs font-semibold text-deep cursor-pointer">
                        <Upload className="h-3.5 w-3.5" /> Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void handleImageUpload(p.id, f);
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setSelectedId(isOpen ? null : p.id)}
                        className="rounded-full bg-deep px-3.5 py-1.5 text-xs font-semibold text-cream"
                      >
                        {isOpen ? 'Close Variants' : 'Edit Prices & Stock'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteProduct(p.id, p.name)}
                        aria-label={`Delete ${p.name}`}
                        className="p-1.5 text-ink/40 hover:text-chilli"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-4 pt-3 border-t border-ink/10 space-y-2">
                      {(p.variants ?? []).map((v) => (
                        <VariantInlineEditor
                          key={v.id}
                          variant={v}
                          onSave={handleUpdateVariant}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

function VariantInlineEditor({
  variant,
  onSave,
}: {
  variant: Product['variants'][0];
  onSave: (id: string, price: number, stock: number, priceTbc: boolean) => Promise<void>;
}) {
  const [price, setPrice] = useState(variant.price);
  const [stock, setStock] = useState(variant.stock);
  const [tbc, setTbc] = useState(Boolean(variant.price_tbc));

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-3 text-xs">
      <span className="font-semibold text-deep min-w-[140px]">
        {variant.pack_label} ({variant.is_bulk ? 'Bulk' : 'Retail'})
      </span>
      <label className="flex items-center gap-1">
        Price ({formatINR(price)}):
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-24 rounded-lg border border-ink/15 px-2 py-1"
        />
      </label>
      <label className="flex items-center gap-1">
        Stock:
        <input
          type="number"
          value={stock}
          onChange={(e) => setStock(Number(e.target.value))}
          className="w-20 rounded-lg border border-ink/15 px-2 py-1"
        />
      </label>
      <label className="flex items-center gap-1 cursor-pointer">
        <input
          type="checkbox"
          checked={tbc}
          onChange={(e) => setTbc(e.target.checked)}
        />
        Price TBC
      </label>
      <button
        type="button"
        onClick={() => void onSave(variant.id, price, stock, tbc)}
        className="ml-auto inline-flex items-center gap-1 rounded-full bg-leaf px-3 py-1 font-semibold text-cream"
      >
        <Save className="h-3 w-3" /> Save
      </button>
    </div>
  );
}
