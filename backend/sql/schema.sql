-- ==============================================================================
-- DATABASE SCHEMA: DOA COFFEE E-COMMERCE
-- RDBMS: MySQL 8.0+
-- Best Practices: ACID Compliant, Strict Foreign Keys, Decimal Precision for Currency
-- ==============================================================================

CREATE DATABASE IF NOT EXISTS `doa_coffee`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `doa_coffee`;

-- 1. TABEL USERS (Autentikasi dan Profil Pelanggan)
CREATE TABLE IF NOT EXISTS `users` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(191) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(30) NULL,
  `address` TEXT NULL,
  `city` VARCHAR(100) NULL,
  `postal_code` VARCHAR(10) NULL,
  `role` ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_users_email` (`email`),
  INDEX `idx_users_role` (`role`)
) ENGINE=InnoDB;

-- 2. TABEL PRODUCTS (Katalog Specialty Coffee & Inventaris)
CREATE TABLE IF NOT EXISTS `products` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(191) NOT NULL UNIQUE,
  `name` VARCHAR(200) NOT NULL,
  `description` TEXT NOT NULL,
  `price` DECIMAL(12, 2) NOT NULL,
  `stock` INT UNSIGNED NOT NULL DEFAULT 0,
  `weight_grams` INT UNSIGNED NOT NULL DEFAULT 200, -- Standar kemasan kopi 200g/250g
  
  -- Specialty Coffee Specific Attributes
  `origin` VARCHAR(100) NOT NULL,                  -- Misal: Argopuro, Mt. Ijen, Gayo, Toraja
  `variety` VARCHAR(100) NOT NULL,                 -- Misal: Yellow Caturra, Kartika, Typica
  `process` VARCHAR(100) NOT NULL,                 -- Misal: Natural Anaerobic, Wine, Full Washed, Honey
  `roast_level` ENUM('LIGHT', 'LIGHT_MEDIUM', 'MEDIUM', 'MEDIUM_DARK', 'DARK') NOT NULL DEFAULT 'LIGHT_MEDIUM',
  `altitude` VARCHAR(50) NULL,                     -- Misal: 1400 - 1600 MASL
  `tasting_notes` VARCHAR(255) NULL,               -- Misal: Strawberry, Dried Fig, Jasmine, Honey
  `image_url` VARCHAR(500) NULL,
  
  `is_active` BOOLEAN NOT NULL DEFAULT TRUE,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_products_origin` (`origin`),
  INDEX `idx_products_process` (`process`),
  INDEX `idx_products_roast_level` (`roast_level`),
  INDEX `idx_products_price` (`price`),
  INDEX `idx_products_active` (`is_active`)
) ENGINE=InnoDB;

-- 3. TABEL ORDERS (Header Transaksi Penjualan)
CREATE TABLE IF NOT EXISTS `orders` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `order_number` VARCHAR(64) NOT NULL UNIQUE,      -- Kode Referensi: DOA-ORD-20261030-XXXX
  `user_id` BIGINT UNSIGNED NOT NULL,
  `total_amount` DECIMAL(12, 2) NOT NULL,          -- Subtotal Produk + Ongkir
  `items_subtotal` DECIMAL(12, 2) NOT NULL,        -- Total murni item produk
  `shipping_fee` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
  
  -- Status Pesanan
  `status` ENUM('PENDING', 'PAID', 'PROCESSING', 'SHIPPED', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
  
  -- Detail Pengiriman Snapshot (Immutability bila user mengubah profil)
  `shipping_recipient_name` VARCHAR(150) NOT NULL,
  `shipping_phone` VARCHAR(30) NOT NULL,
  `shipping_address` TEXT NOT NULL,
  `shipping_city` VARCHAR(100) NOT NULL,
  `shipping_postal_code` VARCHAR(10) NOT NULL,
  `shipping_courier` VARCHAR(50) NOT NULL,          -- JNE, SiCepat, Paxel, POS
  `shipping_service` VARCHAR(50) NULL,              -- REG, OKE, YES, NextDay
  `tracking_number` VARCHAR(100) NULL,             -- Nomor Resi
  
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  CONSTRAINT `fk_orders_user_id`
    FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE,
    
  INDEX `idx_orders_status` (`status`),
  INDEX `idx_orders_user` (`user_id`),
  INDEX `idx_orders_created` (`created_at`)
) ENGINE=InnoDB;

-- 4. TABEL ORDER_ITEMS (Detail Item Produk yang Dibeli)
CREATE TABLE IF NOT EXISTS `order_items` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `order_id` BIGINT UNSIGNED NOT NULL,
  `product_id` BIGINT UNSIGNED NOT NULL,
  `product_name` VARCHAR(200) NOT NULL,            -- Snapshot nama saat transaksi
  `quantity` INT UNSIGNED NOT NULL DEFAULT 1,
  `unit_price` DECIMAL(12, 2) NOT NULL,            -- Harga per satuan saat checkout
  `subtotal` DECIMAL(12, 2) NOT NULL,              -- quantity * unit_price
  `grind_size` ENUM('WHOLE_BEAN', 'COARSE', 'MEDIUM', 'FINE') NOT NULL DEFAULT 'WHOLE_BEAN',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  
  CONSTRAINT `fk_order_items_order_id`
    FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
    
  CONSTRAINT `fk_order_items_product_id`
    FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE,
    
  INDEX `idx_order_items_order` (`order_id`),
  INDEX `idx_order_items_product` (`product_id`)
) ENGINE=InnoDB;

-- 5. TABEL PAYMENTS (Audit Pembayaran & Referensi Payment Gateway)
CREATE TABLE IF NOT EXISTS `payments` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `order_id` BIGINT UNSIGNED NOT NULL,
  `snap_token` VARCHAR(255) NULL,
  `redirect_url` VARCHAR(500) NULL,
  `gateway_transaction_id` VARCHAR(191) NULL,     -- Midtrans Transaction ID
  `payment_type` VARCHAR(50) NULL,                 -- qris, bank_transfer, gopay, cstore, dll.
  `gross_amount` DECIMAL(12, 2) NOT NULL,
  
  -- Status Pembayaran
  `status` ENUM('PENDING', 'SUCCESS', 'FAILED', 'EXPIRED', 'REFUND') NOT NULL DEFAULT 'PENDING',
  
  `fraud_status` VARCHAR(50) NULL,                 -- accept, challenge, deny
  `settlement_time` TIMESTAMP NULL,
  `raw_gateway_response` JSON NULL,                -- Log payload lengkap dari webhook callback
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  CONSTRAINT `fk_payments_order_id`
    FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE,
    
  UNIQUE INDEX `uniq_payments_order` (`order_id`),
  INDEX `idx_payments_gateway_tx` (`gateway_transaction_id`),
  INDEX `idx_payments_status` (`status`)
) ENGINE=InnoDB;

-- 6. TABEL CONTACT_MESSAGES (Pesan Masuk dari Halaman Contact)
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `message` TEXT NOT NULL,
  `status` ENUM('NEW', 'READ', 'REPLIED') NOT NULL DEFAULT 'NEW',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_contact_status` (`status`),
  INDEX `idx_contact_created` (`created_at`)
) ENGINE=InnoDB;
