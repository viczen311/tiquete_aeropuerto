
import { apiFetch } from '../api/client';

/**
 * Obtiene todos los vuelos disponibles
 */
export const getFlights = async () => {
  return await apiFetch('/vuelos');
};

/**
 * Busca vuelos por ID específico
 */
export const getFlightById = async (id) => {
  return await apiFetch(`/vuelos/${id}`);
};

/**
 * Opcional: Filtra vuelos por origen o destino en la URL si la API lo permite
 * Ejemplo: /vuelos?origen=Bogota
 */
export const searchFlights = async (params) => {
  const query = new URLSearchParams(params).toString();
  return await apiFetch(`/vuelos?${query}`);
};