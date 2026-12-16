/** Endereço do backend sem barra final, ou null quando não configurado. */
export const apiUrl = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, '') || null;
