<script setup lang="ts">
const route = useRoute()
const clubId = Number(route.params.id)

const { data: club, pending, error } = await useFetch(`/api/clubs/${clubId}`)

useSeoMeta({
  title: () => (club.value ? `${club.value.name} — WorkFlow` : 'Кружок — WorkFlow'),
  description: () => club.value?.description || 'Описание кружка и запись на занятия',
  ogTitle: () => club.value?.name || 'Кружок — WorkFlow',
  ogDescription: () => club.value?.description || 'Запись на занятия в WorkFlow',
  ogType: 'website'
})

useHead({
  link: [{ rel: 'canonical', href: `http://localhost:3000/clubs/${clubId}` }]
})
</script>

<template>
  <div>
    <p v-if="pending">Загрузка информации о кружке...</p>
    <p v-else-if="error || !club" style="color: red;">Кружок не найден</p>

       <div v-else>
      <h1>{{ club.name }}</h1>

      <NuxtImg
        v-if="(club as any).image"
        :src="(club as any).image"
        :alt="club.name"
        format="webp"
        width="640"
        height="360"
        sizes="sm:100vw md:640px"
        loading="lazy"
      />

      <p><strong>Категория:</strong> {{ club.category }}</p>
      <p><strong>Возраст:</strong> {{ club.age }}</p>
      <p><strong>Стоимость:</strong> {{ club.price }} ₽</p>
      <p v-if="(club as any).address"><strong>Адрес:</strong> {{ (club as any).address }}</p>
<p v-if="(club as any).schedule"><strong>Расписание:</strong> {{ (club as any).schedule }}</p>

      <p v-if="club.description">{{ club.description }}</p>

            <div style="margin-top: 24px;">
        <BookingForm :club-id="club.id" />
      </div>
    </div>
  </div>
</template>
