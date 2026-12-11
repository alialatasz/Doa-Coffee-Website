'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguageStore } from '@/store/languageStore';
import { getApiUrl } from '@/lib/api';

const GMAPS_URL =
  'https://www.google.com/maps?vet=10CAAQoqAOahcKEwiwgurwleKXAxUAAAAAHQAAAAAQBg..i&sca_esv=e2e56018dc726da6&client=firefox-b-d&hs=WUuq&mstk=AUtExfD15v62sa3xH-hzpwmmvlJphjIdJl-npT0yp6eT1CzCu3apWc1fQeJUHD_tDZkfgOKnchoNZvLs9x8TW63-8tUEpYnCqANuyU52p6El8z1G3yczhJ15asgs3Sovz88fMlOZaNDsg7Jxa7B6v_5XObbVcDjq5SuTB8oNYIuldBZg9g2SEMlOnaUcLI71Wy0FcqkeyI6SVbEmh3lk6cX4n-2_v-QkH-DO57k5cjZbvDvkuTE5bHzFGAr_goXpHHVu-bTw6RM6qLLI8r96aYo9wCFIZTckq2U1nDgVW1WopHwm8Q&hl=id&pvq=Cg0vZy8xMXNkNngyY25ugAEBkAEB&fvr=1&cs=1&um=1&ie=UTF-8&fb=1&gl=id&sa=X&ftid=0x2dd6dd8c8d61068d:0x1051115c84eab306';

const WA_URL =
  'https://wa.me/6281234567890?text=Halo%20DOA%20Coffee,%20saya%20ingin%20bertanya%20seputar%20biji%20kopi%20specialty%20dan%20pemesanan';

export default function ContactPage() {
  const { lang } = useLanguageStore();
  const isId = lang === 'id';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch(`${getApiUrl()}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || (isId ? 'Gagal mengirim pesan.' : 'Failed to send message.'));
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err: any) {
      setSubmitError(err.message || (isId ? 'Gagal terhubung ke server.' : 'Unable to reach server.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 sm:px-12 transition-colors duration-300">
      <div className="max-w-5xl mx-auto space-y-14">
        
        {/* Header */}
        <div className="border-b border-white/10 dark:border-white/10 light:border-stone-300 pb-8">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase mb-2 block font-semibold">
            {isId ? 'Hubungi Kami & Kunjungi Roastery' : 'Get in Touch & Visit the Roastery'}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-100 dark:text-stone-100 light-text-title tracking-tight">
            {isId ? 'Kontak DOA Coffee' : 'Contact Us'}
          </h1>
          <p className="mt-3 text-stone-400 dark:text-stone-400 light-text-body text-sm sm:text-base">
            {isId
              ? 'Ada pertanyaan seputar beans specialty kami, kemitraan kedai kopi (wholesale), atau reservasi sesi cupping?'
              : 'Have inquiries regarding our micro-lots, wholesale coffee bean supply, or cupping reservations?'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Info Card (Col 5) */}
          <div className="md:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08] dark:border-white/[0.08] space-y-6">
              
              {/* Alamat & Map Preview Box */}
              <div className="pb-6 border-b border-white/5 dark:border-white/5 light:border-stone-200">
                <span className="text-[10px] font-mono uppercase text-amber-500 tracking-widest block mb-2 font-semibold">
                  {isId ? 'Roastery & Tasting Room HQ' : 'Roastery & Tasting Room HQ'}
                </span>

                <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                  {/* Teks Alamat */}
                  <div className="flex-1">
                    <h3 className="text-sm font-serif font-bold text-stone-100 dark:text-stone-100 light-text-title mb-1">
                      DOA Coffee Roasters
                    </h3>
                    <p className="text-xs text-stone-300 dark:text-stone-300 light-text-body font-normal leading-relaxed">
                      Jl. Brigpol Sudarlan, Nangkaan,<br />
                      Kec. Bondowoso, Kabupaten Bondowoso,<br />
                      Jawa Timur 68215
                    </p>
                  </div>

                  {/* Kotak Kecil Mini Map */}
                  <a
                    href={GMAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex-shrink-0 w-full sm:w-28 h-24 rounded-xl overflow-hidden border border-white/10 hover:border-amber-500/60 bg-stone-900 transition-all duration-300 flex flex-col items-center justify-end p-2 shadow-md hover:scale-[1.03] cursor-pointer"
                    title={isId ? 'Buka Google Maps' : 'Open in Google Maps'}
                  >
                    {/* Embedded Map Visual */}
                    <iframe
                      src="https://maps.google.com/maps?q=Jl.+Brigpol+Sudarlan,+Nangkaan,+Bondowoso&t=&z=14&ie=UTF8&iwloc=&output=embed"
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-40 grayscale contrast-125 group-hover:opacity-75 group-hover:grayscale-0 transition-all duration-500"
                      tabIndex={-1}
                      loading="lazy"
                      title="Peta Lokasi DOA Coffee Bondowoso"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/50 to-transparent pointer-events-none" />

                    {/* Content inside Box */}
                    <div className="relative z-10 flex flex-col items-center gap-1 text-center pointer-events-none">
                      <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-stone-950 transition-colors">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                        </svg>
                      </div>
                      <span className="text-[9px] font-mono font-bold text-stone-200 group-hover:text-amber-400 tracking-wider">
                        MAPS ↗
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              {/* WhatsApp & Telepon (Direct Clickable Link) */}
              <div className="pb-6 border-b border-white/5 dark:border-white/5 light:border-stone-200">
                <span className="text-[10px] font-mono uppercase text-amber-500 tracking-widest block mb-1.5 font-semibold">
                  {isId ? 'WhatsApp & Layanan Pelanggan' : 'WhatsApp & Customer Care'}
                </span>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-sm font-mono text-stone-200 dark:text-stone-200 light-text-title hover:text-emerald-500 transition-colors"
                  title={isId ? 'Klik untuk chat WhatsApp' : 'Click to chat on WhatsApp'}
                >
                  <span className="font-semibold underline-offset-4 group-hover:underline">+62 812-3456-7890</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 group-hover:bg-emerald-500/20 group-hover:border-emerald-500 transition-all flex items-center gap-1 font-bold">
                    <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                    </svg>
                    Chat WA ↗
                  </span>
                </a>
                <span className="text-[11px] text-stone-400 dark:text-stone-400 light-text-muted font-mono block mt-1">
                  {isId ? 'Senin - Sabtu: 09:00 - 18:00 WIB' : 'Mon - Sat: 09:00 - 18:00 WIB'}
                </span>
              </div>

              {/* Email */}
              <div>
                <span className="text-[10px] font-mono uppercase text-amber-500 tracking-widest block mb-1 font-semibold">
                  {isId ? 'Email Roastery & Kemitraan' : 'Email & Wholesale Inquiries'}
                </span>
                <a
                  href="mailto:hello@doacoffee.com"
                  className="text-sm font-mono text-stone-200 dark:text-stone-200 light-text-title hover:text-amber-500 transition-colors"
                >
                  hello@doacoffee.com
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form (Col 7) */}
          <div className="md:col-span-7 p-8 sm:p-10 rounded-3xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08] dark:border-white/[0.08]">
            <h2 className="font-serif text-2xl font-bold text-stone-100 dark:text-stone-100 light-text-title mb-6">
              {isId ? 'Kirim Pesan ke Tim Roaster' : 'Send a Note to Our Roasters'}
            </h2>

            {submitted ? (
              <div className="space-y-4">
                <div className="p-6 bg-emerald-500/10 border border-emerald-500/40 rounded-2xl text-emerald-700 dark:text-emerald-200 text-xs font-mono">
                  {isId
                    ? 'Terima kasih! Pesan Anda telah tersimpan di sistem roastery kami. Tim kami akan merespons dalam 1x24 jam.'
                    : 'Thank you! Your message has been saved in our roastery inbox. We will get back to you within 24 hours.'}
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-mono text-amber-500 hover:underline uppercase tracking-wider cursor-pointer"
                >
                  {isId ? 'Kirim Pesan Lain' : 'Send Another Message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {submitError && (
                  <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-600 dark:text-red-300 text-xs font-mono">
                    {submitError}
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                    {isId ? 'Nama Lengkap *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isId ? 'Budi Santoso' : 'Alex Johnson'}
                    className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                    {isId ? 'Alamat Email *' : 'Email Address *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-stone-400 dark:text-stone-400 light-text-muted mb-1">
                    {isId ? 'Pesan / Pertanyaan Kopi *' : 'Your Message / Inquiry *'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={isId ? 'Tuliskan pesan atau kebutuhan biji kopi Anda...' : 'Tell us about your coffee needs...'}
                    className="w-full bg-transparent border-b border-stone-700 dark:border-stone-700 light:border-stone-300 py-2 text-sm text-stone-100 dark:text-stone-100 light-text-title focus:outline-none focus:border-amber-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full backdrop-blur-2xl bg-amber-500/20 dark:bg-amber-500/25 hover:bg-amber-500/30 dark:hover:bg-amber-500/40 border border-amber-600/40 dark:border-amber-400/50 text-amber-950 dark:text-amber-200 shadow-sm dark:shadow-[0_8px_24px_rgba(245,158,11,0.2)] font-mono font-bold text-xs uppercase tracking-wider py-4 rounded-2xl transition duration-300 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting
                    ? (isId ? 'Mengirim Pesan...' : 'Sending Message...')
                    : (isId ? 'Kirim Pesan Sekarang' : 'Send Message Now')}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Back Link */}
        <div className="pt-4 border-t border-white/10">
          <Link
            href="/catalog"
            className="text-stone-400 hover:text-amber-400 font-mono text-xs uppercase tracking-wider transition"
          >
            &larr; {isId ? 'Kembali ke Katalog' : 'Back to Catalog'}
          </Link>
        </div>

      </div>
    </div>
  );
}
