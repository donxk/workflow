import { z } from 'zod'

export const bookingSchema = z.object({
  childName: z.string().min(2, 'Имя ребёнка должно быть не короче 2 символов'),
  childAge: z.coerce.number().int().min(3, 'Возраст от 3 лет').max(18, 'Возраст до 18 лет'),
  parentName: z.string().optional().default(''),
  phone: z.string().optional().default(''),
  clubId: z.coerce.number().int().positive('Выберите кружок')
})
