<script setup lang="ts">
import { childService, type ChildItem } from '~/features/children/services/childService'

definePageMeta({ middleware: 'auth' })
useSeoMeta({ robots: 'noindex, nofollow' })

const children = ref<ChildItem[]>([])
const newName = ref('')
const newAge = ref(7)
const editingId = ref<number | null>(null)
const editName = ref('')
const editAge = ref(7)
const error = ref('')

async function loadChildren() {
  children.value = await childService.getAll()
}

async function handleAdd() {
  error.value = ''
  try {
    await childService.create({ name: newName.value, age: Number(newAge.value) })
    newName.value = ''
    newAge.value = 7
    await loadChildren()
  } catch (e: any) {
    error.value = e?.data?.statusMessage || 'Ошибка добавления'
  }
}

function startEdit(child: ChildItem) {
  editingId.value = child.id
  editName.value = child.name
  editAge.value = child.age
}

async function saveEdit(id: number) {
  await childService.update(id, { name: editName.value, age: Number(editAge.value) })
  editingId.value = null
  await loadChildren()
}

async function handleDelete(id: number) {
  await childService.remove(id)
  await loadChildren()
}

onMounted(loadChildren)
</script>

<template>
  <div style="max-width: 600px; margin: 0 auto;">
    <h1>Мои дети</h1>

    <form class="club-card" style="display: flex; gap: 10px; margin-bottom: 20px;" @submit.prevent="handleAdd">
      <input v-model="newName" placeholder="Имя ребёнка" required>
      <input v-model.number="newAge" type="number" min="1" max="18" required style="width: 80px;">
      <BaseButton type="submit">Добавить</BaseButton>
    </form>

    <p v-if="error" style="color: red;">{{ error }}</p>

    <div v-if="children.length === 0">Список детей пока пуст.</div>

    <div v-for="child in children" :key="child.id" class="club-card" style="margin-bottom: 12px;">
      <div v-if="editingId === child.id" style="display: flex; gap: 8px;">
        <input v-model="editName">
        <input v-model.number="editAge" type="number" min="1" max="18" style="width: 70px;">
        <BaseButton @click="saveEdit(child.id)">Сохранить</BaseButton>
        <button type="button" @click="editingId = null">Отмена</button>
      </div>

      <div v-else style="display: flex; justify-content: space-between; align-items: center;">
        <span><strong>{{ child.name }}</strong> ({{ child.age }} лет)</span>
        <div style="display: flex; gap: 8px;">
          <button type="button" @click="startEdit(child)">Редактировать</button>
          <BaseButton variant="danger" @click="handleDelete(child.id)">Удалить</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>

