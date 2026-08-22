const MenuItem = require('../models/MenuItem');

// @desc    Get all menu items with filtering & search
// @route   GET /api/menu
// @access  Public
exports.getMenuItems = async (req, res) => {
  try {
    const { category, isVeg, isPopular, search, sortBy } = req.query;
    let query = { isAvailable: true };

    if (category && category !== 'All') {
      query.category = category;
    }

    if (isVeg !== undefined && isVeg !== '') {
      query.isVeg = isVeg === 'true';
    }

    if (isPopular !== undefined && isPopular !== '') {
      query.isPopular = isPopular === 'true';
    }

    if (search && search.trim() !== '') {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [
        { name: searchRegex },
        { description: searchRegex },
        { category: searchRegex },
      ];
    }

    let sortOptions = { createdAt: -1 };
    if (sortBy === 'price_asc') sortOptions = { price: 1 };
    if (sortBy === 'price_desc') sortOptions = { price: -1 };
    if (sortBy === 'rating_desc') sortOptions = { rating: -1 };

    const items = await MenuItem.find(query).sort(sortOptions);

    return res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    console.error('Error in getMenuItems:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve menu items at this time',
      error: error.message,
    });
  }
};

// @desc    Get single menu item by ID
// @route   GET /api/menu/:id
// @access  Public
exports.getMenuItemById = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    console.error('Error in getMenuItemById:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching menu item',
      error: error.message,
    });
  }
};
