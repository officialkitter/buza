const { db, run, get, all } = require('../db');

// Create Promotion
const createPromotion = async (req, res) => {
  try {
    const { title, description, discount_type, discount_value, min_order_amount, promo_code, start_date, end_date, apply_to_all, image_url, max_uses } = req.body;

    if (!title || !discount_value) {
      return res.status(400).json({
        success: false,
        message: 'Title and discount value are required'
      });
    }

    const result = await run(
      `INSERT INTO promotions (title, description, discount_type, discount_value, min_order_amount, promo_code, start_date, end_date, apply_to_all, image_url, max_uses)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description || '', discount_type || 'percentage', discount_value, min_order_amount || 0, promo_code || null, start_date || null, end_date || null, apply_to_all ? 1 : 0, image_url || null, max_uses || -1]
    );

    res.status(201).json({
      success: true,
      message: 'Promotion created successfully',
      data: {
        id: result.lastID,
        title,
        discount_value,
        promo_code
      }
    });
  } catch (error) {
    console.error('Error creating promotion:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Promotions
const getAllPromotions = async (req, res) => {
  try {
    const promotions = await all('SELECT * FROM promotions ORDER BY created_at DESC');

    res.status(200).json({
      success: true,
      data: promotions || []
    });
  } catch (error) {
    console.error('Error fetching promotions:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Single Promotion
const getPromotion = async (req, res) => {
  try {
    const { id } = req.params;

    const promotion = await get('SELECT * FROM promotions WHERE id = ?', [id]);

    if (!promotion) {
      return res.status(404).json({
        success: false,
        message: 'Promotion not found'
      });
    }

    res.status(200).json({
      success: true,
      data: promotion
    });
  } catch (error) {
    console.error('Error fetching promotion:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Promotion
const updatePromotion = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, discount_type, discount_value, min_order_amount, promo_code, start_date, end_date, apply_to_all, image_url, is_active } = req.body;

    const promotion = await get('SELECT * FROM promotions WHERE id = ?', [id]);
    if (!promotion) {
      return res.status(404).json({
        success: false,
        message: 'Promotion not found'
      });
    }

    await run(
      `UPDATE promotions SET 
        title = ?, description = ?, discount_type = ?, discount_value = ?, 
        min_order_amount = ?, promo_code = ?, start_date = ?, end_date = ?, 
        apply_to_all = ?, image_url = ?, is_active = ?,
        updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [title || promotion.title, description || promotion.description, discount_type || promotion.discount_type, discount_value || promotion.discount_value, min_order_amount || promotion.min_order_amount, promo_code || promotion.promo_code, start_date || promotion.start_date, end_date || promotion.end_date, apply_to_all !== undefined ? (apply_to_all ? 1 : 0) : promotion.apply_to_all, image_url || promotion.image_url, is_active !== undefined ? (is_active ? 1 : 0) : promotion.is_active, id]
    );

    res.status(200).json({
      success: true,
      message: 'Promotion updated successfully'
    });
  } catch (error) {
    console.error('Error updating promotion:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Promotion
const deletePromotion = async (req, res) => {
  try {
    const { id } = req.params;

    const promotion = await get('SELECT * FROM promotions WHERE id = ?', [id]);
    if (!promotion) {
      return res.status(404).json({
        success: false,
        message: 'Promotion not found'
      });
    }

    await run('DELETE FROM promotions WHERE id = ?', [id]);
    await run('DELETE FROM user_promotions WHERE promotion_id = ?', [id]);

    res.status(200).json({
      success: true,
      message: 'Promotion deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting promotion:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Assign Promotion to User
const assignPromotionToUser = async (req, res) => {
  try {
    const { user_id, promotion_id } = req.body;

    const user = await get('SELECT * FROM users WHERE id = ?', [user_id]);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const promotion = await get('SELECT * FROM promotions WHERE id = ?', [promotion_id]);
    if (!promotion) {
      return res.status(404).json({
        success: false,
        message: 'Promotion not found'
      });
    }

    // Check if already assigned
    const existing = await get('SELECT * FROM user_promotions WHERE user_id = ? AND promotion_id = ?', [user_id, promotion_id]);
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'Promotion already assigned to this user'
      });
    }

    const result = await run(
      'INSERT INTO user_promotions (user_id, promotion_id) VALUES (?, ?)',
      [user_id, promotion_id]
    );

    res.status(201).json({
      success: true,
      message: 'Promotion assigned to user successfully',
      data: { id: result.lastID }
    });
  } catch (error) {
    console.error('Error assigning promotion:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Verify Promo Code
const verifyPromoCode = async (req, res) => {
  try {
    const { promo_code, order_amount, user_id } = req.body;

    if (!promo_code || !order_amount) {
      return res.status(400).json({
        success: false,
        message: 'Promo code and order amount are required'
      });
    }

    const promotion = await get(
      `SELECT * FROM promotions WHERE promo_code = ? AND is_active = 1 
       AND (start_date IS NULL OR start_date <= CURRENT_TIMESTAMP)
       AND (end_date IS NULL OR end_date >= CURRENT_TIMESTAMP)`,
      [promo_code]
    );

    if (!promotion) {
      return res.status(404).json({
        success: false,
        message: 'Invalid or expired promo code'
      });
    }

    // Check if user can use this promotion
    if (!promotion.apply_to_all && user_id) {
      const userPromo = await get(
        'SELECT * FROM user_promotions WHERE user_id = ? AND promotion_id = ?',
        [user_id, promotion.id]
      );

      if (!userPromo) {
        return res.status(403).json({
          success: false,
          message: 'You are not eligible for this promotion'
        });
      }
    }

    // Check minimum order amount
    if (order_amount < promotion.min_order_amount) {
      return res.status(400).json({
        success: false,
        message: `Minimum order amount is TZS ${promotion.min_order_amount}`
      });
    }

    // Check max uses
    if (promotion.max_uses > 0 && promotion.current_uses >= promotion.max_uses) {
      return res.status(400).json({
        success: false,
        message: 'This promotion code has reached its usage limit'
      });
    }

    // Calculate discount
    let discount = 0;
    if (promotion.discount_type === 'percentage') {
      discount = (order_amount * promotion.discount_value) / 100;
    } else {
      discount = promotion.discount_value;
    }

    res.status(200).json({
      success: true,
      message: 'Promo code is valid',
      data: {
        promotion_id: promotion.id,
        discount,
        discount_type: promotion.discount_type,
        discount_value: promotion.discount_value,
        final_amount: Math.max(0, order_amount - discount)
      }
    });
  } catch (error) {
    console.error('Error verifying promo code:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createPromotion,
  getAllPromotions,
  getPromotion,
  updatePromotion,
  deletePromotion,
  assignPromotionToUser,
  verifyPromoCode
};
