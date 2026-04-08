import { Layout } from "@/components/layout/Layout";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { Suspense, lazy } from "react";

// Lazy-loaded pages
const HomePage = lazy(() =>
  import("@/pages/Home").then((m) => ({ default: m.HomePage })),
);
const ShopPage = lazy(() =>
  import("@/pages/Shop").then((m) => ({ default: m.ShopPage })),
);
const ProductDetailPage = lazy(() =>
  import("@/pages/ProductDetail").then((m) => ({
    default: m.ProductDetailPage,
  })),
);
const CartPage = lazy(() =>
  import("@/pages/Cart").then((m) => ({ default: m.CartPage })),
);
const CheckoutPage = lazy(() =>
  import("@/pages/Checkout").then((m) => ({ default: m.CheckoutPage })),
);
const AccountPage = lazy(() =>
  import("@/pages/Account").then((m) => ({ default: m.AccountPage })),
);
const AboutPage = lazy(() =>
  import("@/pages/About").then((m) => ({ default: m.AboutPage })),
);
const OrderConfirmationPage = lazy(() =>
  import("@/pages/OrderConfirmation").then((m) => ({
    default: m.OrderConfirmationPage,
  })),
);

function PageLoader() {
  return (
    <Layout>
      <div className="container max-w-7xl mx-auto px-6 py-20">
        <LoadingSkeleton variant="product-grid" count={8} />
      </div>
    </Layout>
  );
}

// Route definitions
const rootRoute = createRootRoute();

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

// Shop search param types
export interface ShopSearch {
  category?: string;
  metal?: string;
  gemstone?: string;
  occasion?: string;
  priceKey?: string;
  sort?: string;
  search?: string;
}

const shopRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shop",
  validateSearch: (raw: Record<string, unknown>): ShopSearch => {
    const result: ShopSearch = {};
    if (raw.category) result.category = String(raw.category);
    if (raw.metal) result.metal = String(raw.metal);
    if (raw.gemstone) result.gemstone = String(raw.gemstone);
    if (raw.occasion) result.occasion = String(raw.occasion);
    if (raw.priceKey) result.priceKey = String(raw.priceKey);
    if (raw.sort) result.sort = String(raw.sort);
    if (raw.search) result.search = String(raw.search);
    return result;
  },
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ShopPage />
    </Suspense>
  ),
});

const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shop/$productId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProductDetailPage />
    </Suspense>
  ),
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CartPage />
    </Suspense>
  ),
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CheckoutPage />
    </Suspense>
  ),
});

const accountRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AccountPage />
    </Suspense>
  ),
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AboutPage />
    </Suspense>
  ),
});

const orderConfirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/order-confirmation",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <OrderConfirmationPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  shopRoute,
  productDetailRoute,
  cartRoute,
  checkoutRoute,
  accountRoute,
  aboutRoute,
  orderConfirmationRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
