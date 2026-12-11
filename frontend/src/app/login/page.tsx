'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useLanguageStore } from '@/store/languageStore';
import { getApiUrl } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const { lang } = useLanguageStore();
  const { setAuth, user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isId = mounted ? lang === 'id' : true;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch(`${getApiUrl()}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok || !data.data?.token) {
        throw new Error(data.message || (isId ? 'Gagal masuk. Periksa email dan kata sandi.' : 'Login failed. Please check your credentials.'));
      }

      setAuth(data.data.token, data.data.user);

      if (data.data.user.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/catalog');
      }
    } catch (err: any) {
      setError(err.message || (isId ? 'Tidak dapat terhubung ke server.' : 'Unable to connect to server.'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 sm:px-12 flex items-center justify-center transition-colors duration-300">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase font-semibold block mb-2">
            {isId ? 'Akses Akun DOA Coffee' : 'DOA Coffee Account Access'}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 dark:text-stone-100 light-text-title tracking-tight">
            {isId ? 'Masuk ke Akun' : 'Sign In'}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-stone-400 dark:text-stone-400 light-text-body">
            {isId
              ? 'Masuk untuk melacak pesanan, checkout lebih cepat, atau mengelola roastery.'
              : 'Sign in for faster checkout, order tracking, or roastery management.'}
          </p>
        </div>

        <div className="p-8 rounded-3xl backdrop-blur-2xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08] dark:border-white/[0.08] space-y-6">
          {mounted && user && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-600 dark:text-amber-300">
              {isId
                ? `Anda sudah masuk sebagai ${user.name} (${user.role}).`
                : `You are signed in as ${user.name} (${user.role}).`}
            </div>
          )}

          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-xs font-mono text-red-500 dark:text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1.5">
                {isId ? 'Alamat Email *' : 'Email Address *'}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1.5">
                {isId ? 'Kata Sandi *' : 'Password *'}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2.5 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full backdrop-blur-2xl bg-amber-500/20 dark:bg-amber-500/25 hover:bg-amber-500/30 dark:hover:bg-amber-500/40 border border-amber-600/40 dark:border-amber-400/50 text-amber-950 dark:text-amber-200 font-mono font-bold text-xs uppercase tracking-wider py-4 rounded-2xl transition-all duration-300 disabled:opacity-50 cursor-pointer"
            >
              {isLoading
                ? (isId ? 'Memverifikasi...' : 'Signing in...')
                : (isId ? 'Masuk Sekarang' : 'Sign In Now')}
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 dark:border-white/10 light:border-stone-200 text-center text-xs font-mono text-stone-400 dark:text-stone-400 light-text-muted">
            {isId ? 'Belum punya akun?' : "Don't have an account?"}{' '}
            <Link href="/register" className="text-amber-500 hover:underline font-bold">
              {isId ? 'Daftar di sini' : 'Register here'}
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
