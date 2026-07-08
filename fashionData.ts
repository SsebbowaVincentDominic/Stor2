/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Boutique, Product, Story, Chat, Notification } from '../types';

export const BOUTIQUES: Boutique[] = [
  {
    id: 'b1',
    name: 'Atelier Noir',
    username: 'atelier_noir',
    logo: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=200&h=200',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200&h=600',
    isVerified: true,
    bio: 'High-concept minimalist womenswear and tailoring. Handcrafted in our local studio with eco-conscious natural materials. Tailored for the modern citizen.',
    location: 'SoHo, New York — 0.4 miles away',
    followersCount: 14200,
    followingCount: 182,
    rating: 4.9,
    ratingCount: 124,
    coordinates: { lat: 40.7233, lng: -74.0030 },
    primaryCategory: "Women's Fashion",
    highlights: [
      {
        id: 'h1',
        title: 'Summer 26',
        coverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=300&h=300',
        storyImages: [
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800&h=1200',
          'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=800&h=1200'
        ]
      },
      {
        id: 'h2',
        title: 'Studio',
        coverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=300&h=300',
        storyImages: [
          'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800&h=1200'
        ]
      }
    ]
  },
  {
    id: 'b2',
    name: 'Maison Oro',
    username: 'maison_oro',
    logo: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=200&h=200',
    coverImage: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1200&h=600',
    isVerified: true,
    bio: 'Sculptural fine jewelry and modern accessories. Cast in 18k solid gold and sterling silver. Inspired by brutalist architecture and fluid organic forms.',
    location: 'West Village, New York — 1.1 miles away',
    followersCount: 8900,
    followingCount: 95,
    rating: 4.8,
    ratingCount: 86,
    coordinates: { lat: 40.7358, lng: -74.0048 },
    primaryCategory: 'Accessories',
    highlights: [
      {
        id: 'h3',
        title: 'Brutalist',
        coverImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=300&h=300',
        storyImages: [
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800&h=1200',
          'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=800&h=1200'
        ]
      }
    ]
  },
  {
    id: 'b3',
    name: 'Knit Studio',
    username: 'knit_studio',
    logo: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=200&h=200',
    coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200&h=600',
    isVerified: false,
    bio: 'Ethical heavy-weight knitwear and tactile essentials. 100% Peruvian Merino Wool. Slow made to keep you warm and conscious.',
    location: 'Brooklyn, New York — 2.5 miles away',
    followersCount: 5400,
    followingCount: 312,
    rating: 4.7,
    ratingCount: 42,
    coordinates: { lat: 40.6782, lng: -73.9442 },
    primaryCategory: 'Unisex',
    highlights: []
  },
  {
    id: 'b4',
    name: 'Saison Atelier',
    username: 'saison_atelier',
    logo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200&h=200',
    coverImage: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&q=80&w=1200&h=600',
    isVerified: true,
    bio: 'Contemporary French-inspired tailoring, silk dresses, and relaxed outerwear. Curated seasons celebrating ease, volume, and texture.',
    location: 'Nolita, New York — 0.6 miles away',
    followersCount: 22100,
    followingCount: 201,
    rating: 4.9,
    ratingCount: 194,
    coordinates: { lat: 40.7214, lng: -73.9944 },
    primaryCategory: 'Luxury',
    highlights: [
      {
        id: 'h4',
        title: 'Silks',
        coverImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=300&h=300',
        storyImages: [
          'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800&h=1200'
        ]
      }
    ]
  },
  {
    id: 'b5',
    name: 'StreetLab Tokyo',
    username: 'streetlab_tokyo',
    logo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200&h=200',
    coverImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200&h=600',
    isVerified: true,
    bio: 'Graphic streetwear, limited-edition hoodies, tech cargos, and urban essentials inspired by Tokyo nightscapes and underground skate culture.',
    location: 'Lower East Side, NY — 0.8 miles away',
    followersCount: 19800,
    followingCount: 450,
    rating: 4.6,
    ratingCount: 112,
    coordinates: { lat: 40.7150, lng: -73.9843 },
    primaryCategory: "Men's Fashion",
    highlights: []
  },
  {
    id: 'b6',
    name: 'KicksHQ',
    username: 'kickshq',
    logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=200&h=200',
    coverImage: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&q=80&w=1200&h=600',
    isVerified: true,
    bio: 'Grail sneakers, premium leather boots, and limited footwear collaborations. 100% authenticated. Sourcing rare footwear for collectors worldwide.',
    location: 'Chelsea, New York — 1.5 miles away',
    followersCount: 34500,
    followingCount: 88,
    rating: 4.9,
    ratingCount: 310,
    coordinates: { lat: 40.7465, lng: -74.0014 },
    primaryCategory: 'Shoes',
    highlights: []
  },
  {
    id: 'b7',
    name: 'Bloom Kids',
    username: 'bloom_kids',
    logo: 'https://images.unsplash.com/photo-1519689680058-324335c77eb6?auto=format&fit=crop&q=80&w=200&h=200',
    coverImage: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=1200&h=600',
    isVerified: false,
    bio: 'Conscious kidswear crafted from 100% certified organic cotton. Warm color palettes, active play rompers, and ultra-soft, allergen-free fabrics.',
    location: 'Williamsburg, Brooklyn — 3.1 miles away',
    followersCount: 6200,
    followingCount: 154,
    rating: 4.8,
    ratingCount: 54,
    coordinates: { lat: 40.7081, lng: -73.9571 },
    primaryCategory: 'Kids',
    highlights: []
  },
  {
    id: 'b8',
    name: 'Velvet Luxury',
    username: 'velvet_luxury',
    logo: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=200&h=200',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200&h=600',
    isVerified: true,
    bio: 'Handcrafted Italian leather handbags, modern micro purses, and structural travel carryalls. Classic luxury silhouette redefined for daily utility.',
    location: 'Fifth Avenue, New York — 1.8 miles away',
    followersCount: 52000,
    followingCount: 140,
    rating: 5.0,
    ratingCount: 412,
    coordinates: { lat: 40.7580, lng: -73.9781 },
    primaryCategory: 'Bags',
    highlights: []
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Heavy Wool Trench Coat',
    price: 490,
    description: 'An oversized double-breasted trench silhouette crafted in an exceptionally warm recycled-wool blend. Features deep side pockets, a structured storm flap, and a self-tie waist belt. Fully lined in cupro for smooth layering.',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Midnight Charcoal', 'Raw Sand'],
    boutiqueId: 'b1',
    boutiqueName: 'Atelier Noir',
    category: "Women's Fashion",
    rating: 4.9,
    ratingCount: 38,
    isAvailable: true,
    reviews: [
      {
        id: 'r1',
        userName: 'Aria Sterling',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100',
        rating: 5,
        date: 'June 14, 2026',
        comment: 'Spectacular draping. The wool feels rich and heavy, perfect for windy days. Atelier Noir provided incredible boutique service!'
      }
    ]
  },
  {
    id: 'p2',
    name: 'Brutalist Sculptural Ring',
    price: 240,
    description: 'A solid sterling silver band cast in a heavily textured, brutalist-inspired form. Each ring is individually poured, leaving unique natural fissures and surfaces. Coated in high-polish rhodium for lasting luster.',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['5', '6', '7', '8'],
    colors: ['Sterling Silver', '18k Gold Plated'],
    boutiqueId: 'b2',
    boutiqueName: 'Maison Oro',
    category: 'Accessories',
    rating: 4.8,
    ratingCount: 22,
    isAvailable: true,
    reviews: [
      {
        id: 'r2',
        userName: 'Julian Vane',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100',
        rating: 5,
        date: 'May 28, 2026',
        comment: 'Stunning organic texture. It looks like a miniature piece of modern art on your hand. Heavy and premium feel.'
      }
    ]
  },
  {
    id: 'p3',
    name: 'Ribbed Merino Cardigan',
    price: 310,
    description: 'Thick, tactile knitwear with a distinct high-collar neck. Hand-knitted by artisans in Peru using 100% fine Merino wool. Cut for a relaxed, slightly cropped frame with chunky horn-style buttons.',
    images: [
      'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['Oatmeal Melange', 'Olive Drab'],
    boutiqueId: 'b3',
    boutiqueName: 'Knit Studio',
    category: 'Unisex',
    rating: 4.7,
    ratingCount: 15,
    isAvailable: true,
    reviews: []
  },
  {
    id: 'p4',
    name: 'Raw Silk Pleated Trouser',
    price: 360,
    description: 'An elegant high-waisted trouser drape. Made of heavy 100% silk noil with a rustic, slightly slubby hand-feel. Features careful double knife pleats, side-seam pockets, and an adjustable internal waist tab.',
    images: [
      'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['2', '4', '6', '8'],
    colors: ['Raw Ecru', 'Onyx Silk'],
    boutiqueId: 'b1',
    boutiqueName: 'Atelier Noir',
    category: "Women's Fashion",
    rating: 4.9,
    ratingCount: 18,
    isAvailable: true,
    reviews: []
  },
  {
    id: 'p5',
    name: 'Fine Chain Choker',
    price: 180,
    description: 'A liquid-like, ultra-fine snake chain that wraps beautifully. Designed to sit flush at the base of the throat. Features an organic pearl toggle lock in 18k solid gold.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['One Size'],
    colors: ['18k Gold', 'White Gold'],
    boutiqueId: 'b2',
    boutiqueName: 'Maison Oro',
    category: 'Accessories',
    rating: 4.7,
    ratingCount: 11,
    isAvailable: true,
    reviews: []
  },
  {
    id: 'p6',
    name: 'Double-Breasted Blazer',
    price: 420,
    description: 'A menswear-inspired structure with relaxed modern proportions. Strong shoulders, deep peak lapels, and custom matte horn buttons. Crafted from lightweight Italian virgin wool with double back vents.',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['36', '38', '40', '42'],
    colors: ['Camel', 'Onyx Black'],
    boutiqueId: 'b4',
    boutiqueName: 'Saison Atelier',
    category: 'Luxury',
    rating: 5.0,
    ratingCount: 29,
    isAvailable: true,
    reviews: []
  },
  // Rich StreetLab Men's Fashion
  {
    id: 'p7',
    name: 'Tokyo Tech Cargo Pants',
    price: 190,
    description: 'Relaxed techwear trousers with high-density nylon build. Water-repellent matte finish, custom strap adjustments, 6 utilitarian pockets, and modular leg zippers to adjust fit.',
    images: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Midnight Black', 'Olive Drab'],
    boutiqueId: 'b5',
    boutiqueName: 'StreetLab Tokyo',
    category: "Men's Fashion",
    rating: 4.7,
    ratingCount: 54,
    isAvailable: true,
    reviews: []
  },
  {
    id: 'p8',
    name: 'Cyberpunk Oversized Hoodie',
    price: 150,
    description: '450GSM heavy organic cotton loopback hoodie. Featuring custom back graphic prints inspired by Shibuya neon landscapes. Distressed ribbing and double-layered deep hood.',
    images: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Acid Gray', 'Cyber Violet'],
    boutiqueId: 'b5',
    boutiqueName: 'StreetLab Tokyo',
    category: "Men's Fashion",
    rating: 4.8,
    ratingCount: 72,
    isAvailable: true,
    reviews: []
  },
  // KicksHQ Shoes
  {
    id: 'p9',
    name: 'Retro Suede Court Sneakers',
    price: 180,
    description: 'Heritage court design crafted from fine Italian calf suede. Cushioned eco-ortholite insole and vulcanized textured rubber outsole. Hand-finished color detailing.',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['8', '9', '10', '11', '12'],
    colors: ['Dusty Sage', 'Alabaster White'],
    boutiqueId: 'b6',
    boutiqueName: 'KicksHQ',
    category: 'Shoes',
    rating: 4.9,
    ratingCount: 142,
    isAvailable: true,
    reviews: []
  },
  {
    id: 'p10',
    name: 'Classic Chelsea Leather Boots',
    price: 320,
    description: 'An elegant sleek profile boot crafted in vegetable-tanned bovine leather. Double stretch side panels and heavy-duty pull tabs. Built with Goodyear welt for decades of wear.',
    images: [
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Tuscan Tan', 'Obsidian Black'],
    boutiqueId: 'b6',
    boutiqueName: 'KicksHQ',
    category: 'Shoes',
    rating: 4.8,
    ratingCount: 94,
    isAvailable: true,
    reviews: []
  },
  // Velvet Luxury Bags
  {
    id: 'p11',
    name: 'Calfskin Tailored Tote Bag',
    price: 550,
    description: 'A masterpiece structural daily tote bag in full-grain calfskin leather. Soft suede interior, dynamic magnetic brass lock, internal zippered secure pocket and laptop partition.',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['Medium', 'Large'],
    colors: ['Sienna Brown', 'Ebony Gold'],
    boutiqueId: 'b8',
    boutiqueName: 'Velvet Luxury',
    category: 'Handbags',
    rating: 5.0,
    ratingCount: 110,
    isAvailable: true,
    reviews: []
  },
  {
    id: 'p12',
    name: 'Quilted Leather Micro Bag',
    price: 290,
    description: 'Sleek luxury structured micro bag with quilted cross pattern. Lightweight golden chain strap. Perfect for evening essentials or minimalist statement coordinate.',
    images: [
      'https://images.unsplash.com/photo-1566150905458-1bf1fc15aae9?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['One Size'],
    colors: ['Ivory White', 'Crimson Gold'],
    boutiqueId: 'b8',
    boutiqueName: 'Velvet Luxury',
    category: 'Handbags',
    rating: 4.9,
    ratingCount: 88,
    isAvailable: true,
    reviews: []
  },
  // Bloom Kids
  {
    id: 'p13',
    name: 'Organic Cotton Play Romper',
    price: 45,
    description: 'Softest GOTS-certified organic cotton romper with bottom nickel-free snap buttons for easy diaper change. Naturally dyed, breathable weave, perfect for active kids.',
    images: [
      'https://images.unsplash.com/photo-1519689680058-324335c77eb6?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['0-6M', '6-12M', '12-18M', '2T'],
    colors: ['Oatmeal', 'Terracotta', 'Sage'],
    boutiqueId: 'b7',
    boutiqueName: 'Bloom Kids',
    category: 'Kids',
    rating: 4.8,
    ratingCount: 31,
    isAvailable: true,
    reviews: []
  },
  {
    id: 'p14',
    name: 'Knit Bear Ear Beanie',
    price: 35,
    description: 'Thick adorable beanie knitted in pure hypoallergenic cotton yarn. Keeps baby ears extremely warm in winter with a fun minimalist bear design.',
    images: [
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['Infant', 'Toddler'],
    colors: ['Toasted Pecan', 'Milky Way'],
    boutiqueId: 'b7',
    boutiqueName: 'Bloom Kids',
    category: 'Kids',
    rating: 4.7,
    ratingCount: 19,
    isAvailable: true,
    reviews: []
  },
  // Accessories and Luxury
  {
    id: 'p15',
    name: 'Aviator Acetate Sunglasses',
    price: 160,
    description: 'Sleek custom tortoiseshell frame styled with premium polarized lenses. UVA/UVB 100% protection. Custom metal pins detailing for reinforcement.',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['One Size'],
    colors: ['Amber Tortoise', 'Piano Black'],
    boutiqueId: 'b2',
    boutiqueName: 'Maison Oro',
    category: 'Accessories',
    rating: 4.8,
    ratingCount: 42,
    isAvailable: true,
    reviews: []
  },
  {
    id: 'p17',
    name: 'Silk Satin Slip Dress',
    price: 260,
    description: 'Liquid-like heavy weight silk satin bias cut dress. Delicate adjustable spaghetti shoulder straps and slight cowl neckline. Glamour made effortless.',
    images: [
      'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&q=80&w=800&h=1200',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800&h=1200'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Champagne Pearl', 'Noir Silk'],
    boutiqueId: 'b4',
    boutiqueName: 'Saison Atelier',
    category: 'Luxury',
    rating: 4.9,
    ratingCount: 51,
    isAvailable: true,
    reviews: []
  }
];

export const STORIES: Story[] = [
  {
    id: 's1',
    boutiqueId: 'b1',
    boutiqueName: 'Atelier Noir',
    boutiqueLogo: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=200&h=200',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800&h=1200',
    timestamp: '2h ago',
    likesCount: 980
  },
  {
    id: 's2',
    boutiqueId: 'b2',
    boutiqueName: 'Maison Oro',
    boutiqueLogo: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=200&h=200',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800&h=1200',
    timestamp: '5h ago',
    likesCount: 1200
  },
  {
    id: 's3',
    boutiqueId: 'b4',
    boutiqueName: 'Saison Atelier',
    boutiqueLogo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200&h=200',
    imageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800&h=1200',
    timestamp: '8h ago',
    likesCount: 15400
  },
  {
    id: 's4',
    boutiqueId: 'b5',
    boutiqueName: 'StreetLab Tokyo',
    boutiqueLogo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200&h=200',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800&h=1200',
    timestamp: '12h ago',
    likesCount: 1100000
  }
];

export const INITIAL_CHATS: Chat[] = [
  {
    boutiqueId: 'b1',
    boutiqueName: 'Atelier Noir',
    boutiqueLogo: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=200&h=200',
    isVerified: true,
    lastMessage: 'Yes, we have the trench coat in Charcoal Size M. Would you like me to hold it for you in our SoHo store today?',
    lastMessageTime: '10:24 AM',
    unreadCount: 1,
    messages: [
      {
        id: 'm1_1',
        senderId: 'user',
        senderName: 'You',
        text: 'Hi there! I saw your new trench coat. Is the Charcoal version available in Size M in SoHo?',
        timestamp: '10:15 AM'
      },
      {
        id: 'm1_2',
        senderId: 'b1',
        senderName: 'Atelier Noir',
        text: 'Yes, we have the trench coat in Charcoal Size M. Would you like me to hold it for you in our SoHo store today?',
        timestamp: '10:24 AM'
      }
    ]
  },
  {
    boutiqueId: 'b2',
    boutiqueName: 'Maison Oro',
    boutiqueLogo: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=200&h=200',
    isVerified: true,
    lastMessage: 'Perfect, the sterling silver Brutalist Ring is ready for pickup.',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    messages: [
      {
        id: 'm2_1',
        senderId: 'user',
        senderName: 'You',
        text: 'Hello! Are your rings standard US sizing?',
        timestamp: '3:40 PM'
      },
      {
        id: 'm2_2',
        senderId: 'b2',
        senderName: 'Maison Oro',
        text: 'Yes, Aria! All our rings are crafted using standard US sizes. If you are in between, we recommend sizing up because of the wide band design.',
        timestamp: '3:45 PM'
      },
      {
        id: 'm2_3',
        senderId: 'user',
        senderName: 'You',
        text: 'Great, thank you! I will purchase the Brutalist Ring in Sterling Silver Size 6.',
        timestamp: '3:50 PM'
      },
      {
        id: 'm2_4',
        senderId: 'b2',
        senderName: 'Maison Oro',
        text: 'Perfect, the sterling silver Brutalist Ring is ready for pickup.',
        timestamp: '4:02 PM'
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'message',
    title: 'New Message',
    body: 'Atelier Noir: "Yes, we have the trench coat in Charcoal Size M..."',
    timestamp: '5m ago',
    isUnread: true,
    boutiqueId: 'b1',
    boutiqueName: 'Atelier Noir',
    boutiqueLogo: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'n2',
    type: 'new_stock',
    title: 'New Arrival',
    body: 'Saison Atelier added "Double-Breasted Wool Blazer" to their storefront.',
    timestamp: '2h ago',
    isUnread: true,
    boutiqueId: 'b4',
    boutiqueName: 'Saison Atelier',
    boutiqueLogo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200&h=200',
    productId: 'p6',
    productImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=100&h=150'
  }
];

// Display categories for the home feed & discover categories grid
export const CATEGORIES = [
  'All',
  "Women's Fashion",
  "Men's Fashion",
  'Shoes',
  'Handbags',
  'Accessories',
  'Kids',
  'Unisex'
];

export const INTERESTS = [
  'Minimalism',
  'Avant-Garde',
  'Brutalist Jewelry',
  'French Tailoring',
  'Slow Fashion',
  'Heavy Knitwear',
  'Linen & Silk',
  'Vintage Archival',
  'Leather Goods'
];
