import { COMPANY_INFO, IMAGES } from './company';

export type ProductCategory =
  | 'Scarves'
  | 'Jute Bags'
  | 'Beach Mats'
  | 'Scrunchies'
  | 'Bandanas'
  | 'Beach Wear';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Scarves',
  'Jute Bags',
  'Beach Mats',
  'Scrunchies',
  'Bandanas',
  'Beach Wear',
];

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  fabricNote: string;
  dimensionNote?: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
  featured?: boolean;
}

export function buildProductDeepLink(product: ProductItem): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://www.rudraoverseas.net';
  return `${origin}/products?category=${encodeURIComponent(product.category)}&product=${encodeURIComponent(product.id)}`;
}

export function buildWhatsAppEnquiryUrl(target: string | ProductItem): string {
  if (typeof target === 'string') {
    const message = `Hello Rudra Overseas, I would like to enquire about ${target}. Please share export specifications, fabric options, and minimum order details.`;
    return `https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  const productUrl = buildProductDeepLink(target);
  const message = `Hello Rudra Overseas, I liked this product and would like to enquire directly:\n\nProduct: ${target.name}\nCategory: ${target.category}\nProduct Link: ${productUrl}`;
  return `https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(): string {
  const message =
    'Hello Rudra Overseas, I would like to discuss a trade or bespoke textile manufacturing enquiry.';
  return `https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS: ProductItem[] = [
  // 1. SCARVES
  {
    id: 'scarves-style-01',
    name: 'Scarf — Style 01',
    category: 'Scarves',
    description: 'Signature woven scarf from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Scarve1.jpeg',
    fallbackImage: IMAGES.scarvesApparel,
    imageAlt: 'Rudra Overseas Scarf Style 01',
    featured: true,
  },
  {
    id: 'scarves-style-02',
    name: 'Scarf — Style 02',
    category: 'Scarves',
    description: 'Signature artisan scarf from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Scarve2.jpeg',
    fallbackImage: IMAGES.blockBatikPrint,
    imageAlt: 'Rudra Overseas Scarf Style 02',
  },
  {
    id: 'scarves-style-03',
    name: 'Scarf — Style 03',
    category: 'Scarves',
    description: 'Signature draped scarf from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Scrave3.jpeg',
    fallbackImage: IMAGES.scarvesApparel,
    imageAlt: 'Rudra Overseas Scarf Style 03',
  },
  {
    id: 'scarves-style-04',
    name: 'Scarf — Style 04',
    category: 'Scarves',
    description: 'Signature heritage scarf from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/scarve4.jpeg',
    fallbackImage: IMAGES.feelDifference,
    imageAlt: 'Rudra Overseas Scarf Style 04',
  },

  // 2. JUTE BAGS
  {
    id: 'jute-bags-style-01',
    name: 'Jute Bag — Style 01',
    category: 'Jute Bags',
    description: 'Signature Bengal jute bag from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Jute_bag1.jpeg',
    fallbackImage: IMAGES.juteCanvasBags,
    imageAlt: 'Rudra Overseas Jute Bag Style 01',
    featured: true,
  },
  {
    id: 'jute-bags-style-02',
    name: 'Jute Bag — Style 02',
    category: 'Jute Bags',
    description: 'Signature Bengal jute bag from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Jute_bag2.jpeg',
    fallbackImage: IMAGES.juteCanvasBags,
    imageAlt: 'Rudra Overseas Jute Bag Style 02',
  },
  {
    id: 'jute-bags-style-03',
    name: 'Jute Bag — Style 03',
    category: 'Jute Bags',
    description: 'Signature Bengal jute bag from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Jute_bag3.jpeg',
    fallbackImage: IMAGES.embroideryLoom,
    imageAlt: 'Rudra Overseas Jute Bag Style 03',
  },
  {
    id: 'jute-bags-style-04',
    name: 'Jute Bag — Style 04',
    category: 'Jute Bags',
    description: 'Signature Bengal jute bag from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Jute_bag4.jpeg',
    fallbackImage: IMAGES.juteCanvasBags,
    imageAlt: 'Rudra Overseas Jute Bag Style 04',
  },

  // 3. BEACH MATS
  {
    id: 'beach-mats-style-01',
    name: 'Beach Mat — Style 01',
    category: 'Beach Mats',
    description: 'Signature woven beach mat from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Beach_mat1.jpeg',
    fallbackImage: IMAGES.juteCanvasBags,
    imageAlt: 'Rudra Overseas Beach Mat Style 01',
    featured: true,
  },
  {
    id: 'beach-mats-style-02',
    name: 'Beach Mat — Style 02',
    category: 'Beach Mats',
    description: 'Signature woven beach mat from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Beach_mat2.jpeg',
    fallbackImage: IMAGES.feelDifference,
    imageAlt: 'Rudra Overseas Beach Mat Style 02',
  },
  {
    id: 'beach-mats-style-03',
    name: 'Beach Mat — Style 03',
    category: 'Beach Mats',
    description: 'Signature woven beach mat from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Beach_mat3.jpeg',
    fallbackImage: IMAGES.juteCanvasBags,
    imageAlt: 'Rudra Overseas Beach Mat Style 03',
  },
  {
    id: 'beach-mats-style-04',
    name: 'Beach Mat — Style 04',
    category: 'Beach Mats',
    description: 'Signature woven beach mat from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Beach_mat4.jpeg',
    fallbackImage: IMAGES.juteCanvasBags,
    imageAlt: 'Rudra Overseas Beach Mat Style 04',
  },

  // 4. SCRUNCHIES
  {
    id: 'scrunchies-style-01',
    name: 'Scrunchie — Style 01',
    category: 'Scrunchies',
    description: 'Signature textile scrunchie from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Scrunchy1.jpeg',
    fallbackImage: IMAGES.accessoriesMenswear,
    imageAlt: 'Rudra Overseas Scrunchie Style 01',
    featured: true,
  },
  {
    id: 'scrunchies-style-02',
    name: 'Scrunchie — Style 02',
    category: 'Scrunchies',
    description: 'Signature textile scrunchie from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Scrunchy2.jpeg',
    fallbackImage: IMAGES.accessoriesMenswear,
    imageAlt: 'Rudra Overseas Scrunchie Style 02',
  },
  {
    id: 'scrunchies-style-03',
    name: 'Scrunchie — Style 03',
    category: 'Scrunchies',
    description: 'Signature textile scrunchie from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Scrunchy3.jpeg',
    fallbackImage: IMAGES.scarvesApparel,
    imageAlt: 'Rudra Overseas Scrunchie Style 03',
  },
  {
    id: 'scrunchies-style-04',
    name: 'Scrunchie — Style 04',
    category: 'Scrunchies',
    description: 'Signature textile scrunchie from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Scrunchy4.jpeg',
    fallbackImage: IMAGES.accessoriesMenswear,
    imageAlt: 'Rudra Overseas Scrunchie Style 04',
  },

  // 5. BANDANAS
  {
    id: 'bandanas-style-01',
    name: 'Bandana — Style 01',
    category: 'Bandanas',
    description: 'Signature artisan bandana from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    dimensionNote: '70/70, 100/100',
    image: '/src/assets/images/Shawl1.jpeg',
    fallbackImage: IMAGES.feelDifference,
    imageAlt: 'Rudra Overseas Bandana Style 01',
    featured: true,
  },
  {
    id: 'bandanas-style-02',
    name: 'Bandana — Style 02',
    category: 'Bandanas',
    description: 'Signature artisan bandana from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    dimensionNote: '70/70, 100/100',
    image: '/src/assets/images/shawl2.jpeg',
    fallbackImage: IMAGES.embroideryLoom,
    imageAlt: 'Rudra Overseas Bandana Style 02',
  },
  {
    id: 'bandanas-style-03',
    name: 'Bandana — Style 03',
    category: 'Bandanas',
    description: 'Signature artisan bandana from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    dimensionNote: '70/70, 100/100',
    image: '/src/assets/images/Shawl3.jpeg',
    fallbackImage: IMAGES.heroAtelier,
    imageAlt: 'Rudra Overseas Bandana Style 03',
  },
  {
    id: 'bandanas-style-04',
    name: 'Bandana — Style 04',
    category: 'Bandanas',
    description: 'Signature artisan bandana from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    dimensionNote: '70/70, 100/100',
    image: '/src/assets/images/Shawl4.jpeg',
    fallbackImage: IMAGES.feelDifference,
    imageAlt: 'Rudra Overseas Bandana Style 04',
  },

  // 6. BEACH WEAR
  {
    id: 'beach-wear-style-01',
    name: 'Beach Wear — Style 01',
    category: 'Beach Wear',
    description: 'Signature beach wear from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Beach_wear1.png',
    fallbackImage: IMAGES.scarvesApparel,
    imageAlt: 'Rudra Overseas Beach Wear Style 01',
    featured: true,
  },
  {
    id: 'beach-wear-style-02',
    name: 'Beach Wear — Style 02',
    category: 'Beach Wear',
    description: 'Signature beach wear from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Beach_wear2.png',
    fallbackImage: IMAGES.scarvesApparel,
    imageAlt: 'Rudra Overseas Beach Wear Style 02',
  },
  {
    id: 'beach-wear-style-03',
    name: 'Beach Wear — Style 03',
    category: 'Beach Wear',
    description: 'Signature beach wear from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Beach_wear3.png',
    fallbackImage: IMAGES.feelDifference,
    imageAlt: 'Rudra Overseas Beach Wear Style 03',
  },
  {
    id: 'beach-wear-style-04',
    name: 'Beach Wear — Style 04',
    category: 'Beach Wear',
    description: 'Signature beach wear from Rudra Overseas.',
    fabricNote: '100% AZO & PCP Free',
    image: '/src/assets/images/Beach_wear4.png',
    fallbackImage: IMAGES.scarvesApparel,
    imageAlt: 'Rudra Overseas Beach Wear Style 04',
  },
];
