const { db, run, get, all } = require('../db');

// Get Hero Content
const getHeroContent = async (req, res) => {
  try {
    const hero = await get('SELECT * FROM hero_content WHERE is_active = 1 LIMIT 1');
    
    if (!hero) {
      return res.status(200).json({
        success: true,
        data: {
          title: '🍚 BUZA - Campus Meals Delivered Fast',
          subtitle: 'Feeding UDOM Students & Staff Since 2024 | Traditional Food • Affordable Prices • Same-Day Delivery',
          image_url: null,
          cta_text: 'Order Now',
          cta_link: '#menu'
        }
      });
    }

    res.status(200).json({
      success: true,
      data: hero
    });
  } catch (error) {
    console.error('Error fetching hero content:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create or Update Hero Content
const updateHeroContent = async (req, res) => {
  try {
    const { title, subtitle, image_url, cta_text, cta_link, background_color } = req.body;

    // Check if hero content exists
    const existing = await get('SELECT * FROM hero_content WHERE is_active = 1');

    if (existing) {
      await run(
        `UPDATE hero_content SET 
          title = ?, subtitle = ?, image_url = ?, cta_text = ?, 
          cta_link = ?, background_color = ?, updated_at = CURRENT_TIMESTAMP 
          WHERE id = ?`,
        [title, subtitle, image_url || null, cta_text, cta_link, background_color || '#1e7e34', existing.id]
      );
    } else {
      await run(
        `INSERT INTO hero_content (title, subtitle, image_url, cta_text, cta_link, background_color) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [title, subtitle, image_url || null, cta_text, cta_link, background_color || '#1e7e34']
      );
    }

    res.status(200).json({
      success: true,
      message: 'Hero content updated successfully',
      data: { title, subtitle, image_url, cta_text, cta_link, background_color }
    });
  } catch (error) {
    console.error('Error updating hero content:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Page Section
const getPageSection = async (req, res) => {
  try {
    const { pageName, sectionKey } = req.params;
    
    const section = await get(
      'SELECT * FROM page_sections WHERE page_name = ? AND section_key = ? AND is_active = 1',
      [pageName, sectionKey]
    );

    res.status(200).json({
      success: true,
      data: section || null
    });
  } catch (error) {
    console.error('Error fetching page section:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Sections for a Page
const getPageSections = async (req, res) => {
  try {
    const { pageName } = req.params;
    
    const sections = await all(
      'SELECT * FROM page_sections WHERE page_name = ? AND is_active = 1 ORDER BY display_order',
      [pageName]
    );

    res.status(200).json({
      success: true,
      data: sections || []
    });
  } catch (error) {
    console.error('Error fetching page sections:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create or Update Page Section
const updatePageSection = async (req, res) => {
  try {
    const { pageName, sectionKey } = req.params;
    const { title, subtitle, content, image_url, display_order, metadata } = req.body;

    // Check if section exists
    const existing = await get(
      'SELECT * FROM page_sections WHERE page_name = ? AND section_key = ?',
      [pageName, sectionKey]
    );

    if (existing) {
      await run(
        `UPDATE page_sections SET 
          title = ?, subtitle = ?, content = ?, image_url = ?, 
          display_order = ?, metadata = ?, updated_at = CURRENT_TIMESTAMP 
          WHERE id = ?`,
        [title, subtitle, content, image_url || null, display_order || 0, metadata || null, existing.id]
      );
    } else {
      await run(
        `INSERT INTO page_sections (page_name, section_key, title, subtitle, content, image_url, display_order, metadata) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [pageName, sectionKey, title, subtitle, content, image_url || null, display_order || 0, metadata || null]
      );
    }

    res.status(200).json({
      success: true,
      message: 'Page section updated successfully',
      data: { pageName, sectionKey, title, subtitle, content, image_url }
    });
  } catch (error) {
    console.error('Error updating page section:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Upload Media (Image/Video)
const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const { alt_text, description, tags, is_featured } = req.body;
    const file = req.file;

    // Determine media type
    const fileType = file.mimetype.startsWith('image') ? 'image' : 'video';
    const filePath = `/uploads/${file.filename}`;

    // Insert into database
    const result = await run(
      `INSERT INTO media (file_name, file_type, file_path, file_size, alt_text, description, tags, is_featured) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        file.originalname,
        fileType,
        filePath,
        file.size,
        alt_text || file.originalname,
        description || '',
        tags || '',
        is_featured ? 1 : 0
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Media uploaded successfully',
      data: {
        id: result.lastID,
        file_name: file.originalname,
        file_type: fileType,
        file_path: filePath,
        file_size: file.size,
        alt_text: alt_text || file.originalname
      }
    });
  } catch (error) {
    console.error('Error uploading media:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Media
const getAllMedia = async (req, res) => {
  try {
    const { type, limit, offset } = req.query;
    
    let query = 'SELECT * FROM media';
    let params = [];

    if (type) {
      query += ' WHERE file_type = ?';
      params.push(type);
    }

    query += ' ORDER BY created_at DESC';

    if (limit) {
      query += ' LIMIT ?';
      params.push(parseInt(limit));
      
      if (offset) {
        query += ' OFFSET ?';
        params.push(parseInt(offset));
      }
    }

    const media = await all(query, params);

    res.status(200).json({
      success: true,
      data: media || []
    });
  } catch (error) {
    console.error('Error fetching media:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Media
const deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;

    const media = await get('SELECT * FROM media WHERE id = ?', [id]);

    if (!media) {
      return res.status(404).json({ success: false, message: 'Media not found' });
    }

    await run('DELETE FROM media WHERE id = ?', [id]);

    res.status(200).json({
      success: true,
      message: 'Media deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting media:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Website Settings
const getWebsiteSettings = async (req, res) => {
  try {
    const settings = await all('SELECT * FROM website_settings');

    const settingsObject = {};
    settings.forEach(setting => {
      settingsObject[setting.setting_key] = setting.setting_value;
    });

    res.status(200).json({
      success: true,
      data: settingsObject
    });
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Website Setting
const updateWebsiteSetting = async (req, res) => {
  try {
    const { key, value, description } = req.body;

    if (!key || !value) {
      return res.status(400).json({ success: false, message: 'Key and value are required' });
    }

    const existing = await get('SELECT * FROM website_settings WHERE setting_key = ?', [key]);

    if (existing) {
      await run(
        'UPDATE website_settings SET setting_value = ?, description = ?, updated_at = CURRENT_TIMESTAMP WHERE setting_key = ?',
        [value, description || existing.description, key]
      );
    } else {
      await run(
        'INSERT INTO website_settings (setting_key, setting_value, description) VALUES (?, ?, ?)',
        [key, value, description || '']
      );
    }

    res.status(200).json({
      success: true,
      message: 'Setting updated successfully',
      data: { key, value }
    });
  } catch (error) {
    console.error('Error updating setting:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getHeroContent,
  updateHeroContent,
  getPageSection,
  getPageSections,
  updatePageSection,
  uploadMedia,
  getAllMedia,
  deleteMedia,
  getWebsiteSettings,
  updateWebsiteSetting
};
