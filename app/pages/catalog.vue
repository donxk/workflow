<script setup lang="ts">
useSeoMeta({
  title: 'Каталог кружков — WorkFlow',
  description: 'Выберите кружок по направлению и возрасту ребёнка',
  ogTitle: 'Каталог кружков — WorkFlow',
  ogDescription: 'Удобный поиск и фильтрация детских секций',
  ogType: 'website'
})

useHead({
  link: [{ rel: 'canonical', href: 'http://localhost:3000/catalog' }]
})

const route = useRoute()
const router = useRouter()

const { clubs, loading, error, loadClubs } = useClubs()

const isFilterOpen = ref(false)

function toggleFilter() {
  isFilterOpen.value = !isFilterOpen.value
}
const search = computed({
  get: () => (typeof route.query.search === 'string' ? route.query.search : ''),
  set: (value: string) => {
    router.replace({
      query: {
        ...route.query,
        search: value || undefined //
      }
    })
  }
})

const category = computed({
  get: () => (typeof route.query.category === 'string' ? route.query.category : 'Все'),
  set: (value: string) => {
    router.replace({
      query: {
        ...route.query,
        category: value === 'Все' ? undefined : value
      }
    })
  }
})

const filteredClubs = computed(() => {
  return clubs.value.filter((club) => {
    const matchesSearch = club.name.toLowerCase().includes(search.value.toLowerCase())

    const matchesCategory = category.value === 'Все' || club.category === category.value

    return matchesSearch && matchesCategory
  })
})

onMounted(loadClubs)
</script>

<template>
  <div>
    <h1>Каталог кружков</h1>

    <div style="margin-bottom: 16px">
      <input v-model="search" placeholder="Найти кружок..." >

      <button @click="toggleFilter">
        {{ isFilterOpen ? 'Скрыть фильтры' : 'Фильтры' }}
      </button>
    </div>

    <div v-if="isFilterOpen" class="club-card" style="margin-bottom: 20px">
      <p><strong>Категория:</strong></p>
      <select v-model="category">
        <option value="Все">Все</option>
        <option value="Творчество">Творчество</option>
        <option value="Технологии">Технологии</option>
        <option value="Спорт">Спорт</option>
      </select>
    </div>

    <div v-if="loading">Загружаем кружки...</div>

    <div v-else-if="error">
      {{ error }}
      <button @click="loadClubs">Повторить</button>
    </div>

    <div v-else-if="filteredClubs.length === 0">Кружки пока не найдены</div>

    <div v-else>
      <ClubCard v-for="club in filteredClubs" :key="club.id" :club="club" />
    </div>
  </div>
</template>
