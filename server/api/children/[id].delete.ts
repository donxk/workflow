import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: 'Необходима авторизация' })
  }
  const user = session.user as { id: number }
  const id = Number(getRouterParam(event, 'id'))

  const child = await prisma.child.findUnique({ where: { id } })
  if (!child) throw createError({ statusCode: 404, statusMessage: 'Ребёнок не найден' })
  if (child.userId !== user.id) throw createError({ statusCode: 403, statusMessage: 'Нет прав доступа' })

  await prisma.child.delete({ where: { id } })
  return { success: true }
})
