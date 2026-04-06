import Text "mo:core/Text";
import Map "mo:core/Map";
import Principal "mo:core/Principal";

actor {
  type UserSession = {
    lastActive : Int;
    preferences : Text;
  };

  let sessions = Map.empty<Principal, UserSession>();

  public shared ({ caller }) func upsertSession(prefs : Text) : async () {
    let session : UserSession = {
      lastActive = 0;
      preferences = prefs;
    };
    sessions.add(caller, session);
  };

  public shared ({ caller }) func getPreferences() : async Text {
    switch (sessions.get(caller)) {
      case (null) { "" };
      case (?session) { session.preferences };
    };
  };

  public query ({ caller }) func ping() : async Bool {
    true;
  };
};
