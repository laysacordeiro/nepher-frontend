import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { homeService } from '@/services/home';
import type { NearbyFilters } from '@/types/home';

export const useLocation = () =>
  useQuery({
    queryKey: ['home', 'location'],
    queryFn: ({ signal }) => homeService.getLocation(signal),
  });

export const useNextAppointment = () =>
  useQuery({
    queryKey: ['home', 'next-appointment'],
    queryFn: ({ signal }) => homeService.getNextAppointment(signal),
  });

export const useCategories = () =>
  useQuery({
    queryKey: ['home', 'categories'],
    queryFn: ({ signal }) => homeService.getCategories(signal),
  });

export const useNearbyProfessionals = (filters: NearbyFilters) =>
  useQuery({
    queryKey: ['home', 'nearby', filters],
    queryFn: ({ signal }) => homeService.getNearbyProfessionals(filters, signal),
    placeholderData: keepPreviousData,
  });
