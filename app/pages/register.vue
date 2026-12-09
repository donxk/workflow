<script setup lang="ts">
useSeoMeta({
  robots: 'noindex, nofollow'
})

const { fetch: refreshSession } = useUserSession()
const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const role = ref('parent')
const error = ref('')
const loading = ref(false)

async function handleRegister() {
  loading.value = true
  error.value = ''

  try {
    await $fetch('/api/auth/register', {
      method: 'POST',
      body: {
        name: name.value,
        email: email.value,
        password: password.value,
        role: role.value
      }
    })
    await refreshSession()
    await router.push('/profile')
  } catch (e: any) {
    error.value = e?.data?.statusMessage || 'Ошибка регистрации'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div style="max-width: 400px; margin: 0 auto">
    <h1>Регистрация</h1>

    <form style="display: flex; flex-direction: column; gap: 12px" @submit.prevent="handleRegister">
      <input v-model="name" placeholder="Ваше имя" required >
      <input v-model="email" type="email" placeholder="Email" required >
      <input v-model="password" type="password" placeholder="Пароль" required >

      <select v-model="role">
        <option value="parent">Роль: Родитель</option>
        <option value="admin">Роль: Администратор</option>
      </select>

      <p v-if="error" style="color: red">{{ error }}</p>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Регистрация...' : 'Зарегистрироваться' }}
      </button>
    </form>

    <p style="margin-top: 12px">Уже есть аккаунт? <NuxtLink to="/login">Войти</NuxtLink></p>
  </div>
</template>
