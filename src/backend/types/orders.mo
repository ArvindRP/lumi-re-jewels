// Order and cart domain types
import Common "common";

module {
  public type CartItem = {
    productId : Common.ProductId;
    quantity : Nat;
    metalVariant : ?Common.Metal;
    size : ?Text;
  };

  public type ShippingAddress = {
    fullName : Text;
    street : Text;
    city : Text;
    state : Text;
    zip : Text;
    country : Text;
  };

  public type OrderItem = {
    productId : Common.ProductId;
    productName : Text;
    quantity : Nat;
    unitPrice : Nat; // in cents
    metalVariant : ?Common.Metal;
    size : ?Text;
  };

  public type Order = {
    id : Common.OrderId;
    userId : Common.UserId;
    items : [OrderItem];
    total : Nat; // in cents
    status : Common.OrderStatus;
    shippingAddress : ShippingAddress;
    createdAt : Common.Timestamp;
    stripePaymentIntentId : ?Text;
  };
};
