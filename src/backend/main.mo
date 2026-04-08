// Jewellery e-commerce canister — composition root
// Delegates all logic to domain mixins; no business logic here.
import List "mo:core/List";
import Map "mo:core/Map";
import Set "mo:core/Set";

import ProductTypes "types/products";
import OrderTypes "types/orders";
import UserTypes "types/users";
import ReviewTypes "types/reviews";
import Common "types/common";

import ProductsApi "mixins/products-api";
import OrdersApi "mixins/orders-api";
import UsersApi "mixins/users-api";
import ReviewsApi "mixins/reviews-api";

actor {
  // ── Products state ────────────────────────────────────────────────────────
  let products = List.empty<ProductTypes.Product>();
  let productsState : Common.ProductsState = { var nextProductId = 1; var seeded = false };

  // ── Orders state ──────────────────────────────────────────────────────────
  let orders = List.empty<OrderTypes.Order>();
  let orderCounter : Common.Counter = { var value = 1 };

  // ── Users / wishlist state ────────────────────────────────────────────────
  let profiles = Map.empty<Common.UserId, UserTypes.UserProfile>();
  let wishlists = Map.empty<Common.UserId, Set.Set<Common.ProductId>>();

  // ── Reviews state ─────────────────────────────────────────────────────────
  let reviews = List.empty<ReviewTypes.Review>();
  let reviewCounter : Common.Counter = { var value = 1 };

  // ── Mixin inclusions ──────────────────────────────────────────────────────
  include ProductsApi(products, productsState);
  include OrdersApi(orders, products, orderCounter);
  include UsersApi(profiles, wishlists);
  include ReviewsApi(reviews, reviewCounter, products);
};
