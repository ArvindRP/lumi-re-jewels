// Order domain logic — stateless module
import OrderTypes "../types/orders";
import ProductTypes "../types/products";
import Common "../types/common";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

module {
  // Build an Order from cart items and product catalogue.
  // Validates items exist and are in stock, deducts stock, returns Order.
  public func buildOrder(
    orderId : Common.OrderId,
    userId : Common.UserId,
    items : [OrderTypes.CartItem],
    products : List.List<ProductTypes.Product>,
    shipping : OrderTypes.ShippingAddress,
    paymentIntentId : ?Text,
    now : Common.Timestamp,
  ) : OrderTypes.Order {
    // First validate all items and compute total
    var total : Nat = 0;
    let orderItems = items.map(func(item : OrderTypes.CartItem) : OrderTypes.OrderItem {
      let product = switch (products.find(func(p) { p.id == item.productId })) {
        case (?p) p;
        case null Runtime.trap("Product not found: " # item.productId.toText());
      };
      if (product.stock < item.quantity) {
        Runtime.trap("Insufficient stock for: " # product.name);
      };
      total += product.price * item.quantity;
      {
        productId = item.productId;
        productName = product.name;
        quantity = item.quantity;
        unitPrice = product.price;
        metalVariant = item.metalVariant;
        size = item.size;
      };
    });

    // Deduct stock for each item
    for (item in items.values()) {
      products.mapInPlace(func(p) {
        if (p.id == item.productId) {
          { p with stock = p.stock - item.quantity };
        } else { p };
      });
    };

    {
      id = orderId;
      userId = userId;
      items = orderItems;
      total = total;
      status = #pending;
      shippingAddress = shipping;
      createdAt = now;
      stripePaymentIntentId = paymentIntentId;
    };
  };

  // Filter orders for a specific user
  public func getUserOrders(orders : List.List<OrderTypes.Order>, userId : Common.UserId) : [OrderTypes.Order] {
    orders.values().filter(func(o) { o.userId == userId }).toArray();
  };
};
