import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Review {
    id: ReviewId;
    userName: string;
    userId: UserId;
    createdAt: Timestamp;
    productId: ProductId;
    comment: string;
    rating: bigint;
}
export interface UserProfile {
    principal: UserId;
    name: string;
    createdAt: Timestamp;
    email: string;
    preferences: UserPreferences;
}
export interface UserPreferences {
    preferredMetals: Array<Metal>;
    preferredGemstones: Array<Gemstone>;
    preferredOccasions: Array<Occasion>;
}
export type Timestamp = bigint;
export interface ShippingAddress {
    zip: string;
    street: string;
    country: string;
    city: string;
    fullName: string;
    state: string;
}
export interface OrderItem {
    size?: string;
    productId: ProductId;
    productName: string;
    quantity: bigint;
    metalVariant?: Metal;
    unitPrice: bigint;
}
export interface Order {
    id: OrderId;
    status: OrderStatus;
    total: bigint;
    userId: UserId;
    createdAt: Timestamp;
    shippingAddress: ShippingAddress;
    stripePaymentIntentId?: string;
    items: Array<OrderItem>;
}
export interface ProductFilter {
    metal?: Metal;
    maxPrice?: bigint;
    gemstone?: Gemstone;
    isFeatured?: boolean;
    occasion?: Occasion;
    category?: Category;
    minPrice?: bigint;
    isNew?: boolean;
    collectionName?: string;
}
export type UserId = Principal;
export type ReviewId = bigint;
export type ProductId = bigint;
export interface CartItem {
    size?: string;
    productId: ProductId;
    quantity: bigint;
    metalVariant?: Metal;
}
export interface Product {
    id: ProductId;
    metal: Metal;
    imageUrls: Array<string>;
    name: string;
    description: string;
    stock: bigint;
    gemstone: Gemstone;
    isFeatured: boolean;
    occasion: Occasion;
    materials: Array<string>;
    category: Category;
    rating: number;
    isNew: boolean;
    price: bigint;
    reviewCount: bigint;
    careInstructions: string;
    collectionName: string;
}
export type OrderId = bigint;
export enum Category {
    earring = "earring",
    ring = "ring",
    necklace = "necklace",
    bracelet = "bracelet"
}
export enum Gemstone {
    none = "none",
    ruby = "ruby",
    diamond = "diamond",
    emerald = "emerald",
    sapphire = "sapphire"
}
export enum Metal {
    gold = "gold",
    platinum = "platinum",
    silver = "silver",
    roseGold = "roseGold"
}
export enum Occasion {
    everyday = "everyday",
    gift = "gift",
    wedding = "wedding",
    luxury = "luxury"
}
export enum OrderStatus {
    shipped = "shipped",
    cancelled = "cancelled",
    pending = "pending",
    delivered = "delivered",
    processing = "processing"
}
export interface backendInterface {
    addProduct(name: string, description: string, price: bigint, category: Category, metal: Metal, gemstone: Gemstone, occasion: Occasion, imageUrls: Array<string>, stock: bigint, isFeatured: boolean, isNew: boolean, collectionName: string, materials: Array<string>, careInstructions: string): Promise<ProductId>;
    addReview(productId: ProductId, rating: bigint, comment: string): Promise<ReviewId>;
    addToWishlist(productId: ProductId): Promise<boolean>;
    confirmOrder(orderId: OrderId, paymentIntentId: string): Promise<boolean>;
    createPaymentIntent(amountCents: bigint): Promise<string>;
    getCollections(): Promise<Array<string>>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getNewArrivals(): Promise<Array<Product>>;
    getProduct(id: ProductId): Promise<Product | null>;
    getProductReviews(productId: ProductId): Promise<Array<Review>>;
    getProducts(filter: ProductFilter | null): Promise<Array<Product>>;
    getUserOrders(): Promise<Array<Order>>;
    getUserProfile(): Promise<UserProfile>;
    getWishlist(): Promise<Array<ProductId>>;
    placeOrder(items: Array<CartItem>, shippingAddress: ShippingAddress, stripePaymentIntentId: string | null): Promise<OrderId>;
    removeFromWishlist(productId: ProductId): Promise<boolean>;
    removeProduct(id: ProductId): Promise<boolean>;
    searchProducts(term: string): Promise<Array<Product>>;
    seedCatalogue(): Promise<void>;
    updateOrderStatus(orderId: OrderId, status: OrderStatus): Promise<boolean>;
    updateProduct(product: Product): Promise<boolean>;
    updateUserProfile(name: string, email: string, preferences: UserPreferences): Promise<boolean>;
}
