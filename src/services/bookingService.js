// src/services/bookingService.js
import { apiFetch } from '../api/client';

/**
 * Crea una nueva reserva (POST)
 * @param {Object} bookingData - { vueloId, pasajero, asientoSeleccionado }
 */
export const createBooking = async (bookingData) => {
  return await apiFetch('/reservas', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  });
};

/**
 * Actualiza el estado de pago o el asiento (PATCH/PUT)
 * @param {string|number} id - ID de la reserva
 * @param {Object} updates - Campos a actualizar (ej: { estadoPago: 'pago' })
 */
export const updateBooking = async (id, updates) => {
  return await apiFetch(`/reservas/${id}`, {
    method: 'PATCH', // Usamos PATCH para actualizaciones parciales
    body: JSON.stringify(updates),
  });
};

/**
 * Cancela/Elimina una reserva (DELETE)
 */
export const cancelBooking = async (id) => {
  return await apiFetch(`/reservas/${id}`, {
    method: 'DELETE',
  });
};