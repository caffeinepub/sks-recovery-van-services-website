import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Time = bigint;
export interface TowRequest {
    id: bigint;
    customerName: string;
    vehicleMake: string;
    vehicleType: string;
    issueDescription: string;
    vehicleModel: string;
    timestamp: Time;
    phoneNumber: string;
    location: string;
}
export interface Service {
    id: string;
    name: string;
    description: string;
}
export interface ContactInfo {
    businessHours: string;
    googleMapsLink: string;
    address: string;
    phoneNumber: string;
}
export interface AboutUs {
    serviceArea: string;
    missionStatement: string;
    experience: string;
    companyName: string;
}
export interface backendInterface {
    addService(id: string, name: string, description: string): Promise<void>;
    getAboutUs(): Promise<AboutUs>;
    getAllContent(): Promise<{
        contactInfo: ContactInfo;
        aboutUs: AboutUs;
        homepage: {
            tagline: string;
            companyName: string;
            heroSectionTitle: string;
            heroSectionDescription: string;
        };
        services: Array<Service>;
        gallery: Array<ExternalBlob>;
    }>;
    getAllGalleryImages(): Promise<Array<ExternalBlob>>;
    getAllRequestsAndServices(): Promise<{
        requests: Array<TowRequest>;
        services: Array<Service>;
    }>;
    getAllServices(): Promise<Array<Service>>;
    getAllTowRequests(): Promise<Array<TowRequest>>;
    getContactInfo(): Promise<ContactInfo>;
    getHomepageContent(): Promise<{
        tagline: string;
        companyName: string;
        heroSectionTitle: string;
        heroSectionDescription: string;
    }>;
    getRequestsByPhoneNumber(phoneNumber: string): Promise<Array<TowRequest>>;
    getTowRequest(requestId: bigint): Promise<TowRequest>;
    submitContactForm(name: string, email: string, message: string): Promise<bigint>;
    submitTowRequest(customerName: string, phoneNumber: string, vehicleMake: string, vehicleModel: string, vehicleType: string, location: string, issueDescription: string): Promise<bigint>;
    uploadGalleryImage(filePath: string, image: ExternalBlob): Promise<void>;
    uploadMultipleGalleryImages(images: Array<[string, ExternalBlob]>): Promise<void>;
}
