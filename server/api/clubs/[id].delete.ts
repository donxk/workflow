import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)

  if (!session.user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Необходима авторизация'
    })
  }

  if ((session.user as any).role !== 'admin') {
    throw createError({
      statusCode: 403,
      statusMessage: 'Доступ только для администратора'
    })
  }

  const id = Number(getRouterParam(event, 'id'))

  if (Number.isNaN(id)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Некорректный ID кружка'
    })
  }

  await prisma.club.delete({
    where: { id }
  })

  return { success: true }
})
