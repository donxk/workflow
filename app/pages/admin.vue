<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ robots: 'noindex, nofollow' })

const { data: clubs, refresh: refreshClubs } = await useFetch('/api/clubs')
const { data: bookings, refresh: refreshBookings } = await useFetch('/api/bookings')

const form = ref({
  name: '',
  category: 'Технологии',
  age: '7–12 лет',
  price: 3000,
  description: '',
  address: 'ул. Ленина, 10',
  schedule: 'Пн, Ср 16:00'
})

async function createClub() {
  await $fetch('/api/clubs', { method: 'POST', body: form.value })
  form.value.name = ''
  form.value.description = ''
  await refreshClubs()
}

async function deleteClub(id: number) {
  await $fetch(`/api/clubs/${id}`, { method: 'DELETE' })
  await refreshClubs()
}

async function updateStatus(id: number, status: 'confirmed' | 'cancelled') {
  await $fetch(`/api/bookings/${id}`, { method: 'PATCH', body: { status } })
  await refreshBookings()
}
</script>

<template>
  <div style="max-width: 800px; margin: 0 auto;">
    <h1>Панель администратора</h1>

    <form class="club-card" style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 24px;" @submit.prevent="createClub">
      <h3>Добавить новый кружок</h3>
      <input v-model="form.name" placeholder="Название кружка" required>
      <input v-model="form.category" placeholder="Категория" required>
      <input v-model="form.age" placeholder="Возраст" required>
      <input v-model.number="form.price" type="number" placeholder="Цена" required>
      <input v-model="form.address" placeholder="Адрес проведения">
      <input v-model="form.schedule" placeholder="Расписание">
      <input v-model="form.description" placeholder="Описание">
      <button type="submit">Создать кружок</button>
    </form>

    <h2>Все кружки ({{ clubs?.length || 0 }})</h2>
    <ul>
      <li
        v-for="c in clubs"
        :key="c.id"
        style="display: flex; justify-content: space-between; align-items: center; gap: 12px;"
      >
        <span><strong>{{ c.name }}</strong> — {{ c.price }} ₽ ({{ c.category }})</span>
        <button
          type="button"
          class="btn-soft-danger"
          @click="deleteClub(c.id)"
        >
          Удалить
        </button>
      </li>
    </ul>

    <h2>Все записи ({{ bookings?.length || 0 }})</h2>
    <ul>
      <li
        v-for="b in bookings"
        :key="b.id"
        style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px;"
      >
        <div>
          <strong>{{ b.childName }}</strong> ({{ b.parentName }}, {{ b.phone }}) → {{ b.club?.name }} —
          <span>{{ b.status === 'confirmed' ? 'Принята' : b.status === 'cancelled' ? 'Отменена' : 'Новая' }}</span>
        </div>

        <div style="display: flex; gap: 8px;">
          <button
            v-if="b.status === 'active'"
            type="button"
            class="btn-soft-success"
            @click="updateStatus(b.id, 'confirmed')"
          >
            Принять
          </button>
          <button
            v-if="b.status !== 'cancelled'"
            type="button"
            class="btn-soft-danger"
            @click="updateStatus(b.id, 'cancelled')"
          >
            Отклонить
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>
