export type Category = 'men' | 'women' | 'accessories'
export type CategoryFilter = 'all' | Category

export type Product = {
  id: string
  title: string
  category: Category
  /** Set to a number (e.g. 599) to replace the ₹ [000] placeholder. */
  price: number | null
  /** Original MRP shown with strikethrough. Leave null to hide or show placeholder. */
  mrp: number | null
  showMrp: boolean
  optionLabel: 'Size' | 'Variant'
  options: string[]
  images?: string[]
  imageAltTexts?: string[]
  specifications?: {
    fabric?: string
    material?: string
    color?: string
    length?: string
    width?: string
    capacity?: string
    type?: string
    genericName?: string
    patternType?: string
    neck?: string
    sleeveLength?: string
    waistRise?: string
    waistClosure?: string
    wear?: string
  }
  badge?: string
}

export const STORE = {
  name: 'PHAYRON',
  email: 'PHAYRONCLOTHING@GMAIL.COM',
  announcement: 'Cash on Delivery Available',
  /** Country code + number, digits only, e.g. 919876543210 */
  whatsappNumber: '917339860678',
  whatsappDisplay: '+91 73398 60678',
  instagram: '@yourhandle',
  freeShippingThreshold: 499,
  /** Flat shipping fee below threshold. null shows the [₹XX] placeholder. */
  shippingFee: null as number | null,
  trackingLink: 'Paste courier tracking link here',
}

export const COUPONS: Record<string, number> = {
  FIRST10: 0.1,
}

export const CATEGORY_FILTERS: { value: CategoryFilter; label: string; navLabel: string }[] = [
  { value: 'all', label: 'All', navLabel: 'All Products' },
  { value: 'men', label: "Men's Wear", navLabel: "Men's Gym Wear" },
  { value: 'women', label: "Women's Wear", navLabel: "Women's Activewear" },
  { value: 'accessories', label: 'Accessories', navLabel: 'Gym Accessories' },
]

const COMPRESSION_TEE_GALLERY: Pick<Product, 'images' | 'imageAltTexts'> = {
  images: [
    '/products/mens-compression-tee-a1.webp',
    '/products/mens-compression-tee-a2.webp',
    '/products/mens-compression-tee-a4.webp',
    '/products/mens-compression-tee-a5.webp',
    '/products/mens-compression-tee-a3.webp',
  ],
  imageAltTexts: [
    "Front view of the men's black compression gym T-shirt with white graphic print",
    "Back view of the men's black compression gym T-shirt with purple and white skull graphic",
    'Model wearing the black compression gym T-shirt with white graphic, front view',
    'Model wearing the black compression gym T-shirt with purple and white skull graphic, back view',
    'Size chart showing S to XL shirt length and chest measurements in inches',
  ],
}

export const PRODUCTS: Product[] = [
  {
    id: 'mens-half-sleeve-tee',
    title: "Men's Full Sleeve Plain Round Neck T-Shirt",
    category: 'men',
    price: 299,
    mrp: 449,
    showMrp: true,
    optionLabel: 'Size',
    options: ['S', 'M', 'L', 'XL'],
    images: [
      '/products/mens-full-sleeve-plain-c1.webp',
      '/products/mens-full-sleeve-plain-c2.webp',
      '/products/mens-full-sleeve-plain-c3.webp',
      '/products/mens-full-sleeve-plain-c4.webp',
      '/products/mens-full-sleeve-plain-c5.webp',
    ],
    imageAltTexts: [
      "Front view of the men's black full sleeve round neck T-shirt",
      "Back view of the men's black full sleeve T-shirt",
      "Model wearing the men's black full sleeve T-shirt, front view",
      "Side close-up of the men's black full sleeve T-shirt on a model",
      "Model wearing the men's black full sleeve T-shirt, back view",
    ],
    specifications: {
      fabric: 'Polyester',
      color: 'Black',
      neck: 'Round neck',
      sleeveLength: 'Long sleeve',
    },
    badge: 'Bestseller',
  },
  {
    id: 'mens-full-sleeve-compression',
    title: "Men's Slim Fit Compression Gym T-Shirt",
    category: 'men',
    price: 399,
    mrp: 499,
    showMrp: true,
    optionLabel: 'Size',
    options: ['S', 'M', 'L', 'XL'],
    ...COMPRESSION_TEE_GALLERY,
    specifications: {
      fabric: 'Lycra',
      patternType: 'Graphic print',
      neck: 'Round neck',
      sleeveLength: 'Short sleeves',
    },
  },
  {
    id: 'custom-slot-2',
    title: "Men's Track Pant",
    category: 'men',
    price: 399,
    mrp: 499,
    showMrp: true,
    optionLabel: 'Size',
    options: ['26', '28', '30', '32', '34'],
    images: [
      '/products/mens-track-pant-b1.webp',
      '/products/mens-track-pant-b2.webp',
      '/products/mens-track-pant-b3.webp',
    ],
    specifications: {
      fabric: 'Polyester',
      color: 'Black',
      waistRise: 'Mid rise',
      waistClosure: 'Elastic waistband',
    },
  },
  {
    id: 'mens-printed-oversized-tee',
    title: "Men's Printed Oversized T-Shirt",
    category: 'men',
    price: 399,
    mrp: 499,
    showMrp: true,
    optionLabel: 'Size',
    options: ['M', 'L', 'XL'],
    images: [
      '/products/mens-oversized-tee-d1.webp',
      '/products/mens-oversized-tee-d2.webp',
      '/products/mens-oversized-tee-d3.webp',
      '/products/mens-oversized-tee-d4.webp',
      '/products/mens-oversized-tee-d5.webp',
    ],
    imageAltTexts: [
      "Front view of the men's white oversized T-shirt with blue chest text",
      "Back view of the men's white oversized T-shirt with blue Absolutely Sober print",
      "Model wearing the white oversized T-shirt, front view",
      "Model wearing the white oversized T-shirt, back view",
      'Close-up of the white fabric and blue printed graphic',
    ],
    specifications: {
      fabric: 'Cotton blend',
      patternType: 'Typography',
      neck: 'Round neck',
      sleeveLength: 'Short sleeves',
    },
  },
  {
    id: 'mens-slim-fit-compression-gym-tee-2',
    title: "Men's Printed Oversized T-Shirt Brown Premium",
    category: 'men',
    price: 399,
    mrp: 499,
    showMrp: true,
    optionLabel: 'Size',
    options: ['M', 'L', 'XL'],
    images: [
      '/products/mens-oversized-brown-e1.webp',
      '/products/mens-oversized-brown-e2.webp',
      '/products/mens-oversized-brown-e3.webp',
      '/products/mens-oversized-brown-e4.webp',
    ],
    imageAltTexts: [
      "Front view of the men's brown oversized T-shirt with Chicago Illinois print",
      "Back view of the men's brown oversized T-shirt",
      "Model wearing the brown oversized T-shirt, front view",
      "Model wearing the brown oversized T-shirt, back view",
    ],
    specifications: {
      fabric: 'Cotton blend',
      patternType: 'Typography',
      neck: 'Round neck',
      sleeveLength: 'Short sleeves',
    },
  },
  {
    id: 'mens-oversized-printed-white-tee',
    title: "Men's Printed Oversized T-Shirt White Graphic",
    category: 'men',
    price: 399,
    mrp: 499,
    showMrp: true,
    optionLabel: 'Size',
    options: ['S', 'M', 'L', 'XL'],
    images: [
      '/products/mens-oversized-printed-tee-1.webp',
      '/products/mens-oversized-printed-tee-2.webp',
      '/products/mens-oversized-printed-tee-3.webp',
      '/products/mens-oversized-printed-tee-4.webp',
    ],
    imageAltTexts: [
      "Front view of the men's white oversized T-shirt with Montera Plate chest print",
      "Back view of the men's white oversized T-shirt with bold black gothic graphic print",
      "Model wearing the white oversized T-shirt, front view",
      "Model wearing the white oversized T-shirt, back view",
    ],
    specifications: {
      fabric: 'Cotton blend',
      color: 'White',
      patternType: 'Typography',
      neck: 'Round neck',
      sleeveLength: 'Short sleeves',
    },
  },
  {
    id: 'mens-active-compression-gym-tee',
    title: "Men's Active Compression Gym | T-Shirt for Workout | Running | Sports",
    category: 'men',
    price: 399,
    mrp: 499,
    showMrp: true,
    optionLabel: 'Size',
    options: ['S', 'M', 'L', 'XL'],
    images: [
      '/products/mens-active-compression-1.webp',
      '/products/mens-active-compression-2.webp',
      '/products/mens-active-compression-3.webp',
      '/products/mens-active-compression-4.webp',
    ],
    imageAltTexts: [
      "Front view of the men's black and grey active compression gym T-shirt",
      "Back view of the men's black and grey active compression gym T-shirt",
      "Model wearing the men's black and grey active compression gym T-shirt, front view",
      "Model wearing the men's black and grey active compression gym T-shirt, back view",
    ],
    specifications: {
      fabric: 'Polyester',
      color: 'Black',
      neck: 'Round neck',
      sleeveLength: 'Long sleeve',
    },
  },
  {
    id: 'mens-white-compression-base-layer',
    title: "Men's Compression Shirt, Long Sleeve Gym t-shirt, Athletic Base Layer, Western Vastra Activewear",
    category: 'men',
    price: 399,
    mrp: 499,
    showMrp: true,
    optionLabel: 'Size',
    options: ['S', 'M', 'L', 'XL'],
    images: [
      '/products/mens-white-compression-1.webp',
      '/products/mens-white-compression-2.webp',
      '/products/mens-white-compression-3.webp',
      '/products/mens-white-compression-4.webp',
    ],
    imageAltTexts: [
      "Front view of the men's white long sleeve compression gym shirt with Disturbia print",
      "Back view of the men's white long sleeve compression gym shirt",
      "Model wearing the white long sleeve compression gym shirt, front view",
      "Model wearing the white long sleeve compression gym shirt, back view",
    ],
    specifications: {
      fabric: 'Polyester',
      color: 'White',
      neck: 'Round neck',
      sleeveLength: 'Long sleeve',
    },
  },
  {
    id: 'mens-spider-tshirt',
    title: "Men's Spider T-Shirt",
    category: 'men',
    price: 399,
    mrp: 499,
    showMrp: true,
    optionLabel: 'Size',
    options: ['S', 'M', 'L', 'XL'],
    images: [
      '/products/mens-spider-tshirt-1.webp',
      '/products/mens-spider-tshirt-2.webp',
      '/products/mens-spider-tshirt-3.webp',
      '/products/mens-spider-tshirt-4.webp',
    ],
    imageAltTexts: [
      "Front view of the men's black spider compression gym T-shirt",
      "Back view of the men's black spider compression gym T-shirt",
      "Model wearing the men's black spider compression gym T-shirt, front view",
      "Model wearing the men's black spider compression gym T-shirt, back view",
    ],
    specifications: {
      fabric: 'Lycra',
      patternType: 'Graphic print',
      neck: 'Round neck',
      sleeveLength: 'Short sleeves',
    },
  },
  {
    id: 'womens-workout-top',
    title: "Women's Ragnal Crop Top",
    category: 'women',
    price: 399,
    mrp: 499,
    showMrp: true,
    optionLabel: 'Size',
    options: ['S', 'M', 'L', 'XL'],
    images: [
      '/products/womens-ragnal-crop-top-a1.jpeg',
      '/products/womens-ragnal-crop-top-a2.jpeg',
      '/products/womens-ragnal-crop-top-a33.webp',
      '/products/womens-ragnal-crop-top-ll.webp',
    ],
    imageAltTexts: [
      "Front view of a gray women's Ragnal crop top with black raglan sleeves and HISTORY 1988 print",
      "Back view of the gray women's Ragnal crop top with black raglan sleeves",
      'Model wearing the gray and black HISTORY 1988 raglan top, front view',
      'Model wearing the gray and black raglan top, back view',
    ],
    specifications: {
      fabric: 'Cotton blend',
      patternType: 'Solid',
      neck: 'Round neck',
      sleeveLength: 'Full sleeves',
    },
  },
  {
    id: 'womens-high-waist-leggings',
    title: "Women's Compression Crop Top T-Shirt",
    category: 'women',
    price: 399,
    mrp: 499,
    showMrp: true,
    optionLabel: 'Size',
    options: ['S', 'M', 'L', 'XL'],
    images: [
      '/products/womens-compression-crop-top-b1.jpeg',
      '/products/womens-compression-crop-top-b2.jpeg',
      '/products/womens-compression-crop-top-bb1.webp',
      '/products/womens-compression-crop-top-bb2.webp',
    ],
    imageAltTexts: [
      "Front view of a black women's compression crop top with white piping and a pink chest graphic",
      "Back view of a black women's compression crop top with white piping and a large pink graphic",
      'Model wearing the black compression crop top with a pink chest graphic, front view',
      'Model wearing the black compression crop top with a pink graphic, back view',
    ],
    specifications: {
      fabric: 'Polyester',
      patternType: 'Printed',
      neck: 'Round neck',
      sleeveLength: 'Short sleeves',
    },
  },
  {
    id: 'womens-sports-bra',
    title: "Women's Bottom Wear",
    category: 'women',
    price: 399,
    mrp: 599,
    showMrp: true,
    optionLabel: 'Size',
    options: ['S', 'M', 'L', 'XL'],
    images: [
      '/products/womens-bottom-wear-b1.webp',
      '/products/womens-bottom-wear-b2.webp',
      '/products/womens-bottom-wear-b3.webp',
    ],
    specifications: {
      fabric: 'Cotton blend',
      waistRise: 'Mid rise',
      wear: 'Bottom wear',
    },
  },
  {
    id: 'home-workout-combo-pack-of-4',
    title: 'Home Workout combo (Pack of 4) I 2 Hand Strengthening Gripper I 1 Resistance Tube and 1 Gripper for Men & Women for Home & Gym exercise',
    category: 'accessories',
    price: 499,
    mrp: null,
    showMrp: false,
    optionLabel: 'Size',
    options: ['Free Size'],
    images: [
      '/products/home-workout-combo-1.webp',
      '/products/home-workout-combo-2.webp',
      '/products/home-workout-combo-3.webp',
      '/products/home-workout-combo-4.webp',
      '/products/home-workout-combo-5.webp',
      '/products/home-workout-combo-6.webp',
    ],
    imageAltTexts: [
      'Home Workout combo Pack of 4 with hand grippers, finger resistance bands, and resistance tube',
      'Blue adjustable hand strengthening gripper with counter',
      'Black 21LB finger resistance exerciser band',
      'Yellow foam handle hand gripper',
      'Grey 11LB finger resistance exerciser band',
      'Figure-8 resistance tube with foam handles',
    ],
    specifications: {
      material: 'Rubber',
      color: 'Multicolor',
      length: '15 cm',
      width: '15 cm',
    },
  },
  {
    id: 'gym-shaker-bottle',
    title: 'GYM Shakers for Protein Shake with 2 Storage Compartment for workout (Pack of 1)',
    category: 'accessories',
    price: 299,
    mrp: null,
    showMrp: false,
    optionLabel: 'Size',
    options: ['Free Size'],
    images: [
      '/products/gym-shaker-spider-1.webp',
      '/products/gym-shaker-spider-2.webp',
      '/products/gym-shaker-spider-3.webp',
    ],
    imageAltTexts: [
      'Black and red Spider Bottle protein shaker with 2 storage compartments',
      'Leak-proof seal demonstration of the gym shaker bottle',
      'Exploded view showing sealing cover, mixing ball, cup, and storage compartments',
    ],
    specifications: {
      capacity: '500ml',
      type: 'Shaker',
      material: 'PVC',
      genericName: 'Cycling Water Bottles & Shakers',
    },
  },
]

export const SIZES_FOR_EXCHANGE = ['S', 'M', 'L', 'XL']

export const RETURN_REASONS = [
  'Size too small/large',
  'Damaged item received',
  'Wrong item delivered',
  'Quality not as expected',
  'Other',
]

export const ORDER_STEPS = ['Order Placed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered']

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
  'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi',
  'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
]

export function formatPrice(value: number | null) {
  if (value === null) return '₹ 000'
  return `₹${value.toLocaleString('en-IN')}`
}

export function whatsappLink(message: string) {
  return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`
}
