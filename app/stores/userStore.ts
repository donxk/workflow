import { defineStore } from 'pinia'

interface User {
  id: string
  name: string
  email: string
}

interface Child {
  id: string
  name: string
  age: number
}

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as User | null,
    children: [] as Child[],
    selectedChild: null as Child | null,
    isAuthenticated: false
  }),

  actions: {
    setUser(user: User) {
      this.user = user
      this.isAuthenticated = true
    },

    setChildren(children: Child[]) {
      this.children = children
    },

    selectChild(child: Child) {
      this.selectedChild = child
    },

    logout() {
      this.user = null
      this.children = []
      this.selectedChild = null
      this.isAuthenticated = false
    }
  }
})
