-- ==============================================================================
-- UPDATE SEED DATA: 8 PRODUK ASLI DOA COFFEE
-- ==============================================================================

USE `doa_coffee`;

-- ==============================================================================
-- 1. SEED DEFAULT USERS (Guest Customer id=1 untuk Guest Checkout & Admin id=2)
-- ==============================================================================
-- Akun Demo:
--   Guest Customer : guest@doacoffee.com  / password123 (role: customer)
--   Admin Roastery : admin@doacoffee.com  / admin123    (role: admin)
INSERT INTO `users`
(`id`, `name`, `email`, `password_hash`, `phone`, `address`, `city`, `postal_code`, `role`)
VALUES
(
  1,
  'Guest Customer',
  'guest@doacoffee.com',
  '$2a$12$5qXNnlP8rh83/fC5ZQkmI.RPk0ffDyehEPQtpRxR1oASf.oy2iswG',
  '+6281234567890',
  'Jl. Brigpol Sudarlan, Nangkaan, Kec. Bondowoso',
  'Bondowoso',
  '68215',
  'customer'
),
(
  2,
  'DOA Coffee Admin',
  'admin@doacoffee.com',
  '$2a$12$6JyrJ23vnW1fPiSkqR3GLeqG4kmTyT/YQZpnKDk5v83o8GwFEqyny',
  '+6281234567890',
  'Jl. Brigpol Sudarlan, Nangkaan, Kec. Bondowoso, Kabupaten Bondowoso, Jawa Timur',
  'Bondowoso',
  '68215',
  'admin'
)
ON DUPLICATE KEY UPDATE
  `name` = VALUES(`name`),
  `password_hash` = VALUES(`password_hash`),
  `role` = VALUES(`role`);

-- ==============================================================================
-- 2. SEED 8 PRODUK ASLI DOA COFFEE
-- ==============================================================================
-- Kosongkan data order & produk lama untuk re-seed produk asli
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE `order_items`;
TRUNCATE TABLE `payments`;
TRUNCATE TABLE `orders`;
TRUNCATE TABLE `products`;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO `products` 
(`id`, `slug`, `name`, `description`, `price`, `stock`, `weight_grams`, `origin`, `variety`, `process`, `roast_level`, `altitude`, `tasting_notes`, `image_url`, `is_active`) 
VALUES
(
  1,
  'arabica-fullwash-roasted-beans',
  'Arabica Fullwash Roasted Beans',
  'Kopi Arabika dengan proses Fullwash klasik yang menghasilkan cita rasa bersih (clean cup), keasaman cerah buah apel segar dan citrus, berpadu manis karamel yang lembut.',
  100000.00,
  50,
  200,
  'East Java Highlands',
  'Typica & Kartika',
  'Fullwash Process',
  'MEDIUM',
  '1400 - 1600 MASL',
  'Citrus, Green Apple, Caramel, Black Tea',
  '/products/arabica-fullwash.jpg',
  TRUE
),
(
  2,
  'arabica-luwak-roasted-beans',
  'Arabica Luwak Roasted Beans',
  'Kopi Arabika Luwak liar pilihan dari perkebunan dataran tinggi. Karakter rasa sangat lembut, velvety body, aroma rempah eksotis dengan aftertaste dark chocolate mewah tanpa rasa pahit berlebih.',
  300000.00,
  25,
  200,
  'Highland Reserve',
  'Wild Arabica Luwak',
  'Natural Luwak Process',
  'MEDIUM',
  '1500 - 1700 MASL',
  'Pecan Nut, Dark Chocolate, Cinnamon, Velvety Honey',
  '/products/arabica-luwak.jpg',
  TRUE
),
(
  3,
  'arabica-natural-roasted-beans',
  'Arabica Natural Roasted Beans',
  'Diproses secara Natural dengan penjemuran ceri utuh di solar dome. Menghasilkan sweetness buah tropis yang pekat, keasaman manis mangga matang, dan aroma kismis yang legit.',
  150000.00,
  40,
  200,
  'Argopuro, East Java',
  'Yellow Caturra & Kartika',
  'Natural Process',
  'LIGHT_MEDIUM',
  '1400 - 1600 MASL',
  'Ripe Mango, Strawberry Jam, Dried Raisin, Cane Sugar',
  '/products/arabica-natural.jpg',
  TRUE
),
(
  4,
  'arabica-wine-roasted-beans',
  'Arabica Wine Roasted Beans',
  'Fermentasi ceri kopi tertutup selama 30 hari yang menghasilkan asam asetat dan ester alami menyerupai karakter red wine, concord grape, dan dark plum yang pekat serta bold.',
  200000.00,
  35,
  200,
  'Mt. Ijen, Banyuwangi',
  'Kartika & USDA 762',
  'Wine Process',
  'LIGHT_MEDIUM',
  '1500 - 1700 MASL',
  'Red Wine, Concord Grape, Dark Plum, Cocoa Nibs',
  '/products/arabica-wine.jpg',
  TRUE
),
(
  5,
  'excelsa-roasted-beans',
  'Excelsa Roasted Beans',
  'Biji kopi spesies Excelsa yang langka dan unik. Memiliki spektrum rasa sangat kompleks: perpaduan nangka matang, aroma buah beri gelap, dan keasaman segar asam jawa yang memikat.',
  150000.00,
  30,
  200,
  'Wonoboyo, East Java',
  'Liberica var. Dewevrei',
  'Natural Anaerobic',
  'MEDIUM',
  '1100 - 1300 MASL',
  'Jackfruit, Tart Cherry, Tamarind, Molasses',
  '/products/excelsa.jpg',
  TRUE
),
(
  6,
  'orange-bourbon-roasted-beans',
  'Orange Bourbon Roasted Beans',
  'Varietas langka Orange Bourbon dengan warna ceri oranye keemasan saat matang. Karakter rasa sitrus jeruk keprok segar berpadu dengan manis madu akasia dan silky body.',
  200000.00,
  30,
  200,
  'Ijen Plateau',
  'Orange Bourbon',
  'Yellow Honey Process',
  'LIGHT',
  '1600 - 1800 MASL',
  'Mandarin Orange, Acacia Honey, Apricot, Earl Grey',
  '/products/orange-bourbon.jpg',
  TRUE
),
(
  7,
  'robusta-classic-roasted-beans',
  'Robusta Classic Roasted Beans',
  'Robusta klasik legendaris dari Dampit dengan intensitas body tebal, crema melimpah, dan aroma dark chocolate yang kuat. Pilihan ideal untuk kopi susu kekinian maupun tubruk pekat.',
  75000.00,
  80,
  200,
  'Dampit, Malang',
  'Java Robusta Clone',
  'Dry Natural Process',
  'MEDIUM_DARK',
  '800 - 1000 MASL',
  'Dark Cocoa, Roasted Hazelnut, Brown Sugar, Toasted Oak',
  '/products/robusta-classic.jpg',
  TRUE
),
(
  8,
  'yellow-caturra-roasted-beans',
  'Yellow Caturra Roasted Beans',
  'Biji kopi kultivar Yellow Caturra terpilih dari lereng Argopuro. Memiliki keasaman buah markisa tropis yang manis dan aftertaste floral melati yang bersih dan panjang.',
  200000.00,
  45,
  200,
  'Argopuro, East Java',
  'Yellow Caturra',
  'Natural Anaerobic',
  'LIGHT_MEDIUM',
  '1400 - 1600 MASL',
  'Passionfruit, Dried Fig, Jasmine Blossom, Honeycomb',
  '/products/yellow-caturra.jpg',
  TRUE
);
