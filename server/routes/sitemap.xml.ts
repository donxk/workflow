import { prisma } from '../utils/prisma'

export default defineEventHandler(async (event) => {
  const clubs = await prisma.club.findMany({ select: { id: true } })
  const baseUrl = 'http://localhost:3000'

  const urls = [
    `${baseUrl}/`,
    `${baseUrl}/catalog`,
    ...clubs.map((c) => `${baseUrl}/clubs/${c.id}`)
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://sitemaps.org">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>`

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return xml
})
