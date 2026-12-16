import type {
  Appointment,
  Category,
  NearbyFilters,
  NearbyProfessional,
  UserLocation,
} from '@/types/home';

export interface HomeService {
  getLocation(signal?: AbortSignal): Promise<UserLocation>;
  getNextAppointment(signal?: AbortSignal): Promise<Appointment | null>;
  getCategories(signal?: AbortSignal): Promise<Category[]>;
  getNearbyProfessionals(
    filters: NearbyFilters,
    signal?: AbortSignal,
  ): Promise<NearbyProfessional[]>;
}
