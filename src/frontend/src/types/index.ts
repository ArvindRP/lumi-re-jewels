// Core product and commerce types for AETHERIA

export type MetalType =
  | "Yellow Gold"
  | "White Gold"
  | "Rose Gold"
  | "Platinum"
  | "Silver";
export type GemstoneType =
  | "Diamond"
  | "Sapphire"
  | "Emerald"
  | "Ruby"
  | "Pearl"
  | "Amethyst"
  | "None";
export type JewelleryCategory =
  | "Ring"
  | "Necklace"
  | "Earrings"
  | "Bracelet"
  | "Pendant"
  | "Brooch";
export type OccasionType =
  | "Everyday"
  | "Wedding"
  | "Engagement"
  | "Anniversary"
  | "Gift"
  | "Statement";

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  comparePrice?: number;
  images: string[];
  category: JewelleryCategory;
  metal: MetalType;
  gemstone: GemstoneType;
  occasion: OccasionType[];
  collection: string;
  isFeatured: boolean;
  isNew: boolean;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  weight?: string;
  dimensions?: string;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  total: number;
  itemCount: number;
}

export interface WishlistState {
  productIds: string[];
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  preferences: string[];
  avatarUrl?: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
  shippingAddress: ShippingAddress;
}

export interface ShippingAddress {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface ProductFilter {
  category?: JewelleryCategory;
  metal?: MetalType;
  gemstone?: GemstoneType;
  occasion?: OccasionType;
  minPrice?: number;
  maxPrice?: number;
  collection?: string;
  isNew?: boolean;
  search?: string;
}
