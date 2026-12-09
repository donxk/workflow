import type { CreateBookingDto, Booking } from '../types/booking'

export function getBookings() {
  return $fetch<Booking[]>('/api/bookings')
}

export function createBooking(payload: CreateBookingDto) {
  return $fetch('/api/bookings', {
    method: 'POST',
    body: payload
  })
}

export function cancelBooking(id: number | string) {
  return $fetch(`/api/bookings/${id}`, {
    method: 'PATCH',
    body: { status: 'cancelled' }
  })
}

export const bookingService = {
  getAll: getBookings,
  create: createBooking,
  cancel: cancelBooking
}
