const express = require('express');
const router = express.Router();
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// ===== সব পণ্য দেখান =====
// GET /api/products
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('status', 'active')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, products: data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===== একটা পণ্য দেখান =====
// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;
    res.json({ success: true, product: data });
  } catch (err) {
    res.status(404).json({ success: false, message: 'পণ্য পাওয়া যায়নি' });
  }
});

// ===== নতুন পণ্য যোগ করুন (Admin) =====
// POST /api/products
router.post('/', async (req, res) => {
  try {
    const { name, emoji, price, unit, category, badge, status } = req.body;

    if (!name || !price) {
      return res.status(400).json({ success: false, message: 'নাম ও দাম দিন' });
    }

    const { data, error } = await supabase
      .from('products')
      .insert([{ name, emoji, price, unit, category, badge, status: status || 'active' }])
      .select();

    if (error) throw error;
    res.json({ success: true, message: 'পণ্য যোগ হয়েছে!', product: data[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===== পণ্য আপডেট করুন (Admin) =====
// PUT /api/products/:id
router.put('/:id', async (req, res) => {
  try {
    const { name, emoji, price, unit, category, badge, status } = req.body;

    const { data, error } = await supabase
      .from('products')
      .update({ name, emoji, price, unit, category, badge, status })
      .eq('id', req.params.id)
      .select();

    if (error) throw error;
    res.json({ success: true, message: 'পণ্য আপডেট হয়েছে!', product: data[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===== পণ্য মুছুন (Admin) =====
// DELETE /api/products/:id
router.delete('/:id', async (req, res) => {
  try {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ success: true, message: 'পণ্য মুছে ফেলা হয়েছে!' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
