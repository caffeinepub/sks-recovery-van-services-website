import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { TowRequest, Service, AboutUs, ContactInfo, ExternalBlob } from '../backend';

// Fetch all content (homepage, about, services, gallery, contact)
export function useGetAllContent() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['allContent'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAllContent();
    },
    enabled: !!actor && !isFetching,
  });
}

// Fetch all services
export function useGetAllServices() {
  const { actor, isFetching } = useActor();

  return useQuery<Service[]>({
    queryKey: ['services'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllServices();
    },
    enabled: !!actor && !isFetching,
  });
}

// Fetch gallery images
export function useGetGalleryImages() {
  const { actor, isFetching } = useActor();

  return useQuery<ExternalBlob[]>({
    queryKey: ['gallery'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGalleryImages();
    },
    enabled: !!actor && !isFetching,
  });
}

// Submit tow request
export function useSubmitTowRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      customerName: string;
      phoneNumber: string;
      vehicleMake: string;
      vehicleModel: string;
      vehicleType: string;
      location: string;
      issueDescription: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitTowRequest(
        data.customerName,
        data.phoneNumber,
        data.vehicleMake,
        data.vehicleModel,
        data.vehicleType,
        data.location,
        data.issueDescription
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['towRequests'] });
    },
  });
}

// Fetch all tow requests
export function useGetAllTowRequests() {
  const { actor, isFetching } = useActor();

  return useQuery<TowRequest[]>({
    queryKey: ['towRequests'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTowRequests();
    },
    enabled: !!actor && !isFetching,
  });
}
