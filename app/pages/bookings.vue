<script setup lang="ts">
import { getBookings, cancelBooking } from '~/features/bookings/services/bookingService'
import type { Booking } from '~/features/bookings/types/booking'


useSeoMeta({
  robots: 'noindex, nofollow'
})

definePageMeta({
  middleware: 'auth'
})

const bookings = ref<Booking[]>([])
const loading = ref(false)

const notification = ref({
  visible: false,
  type: 'info' as 'success' | 'error' | 'warning' | 'info',
  message: ''
})

function showNotification(type: 'success' | 'error' | 'warning' | 'info', message: string) {
  notification.value = { visible: true, type, message }
}

async function loadBookings() {
  loading.value = true
  try {
    bookings.value = await getBookings()
  } catch {
    showNotification('error', 'Не удалось загрузить список записей')
  } finally {
    loading.value = false
  }
}

async function handleCancel(id: number | string) {
  try {
    await cancelBooking(id)
    await loadBookings()
    showNotification('success', 'Запись успешно отменена')
  } catch {
    showNotification('error', 'Ошибка при отмене записи')
  }
}

onMounted(loadBookings)
</script>

<template>
  <div>
    <h1>Мои записи</h1>

    <Notification
      :type="notification.type"
      :message="notification.message"
      :visible="notification.visible"
      @close="notification.visible = false"
    />

    <div v-if="loading">Загрузка записей...</div>

    <div v-else-if="bookings.length === 0">У вас пока нет активных записей.</div>

    <div v-else style="display: flex; flex-direction: column; gap: 16px">
      <div v-for="item in bookings" :key="item.id" class="club-card">
        <p><strong>Ребёнок:</strong> {{ item.childName }} ({{ item.childAge }} лет)</p>
        <p><strong>Родитель:</strong> {{ item.parentName }} ({{ item.phone }})</p>
        <p><strong>Статус:</strong> {{ item.status === 'active' ? 'Активна' : 'Отменена' }}</p>

        <button v-if="item.status === 'active'" @click="handleCancel(item.id)">
          Отменить запись
        </button>
      </div>
    </div>
  </div>
</template>
