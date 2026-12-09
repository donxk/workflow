import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const club = await prisma.club.findUnique({ where: { id } })
  if (!club) {
    throw createError({ statusCode: 404, statusMessage: 'Кружок не найден' })
  }
  return club
})
