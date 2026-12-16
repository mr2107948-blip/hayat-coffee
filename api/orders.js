
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { customer_name, phone, address, notes, items, total } =
      req.body || {};

    if (
      !customer_name ||
      !phone ||
      !address ||
      !Array.isArray(items) ||
      items.length === 0 ||
      !Number.isFinite(Number(total)) ||
      Number(total) <= 0
    ) {
      return res.status(400).json({ error: 'بيانات الطلب غير مكتملة' });
    }

    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;

    if (!url || !key) {
      return res.status(500).json({ error: 'إعدادات قاعدة البيانات ناقصة' });
    }

    const response = await fetch(`${url}/rest/v1/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': key,
        'Authorization': `Bearer ${key}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        customer_name,
        phone,
        address,
        notes: notes || '',
        items,
        total: Number(total)
      })
    });

    if (!response.ok) {
      return res.status(500).json({ error: 'تعذر حفظ الطلب' });
    }

    return res.status(201).json({ success: true });
  } catch (error) {
    return res.status(500).json({ error: 'حدث خطأ أثناء حفظ الطلب' });
  }
};
