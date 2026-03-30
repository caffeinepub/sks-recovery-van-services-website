module {
  type OldActor = actor {
    submitTowRequest : (
      customerName : Text,
      phoneNumber : Text,
      vehicleMake : Text,
      vehicleModel : Text,
      vehicleType : Text,
      location : Text,
      issueDescription : Text,
    ) -> async Nat;
    addService : (id : Text, name : Text, description : Text) -> async ();
    uploadGalleryImage : (filePath : Text, image : Blob) -> async ();
    getTowRequest : (requestId : Nat) -> async {
      id : Nat;
      customerName : Text;
      phoneNumber : Text;
      vehicleMake : Text;
      vehicleModel : Text;
      vehicleType : Text;
      location : Text;
      issueDescription : Text;
      timestamp : Int;
    };
    getAllTowRequests : () -> async [{
      id : Nat;
      customerName : Text;
      phoneNumber : Text;
      vehicleMake : Text;
      vehicleModel : Text;
      vehicleType : Text;
      location : Text;
      issueDescription : Text;
      timestamp : Int;
    }];
    getAllServices : () -> async [{
      id : Text;
      name : Text;
      description : Text;
    }];
    getAllGalleryImages : () -> async [Blob];
    getAboutUs : () -> async {
      companyName : Text;
      missionStatement : Text;
      experience : Text;
      serviceArea : Text;
    };
    getContactInfo : () -> async {
      address : Text;
      phoneNumber : Text;
      googleMapsLink : Text;
      businessHours : Text;
    };
    getHomepageContent : () -> async {
      companyName : Text;
      tagline : Text;
      heroSectionTitle : Text;
      heroSectionDescription : Text;
    };
    getAllContent : () -> async {
      homepage : {
        companyName : Text;
        tagline : Text;
        heroSectionTitle : Text;
        heroSectionDescription : Text;
      };
      aboutUs : {
        companyName : Text;
        missionStatement : Text;
        experience : Text;
        serviceArea : Text;
      };
      services : [{
        id : Text;
        name : Text;
        description : Text;
      }];
      gallery : [Blob];
      contactInfo : {
        address : Text;
        phoneNumber : Text;
        googleMapsLink : Text;
        businessHours : Text;
      };
    };
    submitContactForm : (
      name : Text,
      email : Text,
      message : Text,
    ) -> async Nat;
    getAllRequestsAndServices : () -> async {
      requests : [{
        id : Nat;
        customerName : Text;
        phoneNumber : Text;
        vehicleMake : Text;
        vehicleModel : Text;
        vehicleType : Text;
        location : Text;
        issueDescription : Text;
        timestamp : Int;
      }];
      services : [{
        id : Text;
        name : Text;
        description : Text;
      }];
    };
    uploadMultipleGalleryImages : (images : [(Text, Blob)]) -> async ();
    getRequestsByPhoneNumber : (phoneNumber : Text) -> async [{
      id : Nat;
      customerName : Text;
      phoneNumber : Text;
      vehicleMake : Text;
      vehicleModel : Text;
      vehicleType : Text;
      location : Text;
      issueDescription : Text;
      timestamp : Int;
    }];
  };

  public func run(old : OldActor) : actor {
    submitTowRequest : (
      customerName : Text,
      phoneNumber : Text,
      vehicleMake : Text,
      vehicleModel : Text,
      vehicleType : Text,
      location : Text,
      issueDescription : Text,
    ) -> async Nat;
    addService : (id : Text, name : Text, description : Text) -> async ();
    uploadGalleryImage : (filePath : Text, image : Blob) -> async ();
    getTowRequest : (requestId : Nat) -> async {
      id : Nat;
      customerName : Text;
      phoneNumber : Text;
      vehicleMake : Text;
      vehicleModel : Text;
      vehicleType : Text;
      location : Text;
      issueDescription : Text;
      timestamp : Int;
    };
    getAllTowRequests : () -> async [{
      id : Nat;
      customerName : Text;
      phoneNumber : Text;
      vehicleMake : Text;
      vehicleModel : Text;
      vehicleType : Text;
      location : Text;
      issueDescription : Text;
      timestamp : Int;
    }];
    getAllServices : () -> async [{
      id : Text;
      name : Text;
      description : Text;
    }];
    getAllGalleryImages : () -> async [Blob];
    getAboutUs : () -> async {
      companyName : Text;
      missionStatement : Text;
      experience : Text;
      serviceArea : Text;
    };
    getContactInfo : () -> async {
      address : Text;
      phoneNumber : Text;
      googleMapsLink : Text;
      businessHours : Text;
    };
    getHomepageContent : () -> async {
      companyName : Text;
      tagline : Text;
      heroSectionTitle : Text;
      heroSectionDescription : Text;
    };
    getAllContent : () -> async {
      homepage : {
        companyName : Text;
        tagline : Text;
        heroSectionTitle : Text;
        heroSectionDescription : Text;
      };
      aboutUs : {
        companyName : Text;
        missionStatement : Text;
        experience : Text;
        serviceArea : Text;
      };
      services : [{
        id : Text;
        name : Text;
        description : Text;
      }];
      gallery : [Blob];
      contactInfo : {
        address : Text;
        phoneNumber : Text;
        googleMapsLink : Text;
        businessHours : Text;
      };
    };
    submitContactForm : (
      name : Text,
      email : Text,
      message : Text,
    ) -> async Nat;
    getAllRequestsAndServices : () -> async {
      requests : [{
        id : Nat;
        customerName : Text;
        phoneNumber : Text;
        vehicleMake : Text;
        vehicleModel : Text;
        vehicleType : Text;
        location : Text;
        issueDescription : Text;
        timestamp : Int;
      }];
      services : [{
        id : Text;
        name : Text;
        description : Text;
      }];
    };
    uploadMultipleGalleryImages : (images : [(Text, Blob)]) -> async ();
    getRequestsByPhoneNumber : (phoneNumber : Text) -> async [{
      id : Nat;
      customerName : Text;
      phoneNumber : Text;
      vehicleMake : Text;
      vehicleModel : Text;
      vehicleType : Text;
      location : Text;
      issueDescription : Text;
      timestamp : Int;
    }];
  } {
    old;
  };
};
