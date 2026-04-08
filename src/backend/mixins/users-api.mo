// Public API mixin for users and wishlist domain
import UserLib "../lib/users";
import UserTypes "../types/users";
import Common "../types/common";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

mixin (
  profiles : Map.Map<Common.UserId, UserTypes.UserProfile>,
  wishlists : Map.Map<Common.UserId, Set.Set<Common.ProductId>>,
) {

  // Get or create profile for the calling user
  public shared ({ caller }) func getUserProfile() : async UserTypes.UserProfile {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized");
    switch (profiles.get(caller)) {
      case (?p) p;
      case null {
        let profile = UserLib.newProfile(caller, Time.now());
        profiles.add(caller, profile);
        profile;
      };
    };
  };

  // Update profile for the calling user
  public shared ({ caller }) func updateUserProfile(
    name : Text,
    email : Text,
    preferences : UserTypes.UserPreferences,
  ) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized");
    let existing = switch (profiles.get(caller)) {
      case (?p) p;
      case null UserLib.newProfile(caller, Time.now());
    };
    profiles.add(caller, { existing with name = name; email = email; preferences = preferences });
    true;
  };

  // Add to wishlist
  public shared ({ caller }) func addToWishlist(productId : Common.ProductId) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized");
    let wishlist = switch (wishlists.get(caller)) {
      case (?w) w;
      case null {
        let w = Set.empty<Common.ProductId>();
        wishlists.add(caller, w);
        w;
      };
    };
    UserLib.addToWishlist(wishlist, productId);
    true;
  };

  // Remove from wishlist
  public shared ({ caller }) func removeFromWishlist(productId : Common.ProductId) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized");
    switch (wishlists.get(caller)) {
      case (?wishlist) { UserLib.removeFromWishlist(wishlist, productId); true };
      case null false;
    };
  };

  // Get wishlist for caller
  public query ({ caller }) func getWishlist() : async [Common.ProductId] {
    switch (wishlists.get(caller)) {
      case (?wishlist) wishlist.toArray();
      case null [];
    };
  };
};
