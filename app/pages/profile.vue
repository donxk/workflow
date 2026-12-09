<script setup lang="ts">
useSeoMeta({
  robots: 'noindex, nofollow'
})

definePageMeta({
  middleware: 'auth'
})

const { user, clear } = useUserSession()
const router = useRouter()

async function handleLogout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  await clear()
  await router.push('/login')
}
</script>

<template>
  <div>
    <h1>Личный кабинет</h1>

    <div v-if="user" class="club-card" style="max-width: 450px">
      <p><strong>ID:</strong> {{ (user as any).id }}</p>
      <p><strong>Имя:</strong> {{ (user as any).name }}</p>
      <p><strong>Email:</strong> {{ (user as any).email }}</p>
      <p>
        <strong>Роль:</strong> {{ (user as any).role === 'admin' ? 'Администратор' : 'Родитель' }}
      </p>

      <button style="margin-top: 12px" @click="handleLogout">Выйти из аккаунта</button>
    </div>
  </div>
</template>
