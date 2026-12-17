export type MenuCategory = 'Brownies' | 'Choco Lava' | 'Beverages';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  cacaoPercent?: string;
  dietary: 'veg' | 'bakery';
  supportsVanillaScoop?: boolean;
  notes: string;
  highlights: string[];
  image: string;
}

export interface SignatureCake {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  ingredients: string;
  image: string;
  badge: string;
}

export const HERO_GALLERY = [
  {
    src: '/images/silky-rose-cake.jpg',
    alt: 'Silky Rose Cake frosted in pale blush white chocolate rose cream with macarons',
  },
  {
    src: '/images/brownie-bright.jpg',
    alt: 'Freshly baked milk and dark chocolate hazelnut brownies on cream stoneware',
  },
  {
    src: '/images/cupcake-atelier.jpg',
    alt: 'Assorted vanilla, chocolate, and red velvet cupcakes with mousse and ganache drips',
  },
  {
    src: '/images/swiss-truffle-cake.jpg',
    alt: 'Whole Swiss Choco Truffle celebration cake topped with chocolate macarons',
  },
  {
    src: '/images/choco-lava-hot.jpg',
    alt: 'Warm molten dark choco lava cake served with vanilla ice cream',
  },
  {
    src: '/images/beverages-hot-choc.jpg',
    alt: 'Thick 54% hot chocolate beside chilled Tres Leches dessert',
  },
  {
    src: '/images/opera-pistachio.jpg',
    alt: "Frederick's Opera pastry, Sicilian pistachio slice, and handcrafted chocolates",
  },
];

export const BUSINESS_INFO = {
  name: 'Cakes by Chocolates',
  logo: '/images/brand-logo.webp',
  mark: '/images/brand-mark.webp',
  tagline: 'Chocolate-first Cakes & Desserts.',
  subTagline: "World's 1st Creamy Cashew Flour Cakes, Brownies & Macaroons",
  shortAddress: '797, VKK Menon Rd, Siddhapudur, Coimbatore 641044',
  fullAddress:
    "797, Tanny's B Enclave, VKK Menon Rd, Siddhapudur, New Siddhapudur, Coimbatore, Tamil Nadu 641044",
  landmark: 'Near Gandhipuram · New Siddhapudur',
  phoneDisplay: '+91 81110 41010',
  phoneHref: 'tel:+918111041010',
  whatsappNumber: '918111041010',
  email: 'cakesbychocolates@gmail.com',
  instagramHandle: '@cakesbychocolates',
  instagramUrl: 'https://www.instagram.com/cakesbychocolates/',
  facebookUrl: 'https://www.facebook.com/cakesbychocolates',
  swiggyUrl:
    'https://www.swiggy.com/city/coimbatore/cakes-by-chocolates-eb-colony-saravanampatty-rest611039',
  zomatoUrl:
    'https://www.zomato.com/coimbatore/cakes-by-chocolates-gandhipuram',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Cakes+by+Chocolates+797+VKK+Menon+Rd+Siddhapudur+Coimbatore+641044',
  coordinates: [11.0187, 76.9735] as [number, number],
  hours: {
    store: 'Open Daily · 9:00 AM – 11:00 PM',
    note: 'Walk-in bakery · Own delivery, Swiggy & Zomato',
  },
  founders: {
    chef: 'Adhiban Shankar',
    coFounder: 'Rameez Raza',
  },
  ratings: {
    justdial: '4.7 ★',
    justdialCount: '1,000+ Ratings',
    press: 'Featured in The Hindu',
  },
};

export const VANILLA_SCOOP_ADDON = {
  name: 'Vanilla Scoop',
  price: 30,
};

export const MENU_ITEMS: MenuItem[] = [
  // Brownies
  {
    id: 'brownie-36-milk',
    name: '36% Milk Chocolate Brownie',
    category: 'Brownies',
    price: 150,
    cacaoPercent: '36% Milk',
    dietary: 'bakery',
    supportsVanillaScoop: true,
    notes:
      'Creamy milk chocolate fudge brownie with a delicate crisp top and soft, melt-in-the-mouth center.',
    highlights: ['Smooth Milk Chocolate', 'Soft Fudge Center'],
    image: '/images/brownie-bright.jpg',
  },
  {
    id: 'brownie-55-dark',
    name: '55% Dark Chocolate Brownie',
    category: 'Brownies',
    price: 150,
    cacaoPercent: '55% Dark',
    dietary: 'bakery',
    supportsVanillaScoop: true,
    notes:
      'Rich bittersweet 55% dark chocolate baked to a silky, glossy finish with deep cocoa flavor.',
    highlights: ['Rich Dark Chocolate', 'Balanced Sweetness'],
    image: '/images/brownie-stack.jpg',
  },
  {
    id: 'brownie-peanut-butter',
    name: 'Peanut Butter Brownie',
    category: 'Brownies',
    price: 160,
    dietary: 'bakery',
    supportsVanillaScoop: true,
    notes:
      'Dense chocolate brownie swirled generously with smooth, roasted peanut butter.',
    highlights: ['Roasted Peanut Butter', 'Rich Chocolate'],
    image: '/images/brownie-stack.jpg',
  },
  {
    id: 'brownie-hazelnut',
    name: 'Hazelnut Brownie',
    category: 'Brownies',
    price: 180,
    dietary: 'bakery',
    supportsVanillaScoop: true,
    notes:
      'Handcrafted chocolate brownie layered with toasted hazelnut paste and roasted nut crunch.',
    highlights: ['Toasted Hazelnut', 'Nutty Crunch'],
    image: '/images/brownie-bright.jpg',
  },

  // Choco Lava
  {
    id: 'lava-55-dark',
    name: '55% Dark Choco Lava',
    category: 'Choco Lava',
    price: 100,
    cacaoPercent: '55% Dark',
    dietary: 'bakery',
    supportsVanillaScoop: true,
    notes:
      'Served warm—a tender baked cake shell that opens to a rich, flowing 55% dark chocolate center.',
    highlights: ['Served Warm', 'Deep Dark Chocolate'],
    image: '/images/choco-lava-hot.jpg',
  },
  {
    id: 'lava-40-dark',
    name: '40% Dark Choco Lava',
    category: 'Choco Lava',
    price: 100,
    cacaoPercent: '40% Dark',
    dietary: 'bakery',
    supportsVanillaScoop: true,
    notes:
      'Medium-dark 40% chocolate lava cake offering a smooth balance of rich cocoa and gentle sweetness.',
    highlights: ['Served Warm', 'Smooth & Balanced'],
    image: '/images/hero-ganache.jpg',
  },
  {
    id: 'lava-35-dark',
    name: '35% Dark Choco Lava',
    category: 'Choco Lava',
    price: 100,
    cacaoPercent: '35% Dark',
    dietary: 'bakery',
    supportsVanillaScoop: true,
    notes:
      'Mild, comforting 35% chocolate lava cake with a silky, sweeter molten chocolate heart.',
    highlights: ['Served Warm', 'Mellow Sweetness'],
    image: '/images/choco-lava-hot.jpg',
  },
  {
    id: 'lava-peanut-butter',
    name: 'Peanut Butter Lava',
    category: 'Choco Lava',
    price: 150,
    dietary: 'bakery',
    supportsVanillaScoop: true,
    notes:
      'Warm molten dark chocolate cake filled with a creamy roasted peanut butter center.',
    highlights: ['Peanut Butter Core', 'Warm & Creamy'],
    image: '/images/hero-ganache.jpg',
  },
  {
    id: 'lava-hazelnut',
    name: 'Hazelnut Lava',
    category: 'Choco Lava',
    price: 150,
    dietary: 'bakery',
    supportsVanillaScoop: true,
    notes:
      'Silky warm chocolate-hazelnut cream flowing from a freshly baked cocoa cake.',
    highlights: ['Hazelnut Cream', 'Served Warm'],
    image: '/images/choco-lava-hot.jpg',
  },

  // Beverages
  {
    id: 'bev-54-hot-choc',
    name: '54% Hot Chocolate',
    category: 'Beverages',
    price: 150,
    cacaoPercent: '54% Real Chocolate',
    dietary: 'veg',
    notes:
      'Thick, comforting hot chocolate whisked from real 54% melted chocolate—never cocoa powder.',
    highlights: ['Pure Veg', 'Real Melted Chocolate'],
    image: '/images/beverages-hot-choc.jpg',
  },
  {
    id: 'bev-hazelnut-choc',
    name: 'Hazelnut Chocolate',
    category: 'Beverages',
    price: 180,
    dietary: 'veg',
    notes:
      'Warm melted chocolate blended with smooth roasted hazelnut paste for a rich, nutty sip.',
    highlights: ['Pure Veg', 'Roasted Hazelnut'],
    image: '/images/hero-ganache.jpg',
  },
  {
    id: 'bev-tres-leches',
    name: 'Tres Leches',
    category: 'Beverages',
    price: 150,
    dietary: 'veg',
    notes:
      'Our guest-favorite chilled three-milk dessert—cloud-light, delicately sweet, and creamy.',
    highlights: ['Pure Veg', 'Chilled Three-Milk'],
    image: '/images/beverages-hot-choc.jpg',
  },
];

export const CUPCAKE_CONFIG = {
  pricePerPiece: 40,
  bases: [
    {
      id: 'vanilla',
      label: 'Vanilla',
      detail: 'Classic soft vanilla sponge',
      swatch: '#F6E6C9',
    },
    {
      id: 'chocolate',
      label: 'Chocolate',
      detail: 'Rich dark cocoa sponge',
      swatch: '#533124',
    },
    {
      id: 'red-velvet',
      label: 'Red Velvet',
      detail: 'Soft velvet cocoa sponge',
      swatch: '#B51A2E',
    },
  ],
  toppings: [
    {
      id: 'white-mousse',
      label: 'White Chocolate Mousse',
      detail: 'Light, whipped white chocolate cream',
      swatch: '#FDF8EE',
    },
    {
      id: 'dark-mousse',
      label: 'Dark Chocolate Mousse',
      detail: 'Smooth whipped dark chocolate cream',
      swatch: '#3D2218',
    },
  ],
  drippings: [
    {
      id: '55-ganache',
      label: '55% Chocolate Ganache',
      detail: 'Rich dark chocolate glaze',
      swatch: '#2D1810',
    },
    {
      id: '40-ganache',
      label: '40% Chocolate Ganache',
      detail: 'Smooth medium-dark glaze',
      swatch: '#5E3626',
    },
    {
      id: 'rose-ganache',
      label: 'Rose Ganache',
      detail: 'Fragrant blush rose white chocolate',
      swatch: '#DA1E37',
    },
    {
      id: 'hazelnut-paste',
      label: 'Hazelnut Paste',
      detail: 'Creamy roasted hazelnut drizzle',
      swatch: '#9D6947',
    },
    {
      id: 'caramel-sauce',
      label: 'Caramel Sauce',
      detail: 'Golden slow-cooked caramel',
      swatch: '#D08B42',
    },
  ],
};

export const SIGNATURE_CAKES: SignatureCake[] = [
  {
    id: 'silky-rose',
    title: 'Silky Rose Cake',
    subtitle: 'Featured in The Hindu · Naturally Gluten-Free',
    description:
      'Inspired by traditional kaju katli and European chocolate cakes—made with house-roasted, finely ground cashew nut flour and layered with creamy white chocolate rose ganache.',
    ingredients: 'Cashew Flour Sponge · White Chocolate Rose Cream · Fresh Petals',
    image: '/images/silky-rose-cake.jpg',
    badge: 'Most Loved',
  },
  {
    id: 'swiss-choco-truffle',
    title: 'Swiss Choco Truffle',
    subtitle: 'Made Without Heavy Fondant',
    description:
      'Soft chocolate sponge layered with smooth, rich Swiss chocolate truffle cream—finished cleanly with fresh macaroons instead of heavy sugar icing.',
    ingredients: 'Dark Chocolate Cream · Soft Cocoa Sponge · Fresh Macaroons',
    image: '/images/swiss-truffle-cake.jpg',
    badge: 'Bestseller',
  },
  {
    id: 'fredericks-opera',
    title: "Frederick's Opera & Pistachio",
    subtitle: 'Handcrafted Celebration Pastries',
    description:
      'Delicate layers of almond sponge, coffee syrup, and smooth chocolate cream alongside our Sicilian Pistachio, Jackfruit, and Rasamalai fusion creations.',
    ingredients: 'Almond Sponge · Coffee & Chocolate · Roasted Pistachio',
    image: '/images/opera-pistachio.jpg',
    badge: 'House Special',
  },
];

export const CHOCOLATE_PERCENTAGES = [
  {
    percent: '35%',
    title: 'Mild Dark Chocolate',
    use: 'Choco Lava',
    note: 'Gentle roasted cocoa flavor with a softer, sweeter finish.',
  },
  {
    percent: '36%',
    title: 'Creamy Milk Chocolate',
    use: 'Brownie',
    note: 'Smooth, creamy milk chocolate baked into a rich fudge brownie.',
  },
  {
    percent: '40%',
    title: 'Balanced Dark Chocolate',
    use: 'Lava & Cupcake Glaze',
    note: 'Right in the middle—smooth richness without strong bitterness.',
  },
  {
    percent: '54%',
    title: 'Hot Sipping Chocolate',
    use: 'Hot Chocolate',
    note: 'Pure melted chocolate whisked thick and velvety—never powder.',
  },
  {
    percent: '55%',
    title: 'Rich Dark Chocolate',
    use: 'Brownie, Lava & Glaze',
    note: 'Our deepest dark chocolate cut—bold, smooth, and deeply satisfying.',
  },
];
