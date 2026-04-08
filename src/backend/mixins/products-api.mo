// Public API mixin for the products domain
import ProductLib "../lib/products";
import ProductTypes "../types/products";
import Common "../types/common";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

mixin (
  products : List.List<ProductTypes.Product>,
  state : Common.ProductsState,
) {

  // ── Seed products on first deploy ─────────────────────────────────────────
  // Called once at canister init time — actor init block runs before any message.
  // We use a regular (non-query) init pattern via a lazy flag checked on updates.
  // For queries, data is already available if seed happened during an update.

  // Seed is triggered on the first update call that finds seeded=false.
  func seedIfNeeded() {
    if (not state.seeded) {
      let nextId = ProductLib.seedProducts(products, state.nextProductId);
      state.nextProductId := nextId;
      state.seeded := true;
    };
  };

  // ── Queries ──────────────────────────────────────────────────────────────

  public query func getProducts(filter : ?ProductTypes.ProductFilter) : async [ProductTypes.Product] {
    switch (filter) {
      case (?f) ProductLib.filterProducts(products, f);
      case null products.toArray();
    };
  };

  public query func getProduct(id : Common.ProductId) : async ?ProductTypes.Product {
    products.find(func(p) { p.id == id });
  };

  public query func getFeaturedProducts() : async [ProductTypes.Product] {
    ProductLib.getFeatured(products);
  };

  public query func getNewArrivals() : async [ProductTypes.Product] {
    ProductLib.getNewArrivals(products);
  };

  public query func searchProducts(term : Text) : async [ProductTypes.Product] {
    ProductLib.searchProducts(products, term);
  };

  public query func getCollections() : async [Text] {
    ProductLib.getCollections(products);
  };

  // ── Seed trigger (called once by a privileged bootstrap call) ─────────────
  // This allows the initial product seed to be triggered from the frontend
  // or automatically via the first admin action.
  public shared func seedCatalogue() : async () {
    seedIfNeeded();
  };

  // ── Updates (admin only — any authenticated principal) ───────────────────

  public shared ({ caller }) func addProduct(
    name : Text,
    description : Text,
    price : Nat,
    category : Common.Category,
    metal : Common.Metal,
    gemstone : Common.Gemstone,
    occasion : Common.Occasion,
    imageUrls : [Text],
    stock : Nat,
    isFeatured : Bool,
    isNew : Bool,
    collectionName : Text,
    materials : [Text],
    careInstructions : Text,
  ) : async Common.ProductId {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized");
    seedIfNeeded();
    let id = state.nextProductId;
    state.nextProductId += 1;
    products.add({
      id;
      name;
      description;
      price;
      category;
      metal;
      gemstone;
      occasion;
      imageUrls;
      stock;
      rating = 0.0;
      reviewCount = 0;
      isFeatured;
      isNew;
      collectionName;
      materials;
      careInstructions;
    });
    id;
  };

  public shared ({ caller }) func updateProduct(product : ProductTypes.Product) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized");
    switch (products.findIndex(func(p) { p.id == product.id })) {
      case (?idx) { products.put(idx, product); true };
      case null false;
    };
  };

  public shared ({ caller }) func removeProduct(id : Common.ProductId) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized");
    switch (products.findIndex(func(p) { p.id == id })) {
      case (?idx) {
        let last = products.size() - 1;
        if (idx != last) {
          let lastItem = products.at(last);
          products.put(idx, lastItem);
        };
        ignore products.removeLast();
        true;
      };
      case null false;
    };
  };
};
