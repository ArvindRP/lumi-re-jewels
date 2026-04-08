// Review domain types
import Common "common";

module {
  public type Review = {
    id : Common.ReviewId;
    productId : Common.ProductId;
    userId : Common.UserId;
    userName : Text;
    rating : Nat; // 1–5
    comment : Text;
    createdAt : Common.Timestamp;
  };
};
