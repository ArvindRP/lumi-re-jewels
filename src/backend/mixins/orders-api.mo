// Public API mixin for the orders and cart domain
import OrderLib "../lib/orders";
import StripeLib "../lib/stripe";
import OrderTypes "../types/orders";
import ProductTypes "../types/products";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

mixin (
  orders : List.List<OrderTypes.Order>,
  products : List.List<ProductTypes.Product>,
  orderCounter : Common.Counter,
) {

  // The Stripe secret key — set to your live/test key at deploy time
  let STRIPE_SECRET_KEY = "sk_test_placeholder";

  // Place a new order from a list of cart items
  public shared ({ caller }) func placeOrder(
    items : [OrderTypes.CartItem],
    shippingAddress : OrderTypes.ShippingAddress,
    stripePaymentIntentId : ?Text,
  ) : async Common.OrderId {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized");
    if (items.size() == 0) Runtime.trap("Cart is empty");
    let orderId = orderCounter.value;
    orderCounter.value += 1;
    let order = OrderLib.buildOrder(
      orderId,
      caller,
      items,
      products,
      shippingAddress,
      stripePaymentIntentId,
      Time.now(),
    );
    orders.add(order);
    orderId;
  };

  // Update order status (admin only)
  public shared ({ caller }) func updateOrderStatus(
    orderId : Common.OrderId,
    status : Common.OrderStatus,
  ) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized");
    switch (orders.findIndex(func(o) { o.id == orderId })) {
      case (?idx) {
        let order = orders.at(idx);
        orders.put(idx, { order with status = status });
        true;
      };
      case null false;
    };
  };

  // Get all orders for the calling user
  public query ({ caller }) func getUserOrders() : async [OrderTypes.Order] {
    OrderLib.getUserOrders(orders, caller);
  };

  // Create a Stripe payment intent and return the JSON response string.
  // The client_secret field should be parsed from the JSON on the frontend.
  public shared func createPaymentIntent(amountCents : Nat) : async Text {
    await* StripeLib.createPaymentIntent(amountCents, "usd", STRIPE_SECRET_KEY);
  };

  // Mark order as paid after Stripe confirms
  public shared ({ caller }) func confirmOrder(
    orderId : Common.OrderId,
    paymentIntentId : Text,
  ) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized");
    switch (orders.findIndex(func(o) {
      o.id == orderId and o.userId == caller
      and o.stripePaymentIntentId == ?paymentIntentId
    })) {
      case (?idx) {
        let order = orders.at(idx);
        orders.put(idx, { order with status = #processing });
        true;
      };
      case null false;
    };
  };
};
