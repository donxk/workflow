import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: 'Необходима авторизация' })
  }

  const user = session.user as { id: number; role: string }
  const id = Number(getRouterParam(event, 'id'))
  const booking = await prisma.booking.findUnique({
    where: { id }
  })

  if (!booking) {
    throw createError({ statusCode: 404, statusMessage: 'Запись не найдена' })
  }

  if (user.role !== 'admin' && booking.userId !== user.id) {
    throw createError({ statusCode: 403, statusMessage: 'Нет прав на изменение чужой записи' })
  }

  const body = await readBody(event)
  return prisma.booking.update({
    where: { id },
    data: { status: body.status || 'cancelled' }
  })
})
