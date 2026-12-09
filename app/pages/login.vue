<script setup lang="ts">
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const { loggedIn, fetch: fetchSession } = useUserSession()

watchEffect(() => {
  if (loggedIn.value) {
    navigateTo('/profile')
  }
})


async function handleLogin() {
  loading.value = true
  error.value = ''

  try {
    const res = await $fetch<{ user: { role: string } }>('/api/auth/login', {
      method: 'POST',
      body: { email: email.value, password: password.value }
    })

    await fetchSession()

    if (res.user.role === 'admin') {
      await navigateTo('/admin')
    } else {
      await navigateTo('/bookings')
    }
  } catch (e: unknown) {
    const err = e as { data?: { statusMessage?: string }; statusMessage?: string }
    error.value = err?.data?.statusMessage || err?.statusMessage || 'Неверный email или пароль'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-card club-card">
    <h1 style="text-align: center; margin-bottom: 6px;">Вход</h1>
    <p style="text-align: center; color: var(--text-muted); margin-bottom: 20px;">
      Войдите, чтобы управлять записями и профилями детей
    </p>

    <form style="display: flex; flex-direction: column; gap: 12px;" @submit.prevent="handleLogin">
      <input v-model="email" type="email" placeholder="Email" required>
      <input v-model="password" type="password" placeholder="Пароль" required>

      <p v-if="error" style="color: red; margin: 0;">{{ error }}</p>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Вход...' : 'Войти' }}
      </button>
    </form>

    <p class="auth-footer">
      Нет аккаунта? <NuxtLink to="/register">Зарегистрироваться</NuxtLink>
    </p>
  </div>
</template>
