import type { Category, NearbyProfessional } from '@/types/home';

import type { HomeService } from './types';

const todayAt = (hour: number) => {
  const date = new Date();
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};

const categories: Category[] = [
  { slug: 'cabelo', name: 'Cabelo' },
  { slug: 'barba', name: 'Barba' },
  { slug: 'unhas', name: 'Unhas' },
  { slug: 'cilios-sobrancelhas', name: 'Cílios e sobrancelhas' },
  { slug: 'maquiagem', name: 'Maquiagem' },
  { slug: 'estetica', name: 'Estética' },
  { slug: 'massagem', name: 'Massagem' },
  { slug: 'outros', name: 'Outros' },
];

const getProfessionals = (): NearbyProfessional[] => [
  {
    id: '1',
    name: 'Ateliê Rosa Lima',
    serviceName: 'Manicure e pedicure',
    category: 'unhas',
    distanceMeters: 450,
    priceFromCents: 3500,
    nextSlotAt: todayAt(16),
    homeVisit: { feeCents: 0 },
  },
  {
    id: '2',
    name: 'Olhar Design',
    serviceName: 'Sobrancelhas',
    category: 'cilios-sobrancelhas',
    distanceMeters: 700,
    priceFromCents: 3000,
    nextSlotAt: todayAt(15),
    homeVisit: null,
  },
  {
    // O protótipo corta este card: preço e horário são inventados.
    id: '3',
    name: 'Téo Martins',
    serviceName: 'Massagem',
    category: 'massagem',
    distanceMeters: 950,
    priceFromCents: 8000,
    nextSlotAt: todayAt(18),
    homeVisit: null,
  },
];

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

/** Simula a latência da rede para os estados de carregamento aparecerem. */
const respond = <T>(data: T) =>
  new Promise<T>((resolve) => setTimeout(() => resolve(data), 400));

export const mockHomeService: HomeService = {
  getLocation: () => respond({ label: 'Renascença, São Luís' }),

  getNextAppointment: () =>
    respond({
      id: '1',
      serviceName: 'Manicure e pedicure',
      professionalName: 'Rosa Lima',
      startsAt: new Date(2026, 11, 17, 10).toISOString(),
      status: 'confirmed',
    }),

  getCategories: () => respond(categories),

  getNearbyProfessionals: ({ search, category, maxDistanceMeters, homeVisit }) => {
    const term = normalize(search ?? '');
    return respond(
      getProfessionals().filter(
        (item) =>
          normalize(`${item.name} ${item.serviceName}`).includes(term) &&
          (!category || item.category === category) &&
          (!maxDistanceMeters || item.distanceMeters <= maxDistanceMeters) &&
          (!homeVisit || item.homeVisit !== null),
      ),
    );
  },
};
