import React, { useState, useEffect } from 'react';
import { Search, Filter, Sparkles, RefreshCw, Utensils } from 'lucide-react';
import { getMenu } from '../services/api';
import MenuCard from './MenuCard';
import DishDetailModal from './DishDetailModal';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  'All',
  'Starters',
  'Indian Gourmet',
  'Main Course',
  'Pasta',
  'Pizza',
  'Soups',
  'Salads',
  'Desserts',
  'Beverages',
];

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters state
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState('all'); // 'all', 'veg', 'non-veg'
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price_asc', 'price_desc', 'rating_desc'

  // Selected dish for Detail Modal
  const [selectedDish, setSelectedDish] = useState(null);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = {};
      if (activeCategory !== 'All') params.category = activeCategory;
      if (searchQuery.trim()) params.search = searchQuery.trim();
      if (dietaryFilter === 'veg') params.isVeg = 'true';
      if (dietaryFilter === 'non-veg') params.isVeg = 'false';
      if (sortBy === 'price_asc') params.sortBy = 'price_asc';
      if (sortBy === 'price_desc') params.sortBy = 'price_desc';
      if (sortBy === 'rating_desc') params.sortBy = 'rating_desc';

      const res = await getMenu(params);
      if (res.success) {
        setMenuItems(res.data || []);
      } else {
        setError(res.message || 'Unable to load menu.');
      }
    } catch (err) {
      console.error('Error fetching menu items:', err);
      setError('Unable to load the menu at this moment. Please check server connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenuItems();
  }, [activeCategory, dietaryFilter, sortBy]);

  // Debounced search handling
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMenuItems();
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <section id="menu" className="py-24 bg-luna-surface/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luna-card border border-luna-gold/20 text-luna-gold text-xs uppercase tracking-luxury mb-3">
            <Utensils className="w-3.5 h-3.5 text-luna-gold" />
            <span>Epicurean Selection</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luna-cream uppercase">
            A La Carte Menu
          </h2>
          <p className="mt-4 text-sm sm:text-base text-luna-creamMuted font-light tracking-wide">
            Indulge in seasonal ingredients transformed with classical Mediterranean & Royal Indian culinary finesse.
          </p>
          <div className="w-16 h-0.5 bg-luna-gold/60 mx-auto mt-6"></div>
        </div>

        {/* Search, Diet Filter & Sorting Controls */}
        <div className="bg-luna-card/80 border border-luna-border p-4 sm:p-6 rounded-sm mb-8 backdrop-blur-md shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-luna-mutedText absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="menu-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, ingredients, curries..."
              className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold pl-10 pr-4 py-2.5 rounded-sm text-xs sm:text-sm text-luna-cream placeholder-zinc-500 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-200"
              >
                ✕
              </button>
            )}
          </div>

          {/* Dietary Filter (All, Veg, Non-Veg) */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-center">
            <button
              onClick={() => setDietaryFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all ${
                dietaryFilter === 'all'
                  ? 'bg-luna-gold text-luna-bg'
                  : 'bg-luna-surface text-luna-creamMuted hover:text-luna-cream border border-luna-border'
              }`}
            >
              All Diet
            </button>
            <button
              onClick={() => setDietaryFilter('veg')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all ${
                dietaryFilter === 'veg'
                  ? 'bg-emerald-700 text-white shadow-md'
                  : 'bg-luna-surface text-emerald-400 hover:text-emerald-300 border border-luna-border'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Vegetarian
            </button>
            <button
              onClick={() => setDietaryFilter('non-veg')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all ${
                dietaryFilter === 'non-veg'
                  ? 'bg-rose-800 text-white shadow-md'
                  : 'bg-luna-surface text-rose-400 hover:text-rose-300 border border-luna-border'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-400"></span>
              Non-Veg
            </button>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <span className="text-xs text-luna-mutedText uppercase tracking-wider hidden sm:inline">Sort:</span>
            <select
              id="menu-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-luna-surface border border-luna-border text-luna-cream text-xs px-3 py-2 rounded-sm focus:outline-none focus:border-luna-gold cursor-pointer"
            >
              <option value="featured">Featured / Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating_desc">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills (Horizontal scroll on mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-thin no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-5 py-2 text-xs uppercase tracking-luxury font-medium rounded-full transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-luna-gold text-luna-bg font-semibold shadow-md'
                  : 'bg-luna-card/70 text-luna-creamMuted hover:text-luna-cream border border-luna-border hover:border-luna-gold/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Items Grid / Loading / Error / Empty States */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="bg-luna-card rounded-sm border border-luna-border overflow-hidden h-[380px] flex flex-col"
              >
                <div className="h-48 skeleton-shimmer w-full"></div>
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="h-4 skeleton-shimmer rounded w-3/4"></div>
                  <div className="h-3 skeleton-shimmer rounded w-full"></div>
                  <div className="h-3 skeleton-shimmer rounded w-2/3"></div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-5 skeleton-shimmer rounded w-16"></div>
                    <div className="h-4 skeleton-shimmer rounded w-10"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16 px-4 bg-luna-card border border-rose-900/30 rounded-sm">
            <p className="text-rose-300 text-sm mb-4">{error}</p>
            <button
              onClick={fetchMenuItems}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-luna-surface text-luna-gold border border-luna-gold text-xs uppercase tracking-wider hover:bg-luna-gold hover:text-luna-bg transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Try Again
            </button>
          </div>
        ) : menuItems.length === 0 ? (
          <div className="text-center py-16 px-4 bg-luna-card/50 border border-luna-border rounded-sm">
            <Utensils className="w-10 h-10 text-luna-mutedText mx-auto mb-3 opacity-50" />
            <h3 className="font-serif text-lg text-luna-cream">No dishes found</h3>
            <p className="text-xs text-luna-mutedText mt-1 max-w-sm mx-auto">
              No menu items matched your selected filters or search query. Try clearing your search.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
                setDietaryFilter('all');
                setSortBy('featured');
              }}
              className="mt-4 px-4 py-2 text-xs uppercase tracking-widest text-luna-gold border border-luna-gold/40 hover:bg-luna-gold/10"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {menuItems.map((item) => (
                <MenuCard
                  key={item._id}
                  item={item}
                  onSelectDish={(dish) => setSelectedDish(dish)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Dish Detail Glassmorphic Modal */}
      <DishDetailModal
        item={selectedDish}
        isOpen={Boolean(selectedDish)}
        onClose={() => setSelectedDish(null)}
      />
    </section>
  );
};

export default Menu;
