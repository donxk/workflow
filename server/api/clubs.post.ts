import { prisma } from '../utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if ((session.user as any)?.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Доступ только для администратора' })
  }

  const body = await readBody(event)
  return prisma.club.create({
    data: {
      name: body.name,
      category: body.category,
      age: body.age,
      price: Number(body.price),
      description: body.description || ''
    }
  })
})
