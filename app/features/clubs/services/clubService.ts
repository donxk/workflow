import type { Club } from '~/features/clubs/types/club'


export async function getClubs(): Promise<Club[]> {
  return await $fetch<Club[]>('/api/clubs')
}

export async function getClub(id: string): Promise<Club> {
  return await $fetch<Club>(`/api/clubs/${id}`)
}
