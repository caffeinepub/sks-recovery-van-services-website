import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Time "mo:core/Time";
import List "mo:core/List";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type TowRequest = {
    id : Nat;
    customerName : Text;
    phoneNumber : Text;
    vehicleMake : Text;
    vehicleModel : Text;
    vehicleType : Text;
    location : Text;
    issueDescription : Text;
    timestamp : Time.Time;
  };

  module TowRequest {
    public func compare(request1 : TowRequest, request2 : TowRequest) : Order.Order {
      Nat.compare(request1.id, request2.id);
    };
  };

  type Service = {
    id : Text;
    name : Text;
    description : Text;
  };

  module Service {
    public func compare(service1 : Service, service2 : Service) : Order.Order {
      Text.compare(service1.id, service2.id);
    };
  };

  var nextRequestId = 1;

  let towRequests = Map.empty<Nat, TowRequest>();
  let services = Map.empty<Text, Service>();
  let galleryImages = Map.empty<Text, Storage.ExternalBlob>();

  type AboutUs = {
    companyName : Text;
    missionStatement : Text;
    experience : Text;
    serviceArea : Text;
  };

  type ContactInfo = {
    address : Text;
    phoneNumber : Text;
    googleMapsLink : Text;
    businessHours : Text;
  };

  public shared ({ caller }) func submitTowRequest(
    customerName : Text,
    phoneNumber : Text,
    vehicleMake : Text,
    vehicleModel : Text,
    vehicleType : Text,
    location : Text,
    issueDescription : Text,
  ) : async Nat {
    let requestId = nextRequestId;
    nextRequestId += 1;

    let newRequest : TowRequest = {
      id = requestId;
      customerName;
      phoneNumber;
      vehicleMake;
      vehicleModel;
      vehicleType;
      location;
      issueDescription;
      timestamp = Time.now();
    };

    towRequests.add(requestId, newRequest);
    requestId;
  };

  public shared ({ caller }) func addService(id : Text, name : Text, description : Text) : async () {
    let newService : Service = {
      id;
      name;
      description;
    };

    services.add(id, newService);
  };

  public shared ({ caller }) func uploadGalleryImage(filePath : Text, image : Storage.ExternalBlob) : async () {
    galleryImages.add(filePath, image);
  };

  public query ({ caller }) func getTowRequest(requestId : Nat) : async TowRequest {
    switch (towRequests.get(requestId)) {
      case (null) { Runtime.trap("Tow request does not exist") };
      case (?request) { request };
    };
  };

  public query ({ caller }) func getAllTowRequests() : async [TowRequest] {
    towRequests.values().toArray().sort();
  };

  public query ({ caller }) func getAllServices() : async [Service] {
    services.values().toArray().sort();
  };

  public query ({ caller }) func getAllGalleryImages() : async [Storage.ExternalBlob] {
    galleryImages.values().toArray();
  };

  public query ({ caller }) func getAboutUs() : async AboutUs {
    {
      companyName = "SKS Recovery Van Services";
      missionStatement = "To provide reliable and efficient towing services in Vijayawada, ensuring customer safety and satisfaction.";
      experience = "Over 10 years of experience in towing and vehicle recovery services.";
      serviceArea = "Vijayawada and surrounding areas in Andhra Pradesh.";
    };
  };

  public query ({ caller }) func getContactInfo() : async ContactInfo {
    {
      address = "Vijayawada, Andhra Pradesh";
      phoneNumber = "8919443300";
      googleMapsLink = "https://www.google.com/maps/place/Vijayawada,+Andhra+Pradesh/@16.5005889,80.6194509,13z/";
      businessHours = "24/7 Emergency Service";
    };
  };

  public query ({ caller }) func getHomepageContent() : async {
    companyName : Text;
    tagline : Text;
    heroSectionTitle : Text;
    heroSectionDescription : Text;
  } {
    {
      companyName = "SKS Recovery Van Services";
      tagline = "Reliable Towing Services in Vijayawada";
      heroSectionTitle = "Fast and Safe Vehicle Recovery";
      heroSectionDescription = "We provide professional towing and recovery services throughout Vijayawada and surrounding areas. Available 24/7 for emergencies and scheduled transport.";
    };
  };

  public query ({ caller }) func getAllContent() : async {
    homepage : {
      companyName : Text;
      tagline : Text;
      heroSectionTitle : Text;
      heroSectionDescription : Text;
    };
    aboutUs : AboutUs;
    services : [Service];
    gallery : [Storage.ExternalBlob];
    contactInfo : ContactInfo;
  } {
    {
      homepage = {
        companyName = "SKS Recovery Van Services";
        tagline = "Reliable Towing Services in Vijayawada";
        heroSectionTitle = "Fast and Safe Vehicle Recovery";
        heroSectionDescription = "We provide professional towing and recovery services throughout Vijayawada and surrounding areas. Available 24/7 for emergencies and scheduled transport.";
      };
      aboutUs = {
        companyName = "SKS Recovery Van Services";
        missionStatement = "To provide reliable and efficient towing services in Vijayawada, ensuring customer safety and satisfaction.";
        experience = "Over 10 years of experience in towing and vehicle recovery services.";
        serviceArea = "Vijayawada and surrounding areas in Andhra Pradesh.";
      };
      services = services.values().toArray().sort();
      gallery = galleryImages.values().toArray();
      contactInfo = {
        address = "Vijayawada, Andhra Pradesh";
        phoneNumber = "8919443300";
        googleMapsLink = "https://www.google.com/maps/place/Vijayawada,+Andhra+Pradesh/@16.5005889,80.6194509,13z/";
        businessHours = "24/7 Emergency Service";
      };
    };
  };

  public shared ({ caller }) func submitContactForm(
    name : Text,
    email : Text,
    message : Text,
  ) : async Nat {
    towRequests.size();
  };

  public query ({ caller }) func getAllRequestsAndServices() : async {
    requests : [TowRequest];
    services : [Service];
  } {
    {
      requests = towRequests.values().toArray().sort();
      services = services.values().toArray().sort();
    };
  };

  public shared ({ caller }) func uploadMultipleGalleryImages(images : [(Text, Storage.ExternalBlob)]) : async () {
    for ((filePath, image) in images.values()) {
      galleryImages.add(filePath, image);
    };
  };

  public query ({ caller }) func getRequestsByPhoneNumber(phoneNumber : Text) : async [TowRequest] {
    let filteredRequests = List.empty<TowRequest>();
    for ((_, request) in towRequests.entries()) {
      if (request.phoneNumber == phoneNumber) {
        filteredRequests.add(request);
      };
    };
    filteredRequests.toArray();
  };
};
