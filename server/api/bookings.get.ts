import { prisma } from '../utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: 'Необходима авторизация' })
  }

  const user = session.user as { id: number; role: string }

  return prisma.booking.findMany({
     where: user.role === 'admin' ? {} : { userId: user.id },
  include: { club: true },

    orderBy: { id: 'desc' }
  })
})
