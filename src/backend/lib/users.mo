// User domain logic — stateless module
import UserTypes "../types/users";
import Common "../types/common";
import Set "mo:core/Set";

module {
  // Create a default user profile for a new principal
  public func newProfile(principal : Common.UserId, now : Common.Timestamp) : UserTypes.UserProfile {
    {
      principal = principal;
      name = "";
      email = "";
      preferences = {
        preferredMetals = [];
        preferredGemstones = [];
        preferredOccasions = [];
      };
      createdAt = now;
    };
  };

  // Add a product to the wishlist set
  public func addToWishlist(wishlist : Set.Set<Common.ProductId>, productId : Common.ProductId) {
    wishlist.add(productId);
  };

  // Remove a product from the wishlist set
  public func removeFromWishlist(wishlist : Set.Set<Common.ProductId>, productId : Common.ProductId) {
    wishlist.remove(productId);
  };
};
