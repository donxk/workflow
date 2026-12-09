<script setup lang="ts">
import type { Club } from '~/features/clubs/types/club'


defineProps<{
  club: Club
}>()
</script>

<template>
  <article class="club-card">
    <NuxtImg
      v-if="club.image"
      :src="club.image"
      :alt="club.name"
      format="webp"
      width="320"
      height="180"
      sizes="sm:100vw md:320px"
      loading="lazy"
    />

    <span>{{ club.category }}</span>

    <h3>{{ club.name }}</h3>

    <p>{{ club.description }}</p>

    <p>Возраст: {{ club.age }}</p>

    <p>Цена: {{ club.price }} ₽</p>

    <NuxtLink :to="`/clubs/${club.id}`"> Подробнее </NuxtLink>
  </article>
</template>
