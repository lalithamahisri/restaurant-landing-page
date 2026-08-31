const mongoose = require('mongoose');
const dotenv = require('dotenv');
const MenuItem = require('../models/MenuItem');
const Review = require('../models/Review');
const Reservation = require('../models/Reservation');

dotenv.config();

const menuItems = [
  // --- STARTERS (4 items) ---
  {
    name: 'Truffle & Porcini Arancini',
    description: 'Crisp Sicilian carnaroli rice spheres infused with black winter truffle, fontina melt, and roasted garlic aioli.',
    price: 520,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Burrata Di Puglia & Heirloom Peaches',
    description: 'Creamy artisanal burrata, grilled heirloom peaches, wild blossom honey, basil pesto, and 12-year aged Modena balsamic.',
    price: 680,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    rating: 4.8,
  },
  {
    name: 'Charred Spanish Octopus',
    description: 'Tender sous-vide octopus tentacle, smoked paprika emulsion, saffron potato mousseline, and crispy caper berries.',
    price: 890,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: false,
    isAvailable: true,
    rating: 4.7,
  },
  {
    name: 'Pan-Seared Scallops with Cauliflower Velouté',
    description: 'Diver sea scallops caramelized in brown butter with smooth Romanesco puree and crispy pancetta crumble.',
    price: 840,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: false,
    isAvailable: true,
    rating: 4.8,
  },

  // --- SOUPS (2 items) ---
  {
    name: 'Roasted Butternut Velouté',
    description: 'Slow-roasted butternut squash, toasted pumpkin seed tuile, coconut froth, and cold-pressed sage oil.',
    price: 420,
    category: 'Soups',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.6,
  },
  {
    name: 'Wild Forest Morel & Porcini Consommé',
    description: 'Clarified aromatic mushroom essence with thyme tortellini, shaved black truffles, and golden herb croutons.',
    price: 490,
    category: 'Soups',
    image: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.7,
  },

  // --- SALADS (2 items) ---
  {
    name: 'Wild Arugula, Poached Pear & Gorgonzola',
    description: 'Organic baby arugula, red wine-poached Bartlett pears, candied walnuts, creamy Dolce gorgonzola, and champagne vinaigrette.',
    price: 540,
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.8,
  },
  {
    name: 'Smoked Duck Breast & Citrus Salad',
    description: 'In-house tea-smoked duck breast carpaccio, blood orange segments, shaved fennel, toasted pine nuts, and pomegranate reduction.',
    price: 690,
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: false,
    isAvailable: true,
    rating: 4.9,
  },

  // --- INDIAN GOURMET (8 items) ---
  {
    name: 'Old Delhi 1947 Murgh Makhani (Butter Chicken)',
    description: 'Charcoal-smoked tandoori chicken simmered in a velvety San Marzano tomato gravy, churned artisanal white butter, and aromatic dried fenugreek dust.',
    price: 820,
    category: 'Indian Gourmet',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: true,
    isAvailable: true,
    rating: 5.0,
  },
  {
    name: 'Royal Awadhi Dum Biryani',
    description: 'Slow-steamed fragrant aged Basmati rice layered with succulent marinated chicken, royal saffron dew, caramelized onions, and sealed in traditional purdah puff.',
    price: 890,
    category: 'Indian Gourmet',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: true,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Truffle Malai Paneer Tikka',
    description: 'Handmade cottage cheese marinated in hung curd, green cardamom, and French black truffle oil, charcoal-charred and served with mint-coriander emulsion.',
    price: 640,
    category: 'Indian Gourmet',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Lucknowi Kakori & Galouti Kebab',
    description: 'Silken minced mutton patties infused with 32 royal Awadhi spices and rose water, served over crisp saffron sheermal with smoked beetroot dip.',
    price: 850,
    category: 'Indian Gourmet',
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: true,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Slow-Braised Kashmiri Nalli Rogan Josh',
    description: 'Prime lamb shanks slow-braised for 8 hours in aromatic Kashmiri deghi chilies, fennel powder, and ratanjot infused rich gravy.',
    price: 1190,
    category: 'Indian Gourmet',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: true,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Paneer Lababdar & Truffle Garlic Naan',
    description: 'Charred cottage cheese cubes immersed in rich spiced onion-cashew gravy with grated paneer, paired with artisanal garlic truffle butter naan.',
    price: 720,
    category: 'Indian Gourmet',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    rating: 4.8,
  },
  {
    name: 'Dal LUNA 24-Hour Charcoal Simmered',
    description: 'Artisanal black urad lentils slow-simmered over low charcoal embers for 24 hours with organic cream, ripe vine tomatoes, and house churned butter.',
    price: 590,
    category: 'Indian Gourmet',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Tandoori Bhatti Prawns Royale',
    description: 'Jumbo tiger prawns kissed with carom seeds, Kashmiri chili, yellow mustard marinade, and grilled over red-hot charcoal skewers.',
    price: 980,
    category: 'Indian Gourmet',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: false,
    isAvailable: true,
    rating: 4.8,
  },

  // --- MAIN COURSE (6 items) ---
  {
    name: 'Herb-Crusted New Zealand Lamb Rack',
    description: 'Pistachio and rosemary crusted lamb cutlets, truffled fondant potatoes, glazed baby carrots, and rosemary jus.',
    price: 1450,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: true,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Pan-Roasted Chilean Sea Bass',
    description: 'Sustainably sourced sea bass fillet, saffron bouillabaisse reduction, baby leeks, and charred sea asparagus.',
    price: 1590,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: true,
    isAvailable: true,
    rating: 5.0,
  },
  {
    name: 'Wild Forest Morel & Asparagus Risotto',
    description: 'Aquerello aged carnaroli rice, French morel mushrooms, green asparagus spears, 24-month Parmigiano-Reggiano, and white truffle butter.',
    price: 880,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    rating: 4.8,
  },
  {
    name: 'Prime Black Angus Tenderloin Steak',
    description: '250g center-cut prime beef, smoked bone marrow butter, caramelized shallot tartlet, and green peppercorn demi-glace.',
    price: 1680,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: false,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Ricotta & Truffle Stuffed Chicken Supreme',
    description: 'Free-range corn-fed chicken breast stuffed with sheep ricotta and black summer truffles, served over sweet corn puree.',
    price: 920,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: false,
    isAvailable: true,
    rating: 4.7,
  },
  {
    name: 'Roasted Eggplant Parmigiana Millefeuille',
    description: 'Crispy layered eggplant, slow-cooked San Marzano tomato fondue, smoked mozzarella, and crispy basil crisps.',
    price: 760,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.8,
  },

  // --- PIZZA (2 items) ---
  {
    name: 'LUNA Artisanal Burrata & Tartufo Pizza',
    description: '72-hour fermented sourdough crust, fior di latte, fresh pugliese burrata, black truffle shavings, and micro basil.',
    price: 790,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Diavola Piccante & Hot Honey Pizza',
    description: 'Wood-fired sourdough, San Marzano sauce, artisanal spicy salame calabrese, smoked provolone, and habanero-infused wildflower honey.',
    price: 840,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: false,
    isAvailable: true,
    rating: 4.8,
  },

  // --- PASTA (2 items) ---
  {
    name: 'Handcrafted Tagliolini al Tartufo Nero',
    description: 'Fresh egg tagliolini tossed tableside in Normandy butter, 36-month aged parmesan wheel, and freshly shaved black Norcia truffles.',
    price: 890,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d62811b7?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    rating: 5.0,
  },
  {
    name: 'Lobster Ravioli in Saffron Bisque',
    description: 'Handmade squid-ink ravioli filled with Atlantic lobster and sweet mascarpone, bathed in rich saffron-cognac bisque.',
    price: 1150,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1587740908075-9e245070dfaa?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isPopular: false,
    isAvailable: true,
    rating: 4.9,
  },

  // --- DESSERTS (6 items) ---
  {
    name: 'Warm Gulab Jamun & Cardamom Cheesecake',
    description: 'Rose-water soaked soft cottage cheese dumplings embedded in creamy cardamom cream cheese on a roasted pistachio sablé crust.',
    price: 480,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Kesar Pista Kulfi Falooda Royale',
    description: 'Traditional slow-reduced saffron clotted milk kulfi topped with rose syrup, basil seeds, and crushed pistachio brittle.',
    price: 440,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.8,
  },
  {
    name: '24K Gold Dark Chocolate Fondant',
    description: 'Valrhona 70% Guanaja chocolate molten lava cake, edible 24-karat gold leaf, and Madagascar bourbon vanilla bean gelato.',
    price: 580,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    rating: 5.0,
  },
  {
    name: 'Classic Venetian Tiramisu LUNA',
    description: 'Savoiardi soaked in espresso and aged Marsala wine, whipped zabaglione mascarpone cream, and Dutch cocoa dust.',
    price: 480,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Saffron & Pistachio Panna Cotta',
    description: 'Kashmiri saffron-infused Piedmontese cooked cream, crushed Bronte pistachios, and cardamom pomegranate syrup.',
    price: 460,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.7,
  },
  {
    name: 'Yuzu & White Chocolate Tart',
    description: 'Japanese yuzu curd, toasted Italian meringue peaks, roasted almond sablé crust, and raspberry coulis.',
    price: 490,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.8,
  },

  // --- BEVERAGES (5 items) ---
  {
    name: 'Royal Saffron & Cardamom Lassi',
    description: 'Thick velvety hung yogurt whipped with Kashmiri saffron, crushed green cardamom, and topped with 24k gold leaf and slivered almonds.',
    price: 340,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    rating: 4.8,
  },
  {
    name: 'Smoked Rosemary & Blood Orange Elixir',
    description: 'Cold-pressed Sicilian blood orange, artisanal tonic, ignited rosemary smoke cloche, and dehydrated citrus.',
    price: 360,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    rating: 4.8,
  },
  {
    name: 'Sparkling Yuzu Blossom Mocktail',
    description: 'Japanese yuzu juice, elderflower cordial, sparkling spring water, edible viola flowers, and gold dust.',
    price: 380,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.9,
  },
  {
    name: 'Smoky Lavender French Press Cold Brew',
    description: 'Single-estate Ethiopian Yirgacheffe coffee steeped for 24 hours with organic French culinary lavender.',
    price: 320,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.7,
  },
  {
    name: 'Matcha Jasmine Cloud',
    description: 'Ceremonial grade Uji matcha, fragrant jasmine pearl tea infusion, oat milk foam, and organic Madagascar vanilla.',
    price: 350,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    rating: 4.8,
  },
];

const reviews = [
  {
    name: 'Aarav Singhania',
    rating: 5,
    comment: 'An ethereal dining journey in Hyderabad. The Truffle Tagliolini prepared tableside and the Chilean Sea Bass were absolute masterpieces. LUNA has raised the bar for fine dining.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    tag: 'Celebrated Anniversary',
  },
  {
    name: 'Meera Deshmukh',
    rating: 5,
    comment: 'The ambience is pure romantic luxury. Subtle lighting, golden hues, and unmatched hospitality from the staff. Do not skip the 24K Gold Fondant — it melts like pure silk!',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    tag: 'Private Dining Guest',
  },
  {
    name: 'Vikramaditya Roy',
    rating: 5,
    comment: 'Chef Marco and team bring genuine Michelin-grade finesse to Hyderabad. The herb-crusted lamb rack was cooked to pink perfection with incredible depth of flavor.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    tag: 'Frequent Connoisseur',
  },
  {
    name: 'Priyanka & Rohan Reddy',
    rating: 5,
    comment: 'Reserved our table online seamlessly. When we arrived, our table was beautifully prepared. The Burrata di Puglia starter and craft mocktails were refreshing and gorgeous.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    tag: 'Verified Diner',
  },
  {
    name: 'Siddharth Kapoor',
    rating: 4,
    comment: 'Exceptional wine pairing suggestions and top-tier service. The handmade sourdough pizza and risotto are among the finest in the country. A must-visit whenever in Jubilee Hills.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    tag: 'Verified Gourmet',
  },
  {
    name: 'Ananya Sharma',
    rating: 5,
    comment: 'Every single plate is a work of art. The attention to detail from greeting to dessert made my birthday dinner unforgettable. Five stars without hesitation!',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    tag: 'Birthday Celebration',
  },
];

const seedDatabase = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
    });
    console.log(`[MongoDB Connected for Seeding]: ${conn.connection.host}`);

    // Clear existing data
    await MenuItem.deleteMany({});
    await Review.deleteMany({});
    console.log('Cleared existing Menu and Review collections.');

    // Insert seeds
    const insertedMenu = await MenuItem.insertMany(menuItems);
    console.log(`Successfully seeded ${insertedMenu.length} luxury menu items.`);

    const insertedReviews = await Review.insertMany(reviews);
    console.log(`Successfully seeded ${insertedReviews.length} customer reviews.`);

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Database seeding failed:', error.message);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDatabase();
}

module.exports = { menuItems, reviews };
