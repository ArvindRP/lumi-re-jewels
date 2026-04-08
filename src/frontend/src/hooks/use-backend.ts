import { mockProducts } from "@/data/products";
import type {
  Order,
  Product,
  ProductFilter,
  Review,
  UserProfile,
} from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// Since the backend interface is minimal at this stage, we use mock data
// with hooks structured to integrate with the real backend when bindgen is complete.

export function useProducts(filter?: ProductFilter) {
  return useQuery<Product[]>({
    queryKey: ["products", filter],
    queryFn: async () => {
      let products = [...mockProducts];
      if (filter?.category) {
        products = products.filter((p) => p.category === filter.category);
      }
      if (filter?.metal) {
        products = products.filter((p) => p.metal === filter.metal);
      }
      if (filter?.gemstone) {
        products = products.filter((p) => p.gemstone === filter.gemstone);
      }
      if (filter?.minPrice !== undefined) {
        products = products.filter((p) => p.price >= filter.minPrice!);
      }
      if (filter?.maxPrice !== undefined) {
        products = products.filter((p) => p.price <= filter.maxPrice!);
      }
      if (filter?.collection) {
        products = products.filter((p) => p.collection === filter.collection);
      }
      if (filter?.search) {
        const term = filter.search.toLowerCase();
        products = products.filter(
          (p) =>
            p.name.toLowerCase().includes(term) ||
            p.description.toLowerCase().includes(term) ||
            p.tags.some((t) => t.toLowerCase().includes(term)),
        );
      }
      return products;
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useProduct(id: string) {
  return useQuery<Product | null>({
    queryKey: ["product", id],
    queryFn: async () => mockProducts.find((p) => p.id === id) ?? null,
    enabled: !!id,
  });
}

export function useFeaturedProducts() {
  return useQuery<Product[]>({
    queryKey: ["products", "featured"],
    queryFn: async () => mockProducts.filter((p) => p.isFeatured),
    staleTime: 5 * 60 * 1000,
  });
}

export function useNewArrivals() {
  return useQuery<Product[]>({
    queryKey: ["products", "new"],
    queryFn: async () => mockProducts.filter((p) => p.isNew),
    staleTime: 5 * 60 * 1000,
  });
}

export function useCollections() {
  return useQuery<string[]>({
    queryKey: ["collections"],
    queryFn: async () => [...new Set(mockProducts.map((p) => p.collection))],
    staleTime: 10 * 60 * 1000,
  });
}

export function useProductReviews(productId: string) {
  return useQuery<Review[]>({
    queryKey: ["reviews", productId],
    queryFn: async (): Promise<Review[]> => [],
    enabled: !!productId,
  });
}

export function useUserProfile() {
  return useQuery<UserProfile | null>({
    queryKey: ["profile"],
    queryFn: async () => null,
  });
}

export function useUserOrders() {
  return useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => [],
  });
}

export function useAddReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: {
      productId: string;
      rating: number;
      comment: string;
    }) => {
      // Will call actor.addReview() when backend is ready
      return vars.productId;
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["reviews", vars.productId] });
    },
  });
}
