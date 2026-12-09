<script setup lang="ts">
const { loggedIn, user, clear } = useUserSession()
const router = useRouter()

async function handleLogout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  await clear()
  await router.push('/login')
}
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <NuxtLink to="/" class="logo">WorkFlow</NuxtLink>

      <nav class="nav">
        <NuxtLink to="/">Главная</NuxtLink>
        <NuxtLink to="/catalog">Каталог</NuxtLink>
        <NuxtLink to="/bookings">Мои записи</NuxtLink>
        <NuxtLink to="/profile">Профиль</NuxtLink>
        <NuxtLink v-if="(user as any)?.role === 'admin'" to="/admin">Админ-панель</NuxtLink>
      </nav>

      <div style="display: flex; align-items: center; gap: 12px">
        <template v-if="loggedIn">
          <span>{{ (user as any)?.name }}</span>
          <button @click="handleLogout">Выйти</button>
        </template>
        <template v-else>
          <NuxtLink to="/login">Войти</NuxtLink>
          <NuxtLink to="/register">Регистрация</NuxtLink>
        </template>
      </div>
    </div>
  </header>
</template>
