export default defineNuxtRouteMiddleware(() => {
  const { loggedIn, user } = useUserSession()

  if (!loggedIn.value || (user.value as any)?.role !== 'admin') {
    return navigateTo('/')
  }
})
