'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useLanguageStore } from '@/store/languageStore';
import { getApiUrl } from '@/lib/api';
import { RoastLevel } from '@/types';

interface AdminProduct {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  weight_grams: number;
  origin: string;
  variety: string;
  process: string;
  roast_level: RoastLevel;
  altitude?: string | null;
  tasting_notes?: string | null;
  image_url?: string | null;
  is_active: boolean | number;
}

interface AdminOrderItem {
  id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
  grind_size: string;
}

interface AdminOrder {
  id: number;
  order_number: string;
  total_amount: number;
  items_subtotal: number;
  shipping_fee: number;
  status: string;
  payment_status?: string | null;
  payment_type?: string | null;
  shipping_recipient_name: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_postal_code: string;
  shipping_courier: string;
  shipping_service?: string | null;
  tracking_number?: string | null;
  created_at: string;
  items: AdminOrderItem[];
}

interface OrderSummary {
  total_orders: number;
  paid_orders: number;
  pending_orders: number;
  total_revenue: number;
}

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  status: 'NEW' | 'READ' | 'REPLIED';
  created_at: string;
}

const EMPTY_PRODUCT_FORM = {
  name: '',
  slug: '',
  description: '',
  price: '150000',
  stock: '25',
  weight_grams: '200',
  origin: 'Bondowoso, East Java',
  variety: 'Arabica',
  process: 'Fullwash Process',
  roast_level: 'MEDIUM' as RoastLevel,
  altitude: '1400 - 1600 MASL',
  tasting_notes: '',
  image_url: '/products/arabica-fullwash.jpg',
  is_active: true
};

const ORDER_STATUSES = ['PENDING', 'PAID', 'PROCESSING', 'SHIPPED', 'COMPLETED', 'CANCELLED'];
const ROAST_LEVELS: RoastLevel[] = ['LIGHT', 'LIGHT_MEDIUM', 'MEDIUM', 'MEDIUM_DARK', 'DARK'];

export default function AdminDashboardPage() {
  const router = useRouter();
  const { token, user, logout } = useAuthStore();
  const { lang } = useLanguageStore();

  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'messages'>('products');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Data state
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [summary, setSummary] = useState<OrderSummary>({
    total_orders: 0,
    paid_orders: 0,
    pending_orders: 0,
    total_revenue: 0
  });
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Product modal / form state
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);
  const [savingProduct, setSavingProduct] = useState(false);

  // Inline order editing map: orderId -> { status, tracking_number }
  const [orderEdits, setOrderEdits] = useState<Record<number, { status: string; tracking_number: string }>>({});
  const [savingOrderId, setSavingOrderId] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isId = mounted ? lang === 'id' : true;

  const showFeedback = (type: 'success' | 'error', text: string) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 4500);
  };

  const fetchAllData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const apiBase = getApiUrl();

      const [prodRes, orderRes, msgRes] = await Promise.all([
        fetch(`${apiBase}/admin/products`, { headers }),
        fetch(`${apiBase}/admin/orders`, { headers }),
        fetch(`${apiBase}/admin/messages`, { headers })
      ]);

      if (prodRes.status === 401 || prodRes.status === 403) {
        logout();
        router.push('/login');
        return;
      }

      const [prodJson, orderJson, msgJson] = await Promise.all([
        prodRes.json(),
        orderRes.json(),
        msgRes.json()
      ]);

      if (prodRes.ok) setProducts(prodJson.data?.products || []);
      if (orderRes.ok) {
        const loadedOrders: AdminOrder[] = orderJson.data?.orders || [];
        setOrders(loadedOrders);
        if (orderJson.data?.summary) setSummary(orderJson.data.summary);

        const initialEdits: Record<number, { status: string; tracking_number: string }> = {};
        loadedOrders.forEach((o) => {
          initialEdits[o.id] = {
            status: o.status,
            tracking_number: o.tracking_number || ''
          };
        });
        setOrderEdits(initialEdits);
      }
      if (msgRes.ok) setMessages(msgJson.data?.messages || []);
    } catch (err: any) {
      showFeedback('error', err.message || 'Gagal memuat data admin.');
    } finally {
      setLoading(false);
    }
  }, [token, logout, router]);

  useEffect(() => {
    if (mounted && token && user?.role === 'admin') {
      fetchAllData();
    }
  }, [mounted, token, user, fetchAllData]);

  // Product Handlers
  const openCreateProduct = () => {
    setEditingProductId(null);
    setProductForm(EMPTY_PRODUCT_FORM);
    setIsProductFormOpen(true);
  };

  const openEditProduct = (product: AdminProduct) => {
    setEditingProductId(product.id);
    setProductForm({
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: String(product.price),
      stock: String(product.stock),
      weight_grams: String(product.weight_grams || 200),
      origin: product.origin,
      variety: product.variety,
      process: product.process,
      roast_level: product.roast_level,
      altitude: product.altitude || '',
      tasting_notes: product.tasting_notes || '',
      image_url: product.image_url || '/products/arabica-fullwash.jpg',
      is_active: Boolean(product.is_active)
    });
    setIsProductFormOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSavingProduct(true);

    try {
      const apiBase = getApiUrl();
      const url = editingProductId
        ? `${apiBase}/admin/products/${editingProductId}`
        : `${apiBase}/admin/products`;
      const method = editingProductId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...productForm,
          price: Number(productForm.price),
          stock: Number(productForm.stock),
          weight_grams: Number(productForm.weight_grams)
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Gagal menyimpan produk.');

      showFeedback('success', data.message || 'Produk tersimpan.');
      setIsProductFormOpen(false);
      await fetchAllData();
    } catch (err: any) {
      showFeedback('error', err.message || 'Terjadi kesalahan saat menyimpan produk.');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (product: AdminProduct) => {
    if (!token) return;
    const confirmed = window.confirm(
      isId
        ? `Hapus atau arsipkan produk "${product.name}"?`
        : `Delete or archive product "${product.name}"?`
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`${getApiUrl()}/admin/products/${product.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Gagal menghapus produk.');

      showFeedback('success', data.message);
      await fetchAllData();
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  // Order Update Handler
  const handleSaveOrder = async (orderId: number) => {
    if (!token) return;
    const edit = orderEdits[orderId];
    if (!edit) return;

    setSavingOrderId(orderId);
    try {
      const res = await fetch(`${getApiUrl()}/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          status: edit.status,
          tracking_number: edit.tracking_number
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Gagal memperbarui order.');

      showFeedback('success', data.message);
      await fetchAllData();
    } catch (err: any) {
      showFeedback('error', err.message);
    } finally {
      setSavingOrderId(null);
    }
  };

  // Contact Message Status Handler
  const handleUpdateMessageStatus = async (id: number, status: 'NEW' | 'READ' | 'REPLIED') => {
    if (!token) return;
    try {
      const res = await fetch(`${getApiUrl()}/admin/messages/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Gagal memperbarui status pesan.');

      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
      showFeedback('success', data.message);
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  if (!mounted) return null;

  // Guard: Non-admin user
  if (!token || user?.role !== 'admin') {
    return (
      <div className="min-h-screen pt-36 pb-24 px-6 flex items-center justify-center">
        <div className="max-w-md w-full p-8 rounded-3xl backdrop-blur-2xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08] text-center space-y-5">
          <span className="text-amber-500 text-xs font-mono uppercase tracking-widest block font-semibold">
            {isId ? 'Akses Terbatas' : 'Restricted Access'}
          </span>
          <h1 className="font-serif text-3xl font-bold text-stone-100 dark:text-stone-100 light-text-title">
            {isId ? 'Dashboard Admin Roastery' : 'Roastery Admin Dashboard'}
          </h1>
          <p className="text-xs sm:text-sm text-stone-400 dark:text-stone-400 light-text-body">
            {isId
              ? 'Silakan masuk menggunakan akun administrator untuk mengelola produk, nomor resi pesanan, dan pesan kontak.'
              : 'Please sign in with an administrator account to manage products, shipment tracking, and contact messages.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/login"
              className="px-6 py-3 rounded-2xl backdrop-blur-2xl bg-amber-500/20 dark:bg-amber-500/25 border border-amber-600/40 dark:border-amber-400/50 text-amber-950 dark:text-amber-200 font-mono font-bold text-xs uppercase tracking-wider"
            >
              {isId ? 'Masuk Admin' : 'Admin Sign In'}
            </Link>
            <Link
              href="/catalog"
              className="px-6 py-3 rounded-2xl border border-stone-300 dark:border-white/15 text-stone-700 dark:text-stone-300 font-mono text-xs uppercase tracking-wider"
            >
              {isId ? 'Ke Katalog' : 'Back to Catalog'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-8 lg:px-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 dark:border-white/10 light:border-stone-300 pb-6">
          <div>
            <span className="text-amber-500 text-xs font-mono tracking-widest uppercase font-semibold block mb-1">
              DOA Coffee Management Console
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-stone-100 dark:text-stone-100 light-text-title tracking-tight">
              {isId ? 'Dashboard Admin' : 'Admin Dashboard'}
            </h1>
            <p className="text-xs font-mono text-stone-400 dark:text-stone-400 light-text-muted mt-1">
              {isId ? `Masuk sebagai ${user.name} (${user.email})` : `Signed in as ${user.name} (${user.email})`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchAllData}
              className="px-4 py-2.5 rounded-xl border border-stone-300 dark:border-white/15 text-xs font-mono uppercase tracking-wider text-stone-700 dark:text-stone-200 hover:border-amber-500 transition cursor-pointer"
            >
              {loading ? (isId ? 'Memuat...' : 'Loading...') : (isId ? 'Muat Ulang' : 'Refresh')}
            </button>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push('/login');
              }}
              className="px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-mono uppercase tracking-wider text-red-600 dark:text-red-300 hover:bg-red-500/20 transition cursor-pointer"
            >
              {isId ? 'Keluar' : 'Logout'}
            </button>
          </div>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 dark:text-stone-400 light-text-muted block">
              {isId ? 'Total Produk' : 'Total Products'}
            </span>
            <span className="text-2xl sm:text-3xl font-mono font-bold text-stone-100 dark:text-stone-100 light-text-title mt-1 block">
              {products.length}
            </span>
          </div>

          <div className="p-5 rounded-2xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 dark:text-stone-400 light-text-muted block">
              {isId ? 'Total Pesanan' : 'Total Orders'}
            </span>
            <span className="text-2xl sm:text-3xl font-mono font-bold text-stone-100 dark:text-stone-100 light-text-title mt-1 block">
              {summary.total_orders}
            </span>
          </div>

          <div className="p-5 rounded-2xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 dark:text-stone-400 light-text-muted block">
              {isId ? 'Pendapatan Terkonfirmasi' : 'Confirmed Revenue'}
            </span>
            <span className="text-xl sm:text-2xl font-mono font-bold text-amber-500 mt-1 block">
              Rp {Number(summary.total_revenue).toLocaleString('id-ID')}
            </span>
          </div>

          <div className="p-5 rounded-2xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 dark:text-stone-400 light-text-muted block">
              {isId ? 'Pesan Kontak Baru' : 'New Contact Messages'}
            </span>
            <span className="text-2xl sm:text-3xl font-mono font-bold text-emerald-500 mt-1 block">
              {messages.filter((m) => m.status === 'NEW').length}
            </span>
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`p-4 rounded-2xl text-xs font-mono border ${
              feedback.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-200'
                : 'bg-red-500/10 border-red-500/40 text-red-600 dark:text-red-300'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 dark:border-white/10 light:border-stone-300 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition cursor-pointer ${
              activeTab === 'products'
                ? 'bg-amber-500/20 border border-amber-500/50 text-amber-700 dark:text-amber-300'
                : 'border border-transparent text-stone-500 dark:text-stone-400 hover:text-amber-500'
            }`}
          >
            {isId ? `Produk (${products.length})` : `Products (${products.length})`}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-amber-500/20 border border-amber-500/50 text-amber-700 dark:text-amber-300'
                : 'border border-transparent text-stone-500 dark:text-stone-400 hover:text-amber-500'
            }`}
          >
            {isId ? `Pesanan & Resi (${orders.length})` : `Orders & Tracking (${orders.length})`}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('messages')}
            className={`px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition cursor-pointer ${
              activeTab === 'messages'
                ? 'bg-amber-500/20 border border-amber-500/50 text-amber-700 dark:text-amber-300'
                : 'border border-transparent text-stone-500 dark:text-stone-400 hover:text-amber-500'
            }`}
          >
            {isId ? `Pesan Kontak (${messages.length})` : `Contact Inbox (${messages.length})`}
          </button>
        </div>

        {/* ============================================================ */}
        {/* TAB 1: PRODUCTS CRUD                                         */}
        {/* ============================================================ */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-stone-100 dark:text-stone-100 light-text-title">
                {isId ? 'Manajemen Katalog Kopi' : 'Coffee Catalog Management'}
              </h2>
              <button
                type="button"
                onClick={openCreateProduct}
                className="px-5 py-3 rounded-2xl backdrop-blur-2xl bg-amber-500/20 dark:bg-amber-500/25 hover:bg-amber-500/35 border border-amber-600/40 dark:border-amber-400/50 text-amber-950 dark:text-amber-200 font-mono font-bold text-xs uppercase tracking-wider transition cursor-pointer"
              >
                + {isId ? 'Tambah Produk Baru' : 'Add New Product'}
              </button>
            </div>

            {/* Product Create/Edit Form */}
            {isProductFormOpen && (
              <form
                onSubmit={handleSaveProduct}
                className="p-6 sm:p-8 rounded-3xl backdrop-blur-2xl bg-white/[0.04] dark:bg-white/[0.04] light-card border border-amber-500/30 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-white/10 dark:border-white/10 light:border-stone-200 pb-4">
                  <h3 className="font-serif text-xl font-bold text-stone-100 dark:text-stone-100 light-text-title">
                    {editingProductId
                      ? (isId ? 'Edit Produk Kopi' : 'Edit Coffee Product')
                      : (isId ? 'Tambah Produk Kopi Baru' : 'Create New Coffee Product')}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsProductFormOpen(false)}
                    className="text-xs font-mono text-stone-400 hover:text-red-400 uppercase cursor-pointer"
                  >
                    {isId ? 'Tutup' : 'Close'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                      Nama Produk *
                    </label>
                    <input
                      type="text"
                      required
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                      Slug URL (opsional, otomatis jika kosong)
                    </label>
                    <input
                      type="text"
                      value={productForm.slug}
                      onChange={(e) => setProductForm({ ...productForm, slug: e.target.value })}
                      placeholder="arabica-ijen-honey"
                      className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                      Harga (Rp) *
                    </label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                        Stok *
                      </label>
                      <input
                        type="number"
                        min={0}
                        required
                        value={productForm.stock}
                        onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                        className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                        Berat (gram)
                      </label>
                      <input
                        type="number"
                        min={50}
                        value={productForm.weight_grams}
                        onChange={(e) => setProductForm({ ...productForm, weight_grams: e.target.value })}
                        className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                      Origin (Asal Daerah) *
                    </label>
                    <input
                      type="text"
                      required
                      value={productForm.origin}
                      onChange={(e) => setProductForm({ ...productForm, origin: e.target.value })}
                      className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                      Varietas *
                    </label>
                    <input
                      type="text"
                      required
                      value={productForm.variety}
                      onChange={(e) => setProductForm({ ...productForm, variety: e.target.value })}
                      className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                      Proses Pascapanen *
                    </label>
                    <input
                      type="text"
                      required
                      value={productForm.process}
                      onChange={(e) => setProductForm({ ...productForm, process: e.target.value })}
                      className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                      Roast Level *
                    </label>
                    <select
                      value={productForm.roast_level}
                      onChange={(e) => setProductForm({ ...productForm, roast_level: e.target.value as RoastLevel })}
                      className="w-full bg-stone-900/80 dark:bg-stone-900/80 light-bg-subtle border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                    >
                      {ROAST_LEVELS.map((rl) => (
                        <option key={rl} value={rl}>
                          {rl.replace('_', ' ')}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                      Ketinggian (Altitude)
                    </label>
                    <input
                      type="text"
                      value={productForm.altitude}
                      onChange={(e) => setProductForm({ ...productForm, altitude: e.target.value })}
                      className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                      URL Gambar (/products/...)
                    </label>
                    <input
                      type="text"
                      value={productForm.image_url}
                      onChange={(e) => setProductForm({ ...productForm, image_url: e.target.value })}
                      className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                    Tasting Notes
                  </label>
                  <input
                    type="text"
                    value={productForm.tasting_notes}
                    onChange={(e) => setProductForm({ ...productForm, tasting_notes: e.target.value })}
                    placeholder="Citrus, Caramel, Black Tea"
                    className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                    Deskripsi *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 resize-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <label className="inline-flex items-center gap-2 text-xs font-mono text-stone-300 dark:text-stone-300 light-text-body cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.is_active}
                      onChange={(e) => setProductForm({ ...productForm, is_active: e.target.checked })}
                      className="accent-amber-500 w-4 h-4"
                    />
                    <span>{isId ? 'Aktif di Katalog Publik' : 'Active in Public Catalog'}</span>
                  </label>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setIsProductFormOpen(false)}
                      className="px-5 py-2.5 rounded-xl border border-stone-500/40 text-xs font-mono uppercase text-stone-400 cursor-pointer"
                    >
                      {isId ? 'Batal' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      disabled={savingProduct}
                      className="px-6 py-2.5 rounded-xl bg-amber-500/25 border border-amber-500/50 text-amber-950 dark:text-amber-200 font-mono font-bold text-xs uppercase tracking-wider disabled:opacity-50 cursor-pointer"
                    >
                      {savingProduct
                        ? (isId ? 'Menyimpan...' : 'Saving...')
                        : (isId ? 'Simpan Produk' : 'Save Product')}
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Product List Table */}
            <div className="overflow-x-auto rounded-3xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 dark:border-white/10 light:border-stone-200 text-[10px] font-mono uppercase tracking-wider text-stone-400 dark:text-stone-400 light-text-muted">
                    <th className="py-4 px-5">Produk</th>
                    <th className="py-4 px-4">Origin & Proses</th>
                    <th className="py-4 px-4">Harga</th>
                    <th className="py-4 px-4">Stok</th>
                    <th className="py-4 px-4">Status</th>
                    <th className="py-4 px-5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 dark:divide-white/5 light:divide-stone-200 text-xs">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-5">
                        <div className="font-serif font-bold text-sm text-stone-100 dark:text-stone-100 light-text-title">
                          {p.name}
                        </div>
                        <div className="font-mono text-[10px] text-stone-500">{p.slug}</div>
                      </td>
                      <td className="py-4 px-4 text-stone-300 dark:text-stone-300 light-text-body">
                        <div>{p.origin}</div>
                        <div className="text-[11px] text-stone-500">{p.process}</div>
                      </td>
                      <td className="py-4 px-4 font-mono font-bold text-amber-500">
                        Rp {Number(p.price).toLocaleString('id-ID')}
                      </td>
                      <td className="py-4 px-4 font-mono text-stone-200 dark:text-stone-200 light-text-title">
                        {p.stock}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-mono uppercase ${
                            p.is_active
                              ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                              : 'bg-stone-500/15 text-stone-400 border border-stone-500/30'
                          }`}
                        >
                          {p.is_active ? 'Active' : 'Archived'}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditProduct(p)}
                          className="px-3 py-1.5 rounded-lg border border-amber-500/40 text-amber-600 dark:text-amber-300 font-mono text-[11px] hover:bg-amber-500/15 transition cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p)}
                          className="px-3 py-1.5 rounded-lg border border-red-500/30 text-red-500 dark:text-red-300 font-mono text-[11px] hover:bg-red-500/15 transition cursor-pointer"
                        >
                          {isId ? 'Hapus' : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 2: ORDERS & TRACKING NUMBER (RESI)                       */}
        {/* ============================================================ */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-stone-100 dark:text-stone-100 light-text-title">
              {isId ? 'Pesanan Masuk & Input Nomor Resi' : 'Incoming Orders & Shipment Tracking'}
            </h2>

            {orders.length === 0 ? (
              <div className="p-12 text-center rounded-3xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08] font-mono text-xs text-stone-400">
                {isId ? 'Belum ada pesanan masuk.' : 'No orders recorded yet.'}
              </div>
            ) : (
              orders.map((order) => {
                const edit = orderEdits[order.id] || {
                  status: order.status,
                  tracking_number: order.tracking_number || ''
                };

                return (
                  <div
                    key={order.id}
                    className="p-6 rounded-3xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08] space-y-4"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/10 dark:border-white/10 light:border-stone-200 pb-4">
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="font-mono font-bold text-sm text-amber-500">
                            {order.order_number}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-white/10 dark:bg-white/10 light-bg-subtle border border-white/10 text-stone-200 dark:text-stone-200 light-text-title">
                            Order: {order.status}
                          </span>
                          {order.payment_status && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-emerald-500/15 border border-emerald-500/30 text-emerald-500">
                              Payment: {order.payment_status}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-400 dark:text-stone-400 light-text-muted font-mono mt-1">
                          {order.shipping_recipient_name} &bull; {order.shipping_phone} &bull; {order.shipping_courier} ({order.shipping_service || 'REG'})
                        </p>
                        <p className="text-xs text-stone-400 dark:text-stone-400 light-text-body mt-0.5">
                          {order.shipping_address}, {order.shipping_city} {order.shipping_postal_code}
                        </p>
                      </div>

                      <div className="text-left md:text-right">
                        <span className="text-[10px] font-mono uppercase text-stone-400 block">
                          Total
                        </span>
                        <span className="font-mono text-lg font-bold text-amber-500">
                          Rp {Number(order.total_amount).toLocaleString('id-ID')}
                        </span>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="space-y-1.5">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between text-xs font-mono text-stone-300 dark:text-stone-300 light-text-body"
                        >
                          <span>
                            {item.quantity}x {item.product_name} ({item.grind_size})
                          </span>
                          <span>Rp {Number(item.subtotal).toLocaleString('id-ID')}</span>
                        </div>
                      ))}
                    </div>

                    {/* Status & Resi Controls */}
                    <div className="pt-4 border-t border-white/10 dark:border-white/10 light:border-stone-200 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                      <div className="sm:col-span-4">
                        <label className="block text-[10px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                          Status Pesanan
                        </label>
                        <select
                          value={edit.status}
                          onChange={(e) =>
                            setOrderEdits((prev) => ({
                              ...prev,
                              [order.id]: { ...edit, status: e.target.value }
                            }))
                          }
                          className="w-full bg-stone-900/80 dark:bg-stone-900/80 light-bg-subtle border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3 py-2 text-xs font-mono text-stone-100 dark:text-stone-100 light-text-title"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-5">
                        <label className="block text-[10px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                          Nomor Resi Pengiriman (Tracking Number)
                        </label>
                        <input
                          type="text"
                          value={edit.tracking_number}
                          onChange={(e) =>
                            setOrderEdits((prev) => ({
                              ...prev,
                              [order.id]: { ...edit, tracking_number: e.target.value }
                            }))
                          }
                          placeholder="Contoh: JNE0123456789ID"
                          className="w-full bg-transparent border border-stone-700 dark:border-stone-700 light:border-stone-300 rounded-xl px-3 py-2 text-xs font-mono text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <button
                          type="button"
                          disabled={savingOrderId === order.id}
                          onClick={() => handleSaveOrder(order.id)}
                          className="w-full py-2.5 px-4 rounded-xl bg-amber-500/20 dark:bg-amber-500/25 hover:bg-amber-500/35 border border-amber-600/40 dark:border-amber-400/50 text-amber-950 dark:text-amber-200 font-mono font-bold text-xs uppercase tracking-wider disabled:opacity-50 cursor-pointer"
                        >
                          {savingOrderId === order.id
                            ? (isId ? 'Menyimpan...' : 'Saving...')
                            : (isId ? 'Simpan Resi' : 'Update Order')}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: CONTACT MESSAGES INBOX                                */}
        {/* ============================================================ */}
        {activeTab === 'messages' && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-stone-100 dark:text-stone-100 light-text-title">
              {isId ? 'Pesan Masuk dari Halaman Contact' : 'Contact Form Submissions'}
            </h2>

            {messages.length === 0 ? (
              <div className="p-12 text-center rounded-3xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08] font-mono text-xs text-stone-400">
                {isId ? 'Belum ada pesan kontak yang masuk.' : 'No contact messages yet.'}
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-6 rounded-3xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08] space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-serif font-bold text-base text-stone-100 dark:text-stone-100 light-text-title">
                        {msg.name}
                      </h3>
                      <a
                        href={`mailto:${msg.email}`}
                        className="text-xs font-mono text-amber-500 hover:underline"
                      >
                        {msg.email}
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      {(['NEW', 'READ', 'REPLIED'] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => handleUpdateMessageStatus(msg.id, st)}
                          className={`px-3 py-1 rounded-lg text-[10px] font-mono uppercase transition cursor-pointer ${
                            msg.status === st
                              ? 'bg-amber-500/25 border border-amber-500/50 text-amber-700 dark:text-amber-200 font-bold'
                              : 'border border-white/10 dark:border-white/10 light:border-stone-300 text-stone-400 hover:text-amber-500'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-stone-300 dark:text-stone-300 light-text-body leading-relaxed whitespace-pre-line">
                    {msg.message}
                  </p>

                  <span className="block text-[10px] font-mono text-stone-500">
                    {new Date(msg.created_at).toLocaleString('id-ID')}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
