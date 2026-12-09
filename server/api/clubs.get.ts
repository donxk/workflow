import { prisma } from '../utils/prisma'

export default defineEventHandler(async () => {
  return prisma.club.findMany({
    orderBy: { name: 'asc' }
  })
})
