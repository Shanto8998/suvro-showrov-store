const express = require('express');
const router = express.Router();
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// ===== সব অর্ডার দেখান (Admin) =====
// GET /api/orders
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, orders: data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===== নতুন অর্ডার দিন (Customer) =====
// POST /api/orders
router.post('/', async (req, res) => {
  try {
    const { customer_name, phone, address, products } = req.body;

    if (!customer_name || !phone || !address) {
      return res.status(400).json({ success: false, message: 'নাম, ফোন ও ঠিকানা দিন' });
    }

    const { data, error } = await supabase
      .from('orders')
      .insert([{
        customer_name,
        phone,
        address,
        products,
        status: 'pending'
      }])
      .select();

    if (error) throw error;
    res.json({ success: true, message: '✅ অর্ডার সফলভাবে দেওয়া হয়েছে!', order: data[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===== অর্ডার স্ট্যাটাস আপডেট (Admin) =====
// PUT /api/orders/:id
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'ভুল স্ট্যাটাস' });
    }

    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', req.params.id)
      .select();

    if (error) throw error;
    res.json({ success: true, message: 'অর্ডার আপডেট হয়েছে!', order: data[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===== অর্ডার মুছুন (Admin) =====
// DELETE /api/orders/:id
router.delete('/:id', async (req, res) => {
  try {
    const { error } = await supabase
      .from('orders')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ success: true, message: 'অর্ডার মুছে ফেলা হয়েছে!' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
