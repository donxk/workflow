import { getClubs } from '~/features/clubs/services/clubService'
import type { Club } from '~/features/clubs/types/club'


export function useClubs() {
  const clubs = ref<Club[]>([])
  const loading = ref(false)
  const error = ref('')

  async function loadClubs() {
    loading.value = true
    error.value = ''

    try {
      clubs.value = await getClubs()
    } catch {
      error.value = 'Ошибка загрузки кружков'
    } finally {
      loading.value = false
    }
  }

  return {
    clubs,
    loading,
    error,
    loadClubs
  }
}
