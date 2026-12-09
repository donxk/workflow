<script setup lang="ts">
import { createBooking } from '~/features/bookings/services/bookingService'
import { getClubs } from '~/features/clubs/services/clubService'
import type { Club } from '~/features/clubs/types/club'
import { childService, type ChildItem } from '~/features/children/services/childService'
import { featureFlags } from '~/shared/utils/featureFlags'

const clubs = ref<Club[]>([])
const savedChildren = ref<ChildItem[]>([])
const selectedChildId = ref<number | ''>('')
const isSubmitting = ref(false)
const success = ref('')
const error = ref('')

const form = ref({
  childName: '',
  childAge: 7,
  parentName: '',
  phone: '',
  clubId: '1',
  status: 'active' as const
})

onMounted(async () => {
  try {
    clubs.value = await getClubs()
    const firstClub = clubs.value[0]
    if (firstClub) {
      form.value.clubId = firstClub.id
    }
  } catch {
    error.value = 'Не удалось загрузить список кружков'
  }

  if (featureFlags.childProfiles) {
    try {
      savedChildren.value = await childService.getAll()
    } catch {
      // Если пользователь не авторизован или список пуст — выбор не отображается
    }
  }
})

function onSelectChild() {
  const found = savedChildren.value.find((c) => c.id === Number(selectedChildId.value))
  if (found) {
    form.value.childName = found.name
    form.value.childAge = found.age
  }
}

async function submitBooking() {
  if (isSubmitting.value) return

  if (!form.value.childName || !form.value.parentName || !form.value.phone) {
    error.value = 'Заполните все обязательные поля'
    return
  }

  isSubmitting.value = true
  error.value = ''
  success.value = ''

  try {
    await createBooking({
      ...form.value,
      clubId: Number(form.value.clubId)
    })

    success.value = 'Запись успешно создана!'
  } catch {
    error.value = 'Не удалось создать запись'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="club-card">
    <h2>Запись в кружок</h2>

    <div v-if="success" style="color: green; margin-bottom: 12px">
      {{ success }}
    </div>

    <div v-if="error" style="color: red; margin-bottom: 12px">
      {{ error }}
      <button type="button" :disabled="isSubmitting" @click="submitBooking">Повторить</button>
    </div>

    <form @submit.prevent="submitBooking">
      <div v-if="featureFlags.childProfiles && savedChildren.length > 0">
        <label>Выбрать ребёнка из профиля</label>
        <select v-model="selectedChildId" @change="onSelectChild">
          <option value="">— Ввести вручную —</option>
          <option v-for="child in savedChildren" :key="child.id" :value="child.id">
            {{ child.name }} ({{ child.age }} лет)
          </option>
        </select>
      </div>

      <div>
        <label>Имя ребёнка *</label>
        <input v-model="form.childName" type="text" required>
      </div>

      <div>
        <label>Возраст ребёнка *</label>
        <input v-model.number="form.childAge" type="number" min="3" max="18" required>
      </div>

      <div>
        <label>Имя родителя *</label>
        <input v-model="form.parentName" type="text" required>
      </div>

      <div>
        <label>Телефон *</label>
        <input v-model="form.phone" type="tel" required>
      </div>

      <div>
        <label>Кружок *</label>
        <select v-model="form.clubId">
          <option v-for="club in clubs" :key="club.id" :value="club.id">
            {{ club.name }}
          </option>
        </select>
      </div>

      <button type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? 'Отправка...' : 'Записаться' }}
      </button>
    </form>
  </div>
</template>

