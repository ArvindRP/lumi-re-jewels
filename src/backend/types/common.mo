// Common cross-cutting types shared across all domains
module {
  public type UserId = Principal;
  public type ProductId = Nat;
  public type OrderId = Nat;
  public type ReviewId = Nat;
  public type Timestamp = Int;

  // Mutable counter wrappers — used to share counter state with mixins
  public type Counter = { var value : Nat };
  public type ProductsState = { var nextProductId : Nat; var seeded : Bool };

  // Jewellery category variants
  public type Category = {
    #ring;
    #necklace;
    #bracelet;
    #earring;
  };

  // Metal type variants
  public type Metal = {
    #gold;
    #silver;
    #platinum;
    #roseGold;
  };

  // Gemstone variants
  public type Gemstone = {
    #diamond;
    #ruby;
    #emerald;
    #sapphire;
    #none;
  };

  // Occasion variants
  public type Occasion = {
    #wedding;
    #everyday;
    #gift;
    #luxury;
  };

  // Order status variants
  public type OrderStatus = {
    #pending;
    #processing;
    #shipped;
    #delivered;
    #cancelled;
  };
};
