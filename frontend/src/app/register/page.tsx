'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useLanguageStore } from '@/store/languageStore';
import { getApiUrl } from '@/lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const { lang } = useLanguageStore();
  const { setAuth } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    city: '',
    postal_code: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isId = mounted ? lang === 'id' : true;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.password.length < 6) {
      setError(isId ? 'Kata sandi minimal 6 karakter.' : 'Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`${getApiUrl()}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (!res.ok || !data.data?.token) {
        throw new Error(data.message || (isId ? 'Registrasi gagal.' : 'Registration failed.'));
      }

      setAuth(data.data.token, {
        ...data.data.user,
        phone: form.phone || null,
        address: form.address || null,
        city: form.city || null,
        postal_code: form.postal_code || null
      });
      router.push('/catalog');
    } catch (err: any) {
      setError(err.message || (isId ? 'Tidak dapat terhubung ke server.' : 'Unable to connect to server.'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 sm:px-12 flex items-center justify-center transition-colors duration-300">
      <div className="w-full max-w-lg space-y-8">
        <div className="text-center">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase font-semibold block mb-2">
            {isId ? 'Keanggotaan DOA Coffee' : 'DOA Coffee Membership'}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 dark:text-stone-100 light-text-title tracking-tight">
            {isId ? 'Buat Akun Baru' : 'Create Account'}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-stone-400 dark:text-stone-400 light-text-body">
            {isId
              ? 'Simpan alamat pengiriman Anda agar proses pemesanan biji kopi lebih praktis.'
              : 'Save your shipping profile for effortless specialty coffee ordering.'}
          </p>
        </div>

        <div className="p-8 rounded-3xl backdrop-blur-2xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08] dark:border-white/[0.08] space-y-6">
          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-xs font-mono text-red-500 dark:text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                {isId ? 'Nama Lengkap *' : 'Full Name *'}
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder={isId ? 'Budi Santoso' : 'Alex Johnson'}
                className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                  {isId ? 'Email *' : 'Email *'}
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                  {isId ? 'Kata Sandi *' : 'Password *'}
                </label>
                <input
                  type="password"
                  name="password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min. 6 karakter"
                  className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                  {isId ? 'No. WhatsApp (Opsional)' : 'WhatsApp Number (Optional)'}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="0812xxxxxxxx"
                  className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                  {isId ? 'Kota (Opsional)' : 'City (Optional)'}
                </label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Bondowoso"
                  className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                  {isId ? 'Alamat (Opsional)' : 'Address (Optional)'}
                </label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder={isId ? 'Nama jalan, RT/RW, Kecamatan' : 'Street address'}
                  className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                  {isId ? 'Kode Pos' : 'Postal Code'}
                </label>
                <input
                  type="text"
                  name="postal_code"
                  value={form.postal_code}
                  onChange={handleChange}
                  placeholder="68215"
                  className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full backdrop-blur-2xl bg-amber-500/20 dark:bg-amber-500/25 hover:bg-amber-500/30 dark:hover:bg-amber-500/40 border border-amber-600/40 dark:border-amber-400/50 text-amber-950 dark:text-amber-200 font-mono font-bold text-xs uppercase tracking-wider py-4 rounded-2xl transition-all duration-300 disabled:opacity-50 cursor-pointer"
            >
              {isLoading
                ? (isId ? 'Mendaftarkan Akun...' : 'Creating Account...')
                : (isId ? 'Daftar Sekarang' : 'Register Now')}
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 dark:border-white/10 light:border-stone-200 text-center text-xs font-mono text-stone-400 dark:text-stone-400 light-text-muted">
            {isId ? 'Sudah punya akun?' : 'Already have an account?'}{' '}
            <Link href="/login" className="text-amber-500 hover:underline font-bold">
              {isId ? 'Masuk di sini' : 'Sign in here'}
            </Link>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/catalog"
            className="text-stone-400 dark:text-stone-400 light-text-muted hover:text-amber-500 font-mono text-xs uppercase tracking-wider transition"
          >
            &larr; {isId ? 'Kembali ke Katalog' : 'Back to Catalog'}
          </Link>
        </div>
      </div>
    </div>
  );
}
