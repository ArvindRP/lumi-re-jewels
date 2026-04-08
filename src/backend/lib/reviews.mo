// Review domain logic — stateless module
import ReviewTypes "../types/reviews";
import Common "../types/common";
import List "mo:core/List";

module {
  // Build a new Review record
  public func newReview(
    id : Common.ReviewId,
    productId : Common.ProductId,
    userId : Common.UserId,
    userName : Text,
    rating : Nat,
    comment : Text,
    now : Common.Timestamp,
  ) : ReviewTypes.Review {
    { id; productId; userId; userName; rating; comment; createdAt = now };
  };

  // Return reviews for a specific product
  public func getProductReviews(reviews : List.List<ReviewTypes.Review>, productId : Common.ProductId) : [ReviewTypes.Review] {
    reviews.values().filter(func(r) { r.productId == productId }).toArray();
  };
};
