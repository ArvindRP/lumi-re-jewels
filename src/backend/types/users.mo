// User domain types
import Common "common";

module {
  public type UserPreferences = {
    preferredMetals : [Common.Metal];
    preferredGemstones : [Common.Gemstone];
    preferredOccasions : [Common.Occasion];
  };

  public type UserProfile = {
    principal : Common.UserId;
    name : Text;
    email : Text;
    preferences : UserPreferences;
    createdAt : Common.Timestamp;
  };
};
