import { prisma } from '../utils/prisma'
import { bookingSchema } from '../utils/validation'

export default defineEventHandler(async (event) => {
  // 1. Проверить авторизацию
  const session = await getUserSession(event)
  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: 'Необходима авторизация' })
  }

  // 2. Проверить права пользователя
  const user = session.user as { id: number; role?: string }
  if (user.role !== 'parent' && user.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Недостаточно прав для записи' })
  }

  // 3. Проверить данные через Zod
  const rawBody = await readBody(event)
  const parsed = bookingSchema.safeParse(rawBody)
  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: parsed.error.issues[0]?.message || 'Некорректные данные формы'
    })
  }

  const { childName, childAge, parentName, phone, clubId } = parsed.data

  // 4. Проверить существование кружка
  const club = await prisma.club.findUnique({
    where: { id: clubId }
  })
  if (!club) {
    throw createError({ statusCode: 404, statusMessage: 'Выбранный кружок не найден' })
  }


  const child = await prisma.child.findFirst({
    where: { userId: user.id, name: childName }
  })

  if (!child) {
    await prisma.child.create({
      data: {
        name: childName,
        age: childAge,
        userId: user.id
      }
    })
  }


  // 6. Сохранить запись в базе со связью на Child и Club
  const newBooking = await prisma.booking.create({
    data: {
      childName,
      childAge,
      parentName,
      phone,
      userId: user.id,
      clubId,
      status: 'active'
    }
  })

  setResponseStatus(event, 201)
  return newBooking
})
