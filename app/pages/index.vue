<script setup lang="ts">
useSeoMeta({
  title: 'WorkFlow — Детские кружки и секции',
  description: 'Поиск детских кружков и онлайн-запись на занятия',
  ogTitle: 'WorkFlow — Детские кружки и секции',
  ogDescription: 'Найдите подходящие занятия для ребёнка',
  ogType: 'website'
})

useHead({
  link: [{ rel: 'canonical', href: 'http://localhost:3000/' }]
})
</script>

<template>
  <div>
    <h1>Главная страница</h1>
    <p>Найдите подходящие кружки и секции для вашего ребёнка и запишитесь онлайн.</p>
    <NuxtLink to="/catalog">Перейти в каталог кружков</NuxtLink>
  </div>
</template>
