import { apiUrl } from '@/lib/env';

import { httpHomeService } from './http';
import { mockHomeService } from './mock';

if (!apiUrl) {
  console.warn('EXPO_PUBLIC_API_URL não configurada: usando dados de exemplo.');
}

export const homeService = apiUrl ? httpHomeService : mockHomeService;
