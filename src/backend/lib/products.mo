// Product domain logic — stateless module
import Types "../types/products";
import Common "../types/common";
import List "mo:core/List";
import Set "mo:core/Set";

module {
  // Seed 18 realistic luxury jewellery products on first deploy
  public func seedProducts(products : List.List<Types.Product>, startId : Nat) : Nat {
    // Tuple: (name, description, price, category, metal, gemstone, occasion, isFeatured, isNew, collectionName, materials)
    let seeds : [(Text, Text, Nat, Common.Category, Common.Metal, Common.Gemstone, Common.Occasion, Bool, Bool, Text, [Text])] = [
      ("Celestial Solitaire Ring", "A breathtaking round-cut diamond set in gleaming platinum, designed to capture light from every angle.", 285000, #ring, #platinum, #diamond, #wedding, true, true, "Celestial", ["Platinum", "Diamond"]),
      ("Aurora Necklace", "Inspired by the northern lights, this emerald and white gold pendant dances with prismatic color.", 195000, #necklace, #gold, #emerald, #luxury, true, true, "Aurora", ["18k White Gold", "Emerald"]),
      ("Eternal Rose Bracelet", "A delicate rose gold bracelet encrusted with pink sapphires, symbolising everlasting love.", 125000, #bracelet, #roseGold, #sapphire, #wedding, true, false, "Eternal", ["18k Rose Gold", "Pink Sapphire"]),
      ("Midnight Hoop Earrings", "Bold obsidian-toned hoops threaded with brilliant-cut diamonds for a dramatic evening look.", 98000, #earring, #gold, #diamond, #luxury, false, true, "Midnight", ["18k Yellow Gold", "Diamond"]),
      ("Solstice Pavé Ring", "Hundreds of micro-set diamonds follow the band in a seamless river of light.", 155000, #ring, #platinum, #diamond, #everyday, true, false, "Solstice", ["Platinum", "Diamond"]),
      ("Ember Ruby Pendant", "A vivid pigeon-blood ruby cradled in a bespoke yellow-gold setting, radiating warmth.", 220000, #necklace, #gold, #ruby, #gift, true, false, "Ember", ["18k Yellow Gold", "Burma Ruby"]),
      ("Cascade Sapphire Earrings", "Cascading blue sapphire drops suspended from diamond-topped studs, evoking a waterfall.", 175000, #earring, #platinum, #sapphire, #luxury, true, true, "Cascade", ["Platinum", "Blue Sapphire", "Diamond"]),
      ("Horizon Bangle", "A sleek platinum bangle accented with channel-set diamonds along its equatorial ridge.", 310000, #bracelet, #platinum, #diamond, #everyday, false, false, "Horizon", ["Platinum", "Diamond"]),
      ("Lunar Crescent Ring", "A sculptural crescent silhouette crafted in sterling silver, accented with moonstone inlay.", 50000, #ring, #silver, #none, #everyday, false, true, "Lunar", ["Sterling Silver", "Moonstone"]),
      ("Velvet Emerald Ring", "A cushion-cut Colombian emerald nestled in a vintage-inspired rose gold halo.", 265000, #ring, #roseGold, #emerald, #luxury, true, false, "Velvet", ["18k Rose Gold", "Colombian Emerald", "Diamond"]),
      ("Starfall Diamond Necklace", "A constellation of bezel-set diamonds arranged across a fine platinum chain.", 340000, #necklace, #platinum, #diamond, #wedding, true, false, "Starfall", ["Platinum", "Diamond"]),
      ("Heirloom Pearl Bracelet", "A double-strand of South Sea pearls fastened with a yellow-gold diamond clasp.", 88000, #bracelet, #gold, #none, #gift, false, false, "Heirloom", ["18k Yellow Gold", "South Sea Pearl"]),
      ("Iris Stud Earrings", "Classic four-prong diamond studs in platinum — timeless, brilliant, unforgettable.", 72000, #earring, #platinum, #diamond, #everyday, false, false, "Iris", ["Platinum", "Diamond"]),
      ("Mystic Topaz Pendant", "A pear-shaped mystic topaz with iridescent rainbow fire, suspended on a rose gold chain.", 65000, #necklace, #roseGold, #none, #gift, false, true, "Mystic", ["18k Rose Gold", "Mystic Topaz"]),
      ("Sovereignty Cuff", "A wide yellow-gold cuff engraved with ancient motifs, finished with a high-polish edge.", 190000, #bracelet, #gold, #none, #luxury, true, false, "Sovereignty", ["18k Yellow Gold"]),
      ("Reverie Ruby Earrings", "Oval-cut rubies in a vintage milgrainé yellow-gold setting exuding old-world glamour.", 145000, #earring, #gold, #ruby, #gift, false, true, "Reverie", ["18k Yellow Gold", "Ruby"]),
      ("Equinox Sapphire Ring", "A deep-blue oval sapphire flanked by tapered baguette diamonds in a platinum shank.", 500000, #ring, #platinum, #sapphire, #wedding, true, false, "Equinox", ["Platinum", "Blue Sapphire", "Diamond"]),
      ("Dew Drop Silver Necklace", "A minimalist sterling silver pendant with a single pavé diamond droplet — everyday luxury.", 55000, #necklace, #silver, #diamond, #everyday, false, true, "Dew Drop", ["Sterling Silver", "Diamond"]),
    ];

    var nextId = startId;
    for ((name, desc, price, cat, metal, gem, occ, featured, isNew, col, mats) in seeds.values()) {
      products.add({
        id = nextId;
        name = name;
        description = desc;
        price = price;
        category = cat;
        metal = metal;
        gemstone = gem;
        occasion = occ;
        imageUrls = [];
        stock = 10;
        rating = 0.0;
        reviewCount = 0;
        isFeatured = featured;
        isNew = isNew;
        collectionName = col;
        materials = mats;
        careInstructions = "Clean with a soft lint-free cloth. Store in the provided pouch away from direct sunlight.";
      });
      nextId += 1;
    };
    nextId;
  };

  // Filter products by the given filter criteria
  public func filterProducts(products : List.List<Types.Product>, filter : Types.ProductFilter) : [Types.Product] {
    products.values().filter(func(p) {
      let catOk = switch (filter.category) { case (?c) c == p.category; case null true };
      let metalOk = switch (filter.metal) { case (?m) m == p.metal; case null true };
      let gemOk = switch (filter.gemstone) { case (?g) g == p.gemstone; case null true };
      let occOk = switch (filter.occasion) { case (?o) o == p.occasion; case null true };
      let minOk = switch (filter.minPrice) { case (?min) p.price >= min; case null true };
      let maxOk = switch (filter.maxPrice) { case (?max) p.price <= max; case null true };
      let colOk = switch (filter.collectionName) { case (?c) p.collectionName == c; case null true };
      let featOk = switch (filter.isFeatured) { case (?f) p.isFeatured == f; case null true };
      let newOk = switch (filter.isNew) { case (?n) p.isNew == n; case null true };
      catOk and metalOk and gemOk and occOk and minOk and maxOk and colOk and featOk and newOk;
    }).toArray();
  };

  // Search products by text across name, description, collectionName, materials
  public func searchProducts(products : List.List<Types.Product>, term : Text) : [Types.Product] {
    let lower = term.toLower();
    products.values().filter(func(p) {
      p.name.toLower().contains(#text lower)
      or p.description.toLower().contains(#text lower)
      or p.collectionName.toLower().contains(#text lower)
      or p.materials.values().any(func(m) { m.toLower().contains(#text lower) })
    }).toArray();
  };

  // Return only featured products
  public func getFeatured(products : List.List<Types.Product>) : [Types.Product] {
    products.values().filter(func(p) { p.isFeatured }).toArray();
  };

  // Return only new-arrival products (last 6)
  public func getNewArrivals(products : List.List<Types.Product>) : [Types.Product] {
    let newOnes = products.values().filter(func(p) { p.isNew }).toArray();
    let size = newOnes.size();
    if (size <= 6) { newOnes }
    else { newOnes.sliceToArray(size - 6, size) };
  };

  // Return unique collection names
  public func getCollections(products : List.List<Types.Product>) : [Text] {
    let seen = Set.empty<Text>();
    let result = List.empty<Text>();
    products.forEach(func(p) {
      if (not seen.contains(p.collectionName)) {
        seen.add(p.collectionName);
        result.add(p.collectionName);
      };
    });
    result.toArray();
  };

  // Update product rating/reviewCount after a new review; recalculate average
  public func updateRating(products : List.List<Types.Product>, productId : Common.ProductId, newRating : Nat) {
    products.mapInPlace(func(p) {
      if (p.id == productId) {
        let totalScore = p.rating * p.reviewCount.toFloat() + newRating.toFloat();
        let newCount = p.reviewCount + 1;
        let newAvg = totalScore / newCount.toFloat();
        { p with rating = newAvg; reviewCount = newCount };
      } else { p };
    });
  };
};
