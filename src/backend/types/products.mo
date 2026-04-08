// Product domain types
import Common "common";

module {
  public type Product = {
    id : Common.ProductId;
    name : Text;
    description : Text;
    price : Nat; // in cents
    category : Common.Category;
    metal : Common.Metal;
    gemstone : Common.Gemstone;
    occasion : Common.Occasion;
    imageUrls : [Text];
    stock : Nat;
    rating : Float;
    reviewCount : Nat;
    isFeatured : Bool;
    isNew : Bool;
    collectionName : Text;
    materials : [Text];
    careInstructions : Text;
  };

  // Filters for querying products
  public type ProductFilter = {
    category : ?Common.Category;
    metal : ?Common.Metal;
    gemstone : ?Common.Gemstone;
    occasion : ?Common.Occasion;
    minPrice : ?Nat;
    maxPrice : ?Nat;
    collectionName : ?Text;
    isFeatured : ?Bool;
    isNew : ?Bool;
  };
};
