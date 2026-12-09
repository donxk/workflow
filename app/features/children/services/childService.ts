export interface ChildItem {
  id: number
  name: string
  age: number
}

export const childService = {
  getAll: () => $fetch<ChildItem[]>('/api/children'),
  create: (data: { name: string; age: number }) =>
    $fetch<ChildItem>('/api/children', { method: 'POST', body: data }),
  update: (id: number, data: { name: string; age: number }) =>
    $fetch<ChildItem>(`/api/children/${id}`, { method: 'PATCH', body: data }),
  remove: (id: number) => $fetch(`/api/children/${id}`, { method: 'DELETE' })
}
