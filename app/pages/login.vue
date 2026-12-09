<script setup lang="ts">
useSeoMeta({
  robots: 'noindex, nofollow'
})

const { fetch: refreshSession } = useUserSession()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  error.value = ''

  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: {
        email: email.value,
        password: password.value
      }
    })
    await refreshSession()
    await router.push('/bookings')
  } catch (e: any) {
    error.value = e?.data?.statusMessage || 'Неверный email или пароль'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div style="max-width: 400px; margin: 0 auto">
    <h1>Вход</h1>

    <form style="display: flex; flex-direction: column; gap: 12px" @submit.prevent="handleLogin">
      <input v-model="email" type="email" placeholder="Email" required >
      <input v-model="password" type="password" placeholder="Пароль" required >

      <p v-if="error" style="color: red">{{ error }}</p>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Вход...' : 'Войти' }}
      </button>
    </form>

    <p style="margin-top: 12px">
      Нет аккаунта? <NuxtLink to="/register">Зарегистрироваться</NuxtLink>
    </p>
  </div>
</template>
