-- =============================================
-- Suvro & Showrov Store — Database Setup
-- Supabase SQL Editor এ এটা paste করে Run করুন
-- =============================================

-- পণ্যের টেবিল
CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  emoji TEXT DEFAULT '📦',
  price INTEGER NOT NULL,
  unit TEXT DEFAULT 'প্রতি পিস',
  category TEXT DEFAULT 'other',
  badge TEXT DEFAULT '',
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- অর্ডারের টেবিল
CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  products TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- শুরুতে কিছু পণ্য যোগ করুন (Sample Data)
-- =============================================
INSERT INTO products (name, emoji, price, unit, category, badge) VALUES
('মিনিকেট চাল', '🍚', 68, 'প্রতি কেজি', 'rice', 'hot'),
('মুসুর ডাল', '🫘', 110, 'প্রতি কেজি', 'rice', 'new'),
('সয়াবিন তেল', '🫙', 180, 'প্রতি লিটার', 'oil', 'hot'),
('দেশি ডিম', '🥚', 140, 'প্রতি ডজন', 'dairy', 'hot'),
('পেঁয়াজ', '🧅', 55, 'প্রতি কেজি', 'veg', ''),
('আলু', '🥔', 40, 'প্রতি কেজি', 'veg', ''),
('গরুর দুধ', '🥛', 80, 'প্রতি লিটার', 'dairy', ''),
('লাক্স সাবান', '🧼', 45, 'প্রতি পিস', 'home', '');
