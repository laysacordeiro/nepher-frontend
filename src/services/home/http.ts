import { request } from '@/lib/api-client';
import type { Appointment, Category, NearbyProfessional, UserLocation } from '@/types/home';

import type { HomeService } from './types';

/**
 * Rotas provisórias: ajuste os caminhos quando o backend estiver definido.
 * Se a resposta vier em outro formato, converta aqui para os tipos de @/types/home;
 * a tela não precisa mudar.
 */
export const httpHomeService: HomeService = {
  getLocation: (signal) => request<UserLocation>('/me/location', { signal }),

  // Sem agendamento, aceita tanto `null` quanto 204 sem corpo.
  getNextAppointment: async (signal) =>
    (await request<Appointment | null | undefined>('/me/appointments/next', { signal })) ?? null,

  getCategories: (signal) => request<Category[]>('/categories', { signal }),

  getNearbyProfessionals: (filters, signal) =>
    request<NearbyProfessional[]>('/professionals/nearby', { params: { ...filters }, signal }),
};
