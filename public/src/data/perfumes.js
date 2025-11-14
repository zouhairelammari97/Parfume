@@ -0,0 +1,177 @@
export const perfumes = [
  {
    id: 1,
    name: "Chanel No. 5",
    brand: "Chanel",
    price: 89.99,
    originalPrice: 150.00,
    size: "50ml",
    condition: "Like New",
    conditionRating: 95,
    description: "The iconic fragrance that revolutionized perfumery. A timeless floral aldehyde with notes of jasmine, rose, and vanilla.",
    notes: {
      top: ["Aldehydes", "Ylang-Ylang", "Neroli"],
      middle: ["Jasmine", "Rose", "Lily of the Valley"],
      base: ["Sandalwood", "Vanilla", "Vetiver"]
    },
    authenticity: "Verified",
    inStock: true,
    category: "Floral"
  },
  {
    id: 2,
    name: "Dior Sauvage",
    brand: "Dior",
    price: 75.99,
    originalPrice: 120.00,
    size: "60ml",
    condition: "Excellent",
    conditionRating: 90,
    description: "A fresh and spicy fragrance inspired by wide-open spaces. Features Calabrian bergamot and Ambroxan.",
    notes: {
      top: ["Calabrian Bergamot", "Pepper"],
      middle: ["Sichuan Pepper", "Lavender", "Pink Pepper"],
      base: ["Ambroxan", "Cedar", "Labdanum"]
    },
    authenticity: "Verified",
    inStock: true,
    category: "Woody"
  },
  {
    id: 3,
    name: "Tom Ford Black Orchid",
    brand: "Tom Ford",
    price: 95.99,
    originalPrice: 165.00,
    size: "50ml",
    condition: "Very Good",
    conditionRating: 85,
    description: "A luxurious and sensual fragrance with black orchid and spice. Perfect for evening wear.",
    notes: {
      top: ["Truffle", "Gardenia", "Black Currant"],
      middle: ["Orchid", "Spices", "Fruity Notes"],
      base: ["Patchouli", "Vanilla", "Incense"]
    },
    authenticity: "Verified",
    inStock: true,
    category: "Oriental"
  },
  {
    id: 4,
    name: "Yves Saint Laurent Black Opium",
    brand: "YSL",
    price: 69.99,
    originalPrice: 110.00,
    size: "50ml",
    condition: "Like New",
    conditionRating: 95,
    description: "A modern gourmand fragrance with coffee, vanilla, and white flowers. Addictive and mysterious.",
    notes: {
      top: ["Pink Pepper", "Orange Blossom", "Pear"],
      middle: ["Coffee", "Jasmine", "Bitter Almond"],
      base: ["Vanilla", "Patchouli", "Cedar"]
    },
    authenticity: "Verified",
    inStock: true,
    category: "Gourmand"
},
{
    id: 5,
    name: "Creed Aventus",
    brand: "Creed",
    price: 199.99,
    originalPrice: 350.00,
    size: "50ml",
    condition: "Excellent",
    conditionRating: 88,
    description: "A sophisticated blend of pineapple, birch, and musk. The ultimate power fragrance.",
    notes: {
      top: ["Pineapple", "Bergamot", "Black Currant"],
      middle: ["Birch", "Patchouli", "Jasmine"],
      base: ["Musk", "Oak Moss", "Ambergris"]
    },
    authenticity: "Verified",
    inStock: true,
    category: "Fruity"
  },
  {
    id: 6,
    name: "Lancôme La Vie Est Belle",
    brand: "Lancôme",
    price: 79.99,
    originalPrice: 130.00,
    size: "50ml",
    condition: "Very Good",
    conditionRating: 87,
    description: "A sweet and floral fragrance celebrating happiness. Features iris, patchouli, and gourmand notes.",
    notes: {
      top: ["Black Currant", "Pear"],
      middle: ["Iris", "Jasmine", "Orange Blossom"],
      base: ["Praline", "Vanilla", "Patchouli"]
    },
    authenticity: "Verified",
    inStock: true,
    category: "Floral"
  },
  {
    id: 7,
    name: "Versace Eros",
    brand: "Versace",
    price: 59.99,
    originalPrice: 95.00,
    size: "100ml",
    condition: "Good",
    conditionRating: 80,
    description: "A fresh and woody fragrance inspired by Greek mythology. Mint, vanilla, and tonka bean.",
    notes: {
      top: ["Mint", "Green Apple", "Lemon"],
      middle: ["Tonka Bean", "Geranium", "Ambroxan"],
      base: ["Vanilla", "Vetiver", "Oak Moss"]
    },
    authenticity: "Verified",
    inStock: true,
    category: "Fresh"
  },
  {
    id: 8,
    name: "Gucci Bloom",
    brand: "Gucci",
    price: 72.99,
    originalPrice: 115.00,
    size: "50ml",
    condition: "Like New",
    conditionRating: 93,
    description: "A rich white floral fragrance with tuberose, jasmine, and Rangoon creeper.",
    notes: {
      top: ["Rangoon Creeper"],
      middle: ["Tuberose", "Jasmine"],
      base: ["Orris Root"]
    },
    authenticity: "Verified",
    inStock: false,
    category: "Floral"
  },
  {
    id: 9,
    name: "Prada L'Homme",
    brand: "Prada",
    price: 67.99,
    originalPrice: 105.00,
    size: "50ml",
    condition: "Excellent",
    conditionRating: 91,
    description: "A modern classic combining iris, amber, and neroli. Sophisticated and clean.",
    notes: {
      top: ["Neroli", "Black Pepper", "Carrot Seeds"],
      middle: ["Iris", "Geranium", "Mate"],
      base: ["Amber", "Patchouli", "Cedar"]
    },
    authenticity: "Verified",
    inStock: true,
    category: "Fresh"
  }
];

export const categories = ["All", "Floral", "Woody", "Oriental", "Gourmand", "Fruity", "Fresh"];

export const brands = ["All", "Chanel", "Dior", "Tom Ford", "YSL", "Creed", "Lancôme", "Versace", "Gucci", "Prada"];