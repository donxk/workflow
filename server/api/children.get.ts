import { prisma } from '../utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: 'Необходима авторизация' })
  }
  const user = session.user as { id: number }

  return prisma.child.findMany({
    where: { userId: user.id },
    orderBy: { id: 'asc' }
  })
})
