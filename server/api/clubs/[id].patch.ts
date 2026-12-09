import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if ((session.user as { role?: string } | undefined)?.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Доступ только для администратора' })
  }

  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody(event)

  return prisma.club.update({
    where: { id },
    data: {
      name: body.name,
      category: body.category,
      age: body.age,
      price: body.price !== undefined ? Number(body.price) : undefined,
      description: body.description
    }
  })
})
