import { bookingService } from '../services/bookingService'
import { normalizePhone } from '~/shared/utils/phone'

export function useBookingForm(clubId: number) {
  const form = ref({
    clubId,
    childName: '',
    childAge: 7,
    parentName: '',
    phone: ''
  })

  const isSubmitting = ref(false)
  const error = ref('')
  const success = ref('')

  async function submitBooking() {
    isSubmitting.value = true
    error.value = ''
    success.value = ''

    try {
      await bookingService.create({
        ...form.value,
        phone: normalizePhone(form.value.phone)
      })
      success.value = 'Запись успешно создана!'
    } catch (e: any) {
      error.value = e?.data?.statusMessage || 'Не удалось создать запись'
    } finally {
      isSubmitting.value = false
    }
  }

  return { form, isSubmitting, error, success, submitBooking }
}
