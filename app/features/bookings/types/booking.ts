export type BookingStatus = 'active' | 'cancelled' | 'completed'

export interface Booking {
  id: number
  userId: number
  clubId: number
  childName: string
  childAge: number
  parentName: string
  phone: string
  status: BookingStatus
  club?: {
    id: number
    name: string
  }
}

export type CreateBookingDto = Omit<Booking, 'id' | 'userId' | 'status' | 'club'>
export type UpdateBookingDto = Partial<Pick<Booking, 'status' | 'phone'>>

export function isActiveBooking(booking: Booking): boolean {
  return booking.status === 'active'
}
