<div align="center">

<br />

# ☕ DOA.COFFEE
### *Artisanal Indonesian Specialty Coffee Roastery & Full-Stack E-Commerce Platform*

> *“Setiap cangkir kopi adalah doa untuk tanah nusantara, para petani yang merawatnya, dan penikmat yang merayakannya.”*

<p>
  <img src="https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Express.js-4.21-1C1917?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL 8.0" />
  <img src="https://img.shields.io/badge/Midtrans-Snap_%26_Webhook-002855?style=for-the-badge" alt="Midtrans Snap" />
  <img src="https://img.shields.io/badge/License-MIT-D97706?style=for-the-badge" alt="MIT License" />
</p>

<p>
  <a href="#-tentang-proyek">Tentang Proyek</a> •
  <a href="#-koleksi-kopi-di-web">Koleksi Kopi</a> •
  <a href="#-fitur-unggulan">Fitur Unggulan</a> •
  <a href="#%EF%B8%8F-arsitektur-sistem">Arsitektur</a> •
  <a href="#-panduan-menjalankan">Quickstart</a> •
  <a href="#-rest-api-endpoints">API</a> •
  <a href="#-license">License</a>
</p>

<br />

<img src="frontend/public/products/tampilan-readme.png" alt="DOA Coffee Specialty Roastery Showcase" width="820" />
<br />
<sub><i>Featured Micro-Lot di Hero Slider Web — Yellow Caturra Roasted Beans (Argopuro, East Java)</i></sub>

</div>

---

## ✨ Tentang Proyek

**DOA Coffee** adalah platform e-commerce *specialty coffee* berbasis *monorepo* yang menghubungkan *micro-roastery* langsung ke penikmat kopi Nusantara. Dibangun dengan **Next.js 15 (App Router + React Server Components)** di sisi *frontend* dan **Express.js + MySQL 8.0** di sisi *backend*, aplikasi ini memadukan estetika editorial modern dengan keandalan transaksi **ACID** dan integrasi pembayaran **Midtrans Snap & SHA-512 Webhook**.

| Aspek | Implementasi |
| :--- | :--- |
| **Storefront UI** | Fullscreen Ken-Burns `HeroSlider`, Glassmorphism cards, Dark/Light theme, dan Bilingual (**ID / EN**) |
| **State Management** | **Zustand** (`cartStore`, `authStore`, `languageStore`, `themeStore`) dengan persistensi browser |
| **Keamanan Transaksi** | Pessimistic row locking (`SELECT ... FOR UPDATE`), verifikasi harga server-side, & hash **SHA-512** webhook |
| **Operasional Roastery** | **Admin Dashboard** (`/admin`) untuk CRUD produk, update resi (`tracking_number`), dan kotak masuk kontak |

---

## 🫘 Koleksi Kopi di Web

Seluruh visual di bawah merupakan **foto kemasan asli produk DOA Coffee** (`frontend/public/products/`) yang tampil langsung pada **Hero Slider**, **Katalog RSC (`/catalog`)**, dan halaman **Detail Produk (`/catalog/[slug]`)**:

<table>
  <tr>
    <td align="center" width="25%">
      <img src="frontend/public/products/arabica-fullwash.jpg" alt="Arabica Fullwash Roasted Beans" width="200" /><br />
      <strong>Arabica Fullwash</strong><br />
      <sub>East Java Highlands • Medium</sub><br />
      <sub><i>Citrus, Green Apple, Caramel</i></sub><br />
      <code>Rp 100.000 / 200g</code>
    </td>
    <td align="center" width="25%">
      <img src="frontend/public/products/arabica-luwak.jpg" alt="Arabica Luwak Roasted Beans" width="200" /><br />
      <strong>Arabica Luwak</strong><br />
      <sub>Highland Reserve • Medium</sub><br />
      <sub><i>Pecan Nut, Dark Chocolate</i></sub><br />
      <code>Rp 300.000 / 200g</code>
    </td>
    <td align="center" width="25%">
      <img src="frontend/public/products/arabica-natural.jpg" alt="Arabica Natural Roasted Beans" width="200" /><br />
      <strong>Arabica Natural</strong><br />
      <sub>Argopuro • Light Medium</sub><br />
      <sub><i>Ripe Mango, Strawberry Jam</i></sub><br />
      <code>Rp 150.000 / 200g</code>
    </td>
    <td align="center" width="25%">
      <img src="frontend/public/products/arabica-wine.jpg" alt="Arabica Wine Roasted Beans" width="200" /><br />
      <strong>Arabica Wine</strong><br />
      <sub>Mt. Ijen • Light Medium</sub><br />
      <sub><i>Red Wine, Concord Grape</i></sub><br />
      <code>Rp 200.000 / 200g</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="25%">
      <img src="frontend/public/products/excelsa.jpg" alt="Excelsa Roasted Beans" width="200" /><br />
      <strong>Excelsa</strong><br />
      <sub>Wonoboyo • Medium</sub><br />
      <sub><i>Jackfruit, Tart Cherry, Tamarind</i></sub><br />
      <code>Rp 150.000 / 200g</code>
    </td>
    <td align="center" width="25%">
      <img src="frontend/public/products/orange-bourbon.jpg" alt="Orange Bourbon Roasted Beans" width="200" /><br />
      <strong>Orange Bourbon</strong><br />
      <sub>Ijen Plateau • Light</sub><br />
      <sub><i>Mandarin Orange, Acacia Honey</i></sub><br />
      <code>Rp 200.000 / 200g</code>
    </td>
    <td align="center" width="25%">
      <img src="frontend/public/products/robusta-classic.jpg" alt="Robusta Classic Roasted Beans" width="200" /><br />
      <strong>Robusta Classic</strong><br />
      <sub>Dampit, Malang • Medium Dark</sub><br />
      <sub><i>Dark Cocoa, Roasted Hazelnut</i></sub><br />
      <code>Rp 75.000 / 200g</code>
    </td>
    <td align="center" width="25%">
      <img src="frontend/public/products/yellow-caturra.jpg" alt="Yellow Caturra Roasted Beans" width="200" /><br />
      <strong>Yellow Caturra</strong><br />
      <sub>Argopuro • Light Medium</sub><br />
      <sub><i>Passionfruit, Dried Fig, Jasmine</i></sub><br />
      <code>Rp 200.000 / 200g</code>
    </td>
  </tr>
</table>

---

## 🚀 Fitur Unggulan

### 1. Storefront & Pengalaman Seduh
- **Adaptive Editorial Navbar & Hero Slider:** Navigasi transparan di atas hero *fullscreen* dengan transisi *crossfade + Ken-Burns zoom* otomatis setiap 4,5 detik.
- **Katalog RSC & Filter Cepat (`/catalog`):** Rendering server-side dengan filter berbasis `origin`, `process` (`Fullwash`, `Natural`, `Wine`, `Luwak`), `roast_level`, dan pencarian teks.
- **Detail Produk & Brewing Guide (`/catalog/[slug]`):** Menampilkan *tasting notes*, elevasi (*MASL*), varietas, rekomendasi rasio & suhu seduh, serta pilihan ukuran gilingan (`WHOLE_BEAN`, `COARSE`, `MEDIUM`, `FINE`).
- **Async Cart Drawer:** Keranjang geser (*slide-over*) yang menyimpan item per varian gilingan, lengkap dengan kalkulasi subtotal instan.
- **Bilingual (ID / EN) & Dark / Light Theme:** Switcher bahasa dan tema global dengan pencegahan *hydration flicker*.

### 2. Checkout ACID & Midtrans Payment Gateway
- **Checkout Split-View (`/checkout`):** Mendukung *guest checkout* maupun *authenticated user* (autofill profil otomatis) dengan pilihan kurir pengiriman (`JNE`, `SiCepat`, `Paxel`, `POS`).
- **Proteksi Stok & Harga Server-Side:** Backend mengunci baris produk menggunakan `FOR UPDATE` dalam transaksi MySQL sebelum membuat order (`DOA-ORD-...`) dan meminta Snap Token.
- **Webhook Idempoten + SHA-512 (`/api/payments/webhook`):** Memvalidasi `signature_key` resmi Midtrans (`SHA512(order_id + status_code + gross_amount + ServerKey)`), mencegah pemrosesan ganda, serta mengurangi stok secara atomik saat pembayaran berstatus `settlement` / `capture`.
- **Halaman Status Pesanan:** Callback khusus untuk `/order/success` dan `/order/pending`.

### 3. Roastery Admin Dashboard & Halaman Brand
- **Admin Dashboard (`/admin`):** Dilindungi middleware JWT & `requireAdmin`:
  - **Manajemen Produk:** Tambah, edit harga/stok/status, serta *auto-archive* aman jika produk sudah memiliki riwayat order.
  - **Manajemen Order & Resi:** Monitor ringkasan pendapatan, ubah status (`PENDING` → `PAID` → `PROCESSING` → `SHIPPED` → `COMPLETED`), dan input `tracking_number`.
  - **Inbox Pesan Kontak:** Kelola pesan pelanggan dari halaman `/contact` dengan status `NEW`, `READ`, dan `REPLIED`.
- **Halaman Editorial & Kontak:** `/about` (3 pilar *Direct Trade* roastery), `/blog` (*The DOA Journal*), serta `/contact` (tersimpan ke MySQL + integrasi lokasi Bondowoso & WhatsApp).

---

## 🏗️ Arsitektur Sistem

```mermaid
flowchart LR
    Client["Next.js 15 App Router<br/>(RSC + Zustand + Tailwind)"] -->|REST API + Bearer JWT| API["Express.js API Server<br/>(Node.js)"]
    API -->|ACID Pool + FOR UPDATE| DB[("MySQL 8.0<br/>6 InnoDB Tables")]
    API -->|Create Snap Transaction| Midtrans["Midtrans Snap API"]
    Midtrans -->|SHA-512 Signed Webhook| API
```

### Skema Database Relasional (`backend/sql/schema.sql`)
1. `users` — Data pelanggan & admin roastery (`role`: `customer` | `admin`)
2. `products` — Katalog *specialty coffee*, atribut origin, varietas, proses, roast level, stok, & status aktif
3. `orders` — Header transaksi penjualan dengan *snapshot* alamat & nomor resi pengiriman
4. `order_items` — Detail item pesanan termasuk harga satuan & `grind_size`
5. `payments` — Audit pembayaran Midtrans (`snap_token`, `gateway_transaction_id`, `raw_gateway_response`)
6. `contact_messages` — Arsip pesan masuk dari halaman `/contact`

---

## 📁 Struktur Monorepo

```text
Doa-Coffee-Website/
├── .gitignore
├── LICENSE
├── README.md
├── backend/
│   ├── config/             # MySQL Connection Pool & Midtrans Snap Client
│   ├── controllers/        # Auth, Products, Checkout (ACID + Snap), Webhook, Contact, Admin
│   ├── middleware/         # JWT Verification (verifyToken, optionalToken, requireAdmin)
│   ├── routes/             # RESTful API Endpoints (/api/...)
│   ├── sql/
│   │   ├── schema.sql      # DDL Skema Relasional MySQL (6 Tabel InnoDB)
│   │   └── seeds.sql       # Seed Akun Demo & 8 Produk Asli DOA Coffee
│   ├── .env.example        # Template Environment Backend
│   ├── server.js           # Entry Point Express App
│   └── package.json
├── frontend/
│   ├── public/products/    # 8 Foto Kemasan Asli Produk DOA Coffee
│   ├── src/
│   │   ├── app/            # catalog, catalog/[slug], checkout, order, login, register, admin, about, blog, contact
│   │   ├── components/     # Navbar, HeroSlider, CatalogHeader, ProductCard, ProductDetailActions, CartDrawer
│   │   ├── lib/            # API Base URL Helper
│   │   ├── store/          # Zustand Stores (cart, auth, language, theme)
│   │   └── types/          # TypeScript Interfaces
│   ├── .env.local.example  # Template Environment Frontend
│   └── package.json
└── legacy_markdown_data/   # Arsip File Markdown Awal Sebelum Migrasi ke MySQL
```

---

## 🛠️ Panduan Menjalankan

### Prasyarat
- **Node.js** v18+ & **npm**
- **MySQL 8.0+** (atau XAMPP / Laragon pada port `3306`)

### 1. Setup Database MySQL
Pastikan layanan MySQL aktif, lalu import skema dan data awal:

```bash
mysql -u root -P 3306 < backend/sql/schema.sql
mysql -u root -P 3306 < backend/sql/seeds.sql
```

**Akun Demo Bawaan (`seeds.sql`):**
| Role | Email | Password | Keterangan |
| :--- | :--- | :--- | :--- |
| **Admin Roastery** | `admin@doacoffee.com` | `admin123` | Akses penuh ke `/admin` |
| **Demo Customer** | `guest@doacoffee.com` | `password123` | Akun pelanggan & fallback *guest checkout* |

### 2. Setup Backend (Express.js)
```bash
cd backend
npm install
cp .env.example .env
# Sesuaikan DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, JWT_SECRET, dan Midtrans Keys di .env
npm run dev
```
> Backend berjalan di `http://localhost:5000` (health check: `GET http://localhost:5000/health`).

### 3. Setup Frontend (Next.js 15)
```bash
cd frontend
npm install
cp .env.local.example .env.local
# Sesuaikan NEXT_PUBLIC_API_URL dan NEXT_PUBLIC_MIDTRANS_CLIENT_KEY di .env.local
npm run dev
```
> Frontend berjalan di `http://localhost:3000/catalog`.

### Konfigurasi Midtrans (Dev Mock vs Sandbox/Production)
- **Mode Development Lokal (Default):** Jika `MIDTRANS_SERVER_KEY` masih berupa *placeholder*, backend tetap menjalankan validasi stok ACID dan menyimpan order ke MySQL sambil mengembalikan `DEV_MOCK_SNAP_...` agar alur checkout dapat diuji tanpa kredensial gateway.
- **Mode Sandbox / Production:**
  1. Ambil **Server Key** dan **Client Key** dari [Midtrans Sandbox Dashboard](https://dashboard.sandbox.midtrans.com/).
  2. Isi `MIDTRANS_SERVER_KEY` & `MIDTRANS_CLIENT_KEY` di `backend/.env`, serta `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY` di `frontend/.env.local`.
  3. Untuk menerima callback otomatis (`POST /api/payments/webhook`), ekspos backend dengan URL HTTPS publik (mis. `ngrok http 5000`) dan daftarkan `https://<domain-anda>/api/payments/webhook` di **Settings → Configuration → Payment Notification URL**.

---

## 📡 REST API Endpoints

<details>
<summary><strong>Lihat Daftar Lengkap 18 Endpoint API</strong></summary>

### Publik & Autentikasi
| Method | Endpoint | Akses | Deskripsi |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Publik | Registrasi user baru & terbitkan JWT |
| `POST` | `/api/auth/login` | Publik | Login pelanggan / admin & terbitkan JWT |
| `GET` | `/api/auth/me` | Bearer JWT | Profil akun yang sedang login |
| `GET` | `/api/products` | Publik | Daftar produk (filter `origin`, `process`, `roast_level`, `search`, pagination) |
| `GET` | `/api/products/:identifier` | Publik | Detail produk berdasarkan `id` atau `slug` |
| `POST` | `/api/contact` | Publik | Simpan pesan dari halaman `/contact` ke MySQL |

### Checkout, Order & Webhook
| Method | Endpoint | Akses | Deskripsi |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/orders/checkout` | Opsional JWT | Buat order transaksional ACID (`FOR UPDATE`) + Snap Token |
| `GET` | `/api/orders/my-orders` | Bearer JWT | Riwayat pesanan milik user login |
| `GET` | `/api/orders/:orderNumber` | Publik | Cek status pesanan & item berdasarkan nomor order |
| `POST` | `/api/payments/webhook` | Midtrans | Callback pembayaran dengan verifikasi SHA-512 & pengurangan stok atomik |

### Admin Roastery
| Method | Endpoint | Akses | Deskripsi |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/products` | Admin JWT | Daftar semua produk (aktif & arsip) |
| `POST` | `/api/admin/products` | Admin JWT | Tambah produk baru |
| `PUT` | `/api/admin/products/:id` | Admin JWT | Perbarui data, harga, stok, atau status produk |
| `DELETE` | `/api/admin/products/:id` | Admin JWT | Hapus produk (atau *auto-archive* jika punya riwayat order) |
| `GET` | `/api/admin/orders` | Admin JWT | Daftar seluruh pesanan + ringkasan pendapatan |
| `PATCH` | `/api/admin/orders/:id` | Admin JWT | Update status pesanan & nomor resi (`tracking_number`) |
| `GET` | `/api/admin/messages` | Admin JWT | Daftar pesan masuk dari halaman `/contact` |
| `PATCH` | `/api/admin/messages/:id` | Admin JWT | Ubah status pesan (`NEW`, `READ`, `REPLIED`) |

</details>

---

## 📄 License

Proyek ini dilisensikan di bawah **MIT License** — lihat berkas [LICENSE](LICENSE) untuk detail lengkap.

```text
Copyright (c) 2026 alialatasz (DOA Coffee Roasters)
```

---

<div align="center">
  <sub>Dibangun dengan dedikasi untuk ekosistem kopi spesialti Indonesia • <strong>DOA Coffee Roasters</strong></sub>
</div>
