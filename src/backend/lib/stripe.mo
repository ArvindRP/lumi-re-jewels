// Stripe payment domain logic — HTTP outcall to Stripe API via IC management canister
module {
  // IC management canister HTTP outcall types (minimal subset)
  type HttpHeader = { name : Text; value : Text };

  type HttpResponsePayload = {
    status : Nat;
    headers : [HttpHeader];
    body : Blob;
  };

  type HttpRequestArgs = {
    url : Text;
    max_response_bytes : ?Nat64;
    headers : [HttpHeader];
    body : ?Blob;
    method : { #get; #post; #head };
    transform : ?{ function : shared query { response : HttpResponsePayload; context : Blob } -> async HttpResponsePayload; context : Blob };
  };

  // IC management canister interface for HTTP outcalls
  type IC = actor {
    http_request : shared HttpRequestArgs -> async HttpResponsePayload;
  };

  let ic : IC = actor ("aaaaa-aa");

  // Create a Stripe payment intent and return the JSON response as Text.
  // The client_secret field must be parsed from the JSON on the frontend.
  public func createPaymentIntent(amountCents : Nat, currency : Text, apiKey : Text) : async* Text {
    let bodyText = "amount=" # amountCents.toText() # "&currency=" # currency;
    let body = bodyText.encodeUtf8();
    let response = await ic.http_request({
      url = "https://api.stripe.com/v1/payment_intents";
      max_response_bytes = ?2048;
      headers = [
        { name = "Authorization"; value = "Bearer " # apiKey },
        { name = "Content-Type"; value = "application/x-www-form-urlencoded" },
      ];
      body = ?body;
      method = #post;
      transform = null;
    });
    switch (response.body.decodeUtf8()) {
      case (?text) text;
      case null "";
    };
  };
};
