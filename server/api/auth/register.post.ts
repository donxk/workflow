import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.name || !body.email || !body.password) {
    throw createError({ statusCode: 400, statusMessage: 'Заполните все поля' })
  }

  const existing = await prisma.user.findUnique({
    where: { email: body.email }
  })

  if (existing) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Пользователь с таким email уже существует'
    })
  }

  const passwordHash = await hashPassword(body.password)

  const user = await prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
      passwordHash,
      role: body.role === 'admin' ? 'admin' : 'parent'
    }
  })

  const sessionUser = { id: user.id, name: user.name, email: user.email, role: user.role }
  await setUserSession(event, { user: sessionUser })

  return sessionUser
})
