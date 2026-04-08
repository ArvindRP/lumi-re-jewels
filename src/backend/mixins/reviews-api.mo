// Public API mixin for the reviews domain
import ReviewLib "../lib/reviews";
import ProductLib "../lib/products";
import ReviewTypes "../types/reviews";
import ProductTypes "../types/products";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

mixin (
  reviews : List.List<ReviewTypes.Review>,
  reviewCounter : Common.Counter,
  products : List.List<ProductTypes.Product>,
) {

  // Get all reviews for a specific product
  public query func getProductReviews(productId : Common.ProductId) : async [ReviewTypes.Review] {
    ReviewLib.getProductReviews(reviews, productId);
  };

  // Add a review for a product
  public shared ({ caller }) func addReview(
    productId : Common.ProductId,
    rating : Nat,
    comment : Text,
  ) : async Common.ReviewId {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized");
    if (rating < 1 or rating > 5) Runtime.trap("Rating must be between 1 and 5");
    let reviewId = reviewCounter.value;
    reviewCounter.value += 1;
    let review = ReviewLib.newReview(
      reviewId,
      productId,
      caller,
      caller.toText(),
      rating,
      comment,
      Time.now(),
    );
    reviews.add(review);
    // Recalculate product rating average
    ProductLib.updateRating(products, productId, rating);
    reviewId;
  };
};
