/** Contrato de dados da tela de início. Datas são ISO 8601; valores, em centavos. */

export type CategorySlug =
  | 'cabelo'
  | 'barba'
  | 'unhas'
  | 'cilios-sobrancelhas'
  | 'maquiagem'
  | 'estetica'
  | 'massagem'
  | 'outros';

export interface Category {
  slug: CategorySlug;
  name: string;
}

export interface UserLocation {
  /** Ex.: "Renascença, São Luís" */
  label: string;
}

export interface Appointment {
  id: string;
  serviceName: string;
  professionalName: string;
  startsAt: string;
  status: 'confirmed' | 'pending';
}

export interface NearbyProfessional {
  id: string;
  name: string;
  serviceName: string;
  category: CategorySlug;
  distanceMeters: number;
  priceFromCents: number;
  /** Próximo horário livre, ou null se não houver. */
  nextSlotAt: string | null;
  /** Atendimento em domicílio, ou null se o profissional não oferece. */
  homeVisit: { feeCents: number } | null;
}

export interface NearbyFilters {
  search?: string;
  category?: CategorySlug;
  maxDistanceMeters?: number;
  homeVisit?: boolean;
}
