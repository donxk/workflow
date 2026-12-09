import { prisma } from '../utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: 'Необходима авторизация' })
  }
  const user = session.user as { id: number }
  const body = await readBody(event)

  if (!body.name || typeof body.age !== 'number' || body.age < 1 || body.age > 18) {
    throw createError({ statusCode: 400, statusMessage: 'Укажите имя и корректный возраст (1–18)' })
  }

  const child = await prisma.child.create({
    data: {
      name: String(body.name).trim(),
      age: body.age,
      userId: user.id
    }
  })

  setResponseStatus(event, 201)
  return child
})
