<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ robots: 'noindex, nofollow' })

const { data: clubs, refresh: refreshClubs } = await useFetch('/api/clubs')
const { data: bookings } = await useFetch('/api/bookings')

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
  await refreshClubs()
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
      <li v-for="c in clubs" :key="c.id">{{ c.name }} — {{ c.price }} ₽</li>
    </ul>

    <h2>Все записи ({{ bookings?.length || 0 }})</h2>
    <ul>
      <li v-for="b in bookings" :key="b.id">
        {{ b.childName }} -> {{ b.club?.name }} ({{ b.status }})
      </li>
    </ul>
  </div>
</template>
