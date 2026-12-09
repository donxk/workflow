// @vitest-environment node
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest'
import { execSync } from 'node:child_process'

import { prisma } from '../utils/prisma'
import getClubs from './clubs.get'
import getClubById from './clubs/[id].get'
import createClub from './clubs.post'
import createBooking from './bookings.post'
import patchBooking from './bookings/[id].patch'

const state = vi.hoisted(() => {
  process.env.DATABASE_URL = 'file:./test.db'
  const ctx = {
    session: {} as { user?: { id: number; name: string; email: string; role: string } }
  }

  vi.stubGlobal('defineEventHandler', (fn: any) => fn)
  vi.stubGlobal('defineCachedEventHandler', (fn: any) => fn)
  vi.stubGlobal('getUserSession', async () => ctx.session)
  vi.stubGlobal('readBody', async (event: any) => event._body ?? {})
  vi.stubGlobal('getRouterParam', (event: any, key: string) => event._params?.[key])
  vi.stubGlobal('setResponseStatus', (event: any, code: number) => {
    event._status = code
  })
  vi.stubGlobal('createError', (opts: { statusCode: number; statusMessage: string }) => {
    const err: any = new Error(opts.statusMessage)
    err.statusCode = opts.statusCode
    err.statusMessage = opts.statusMessage
    return err
  })

  return ctx
})

describe('API Endpoints (тестовая база test.db)', () => {
  let parentUserId: number
  let otherUserId: number
  let createdClubId: number
  let createdBookingId: number

  beforeAll(async () => {
    execSync('npx prisma db push --force-reset', {
      env: { ...process.env, DATABASE_URL: 'file:./test.db' },
      stdio: 'ignore'
    })

    const parent = await prisma.user.create({
      data: { name: 'Родитель 1', email: 'p1@test.ru', passwordHash: 'hash', role: 'parent' }
    })
    const other = await prisma.user.create({
      data: { name: 'Родитель 2', email: 'p2@test.ru', passwordHash: 'hash', role: 'parent' }
    })
    parentUserId = parent.id
    otherUserId = other.id
  })

  afterAll(async () => {
    await prisma.$disconnect()
  })

  it('3. Создание кружка (администратором)', async () => {
    state.session = { user: { id: 99, name: 'Admin', email: 'admin@test.ru', role: 'admin' } }
    const club = await createClub({
      _body: {
        name: 'Робототехника',
        category: 'Технологии',
        age: '8–12 лет',
        price: 5200,
        description: 'Сборка роботов'
      }
    } as any)

    expect(club.id).toBeDefined()
    expect(club.name).toBe('Робототехника')
    createdClubId = club.id
  })

  it('1. Получение списка кружков', async () => {
    state.session = {}
    const list = await getClubs({} as any)
    expect(Array.isArray(list)).toBe(true)
    expect(list.length).toBe(1)
    expect(list[0]?.name).toBe('Робототехника')
  })

  it('2. Получение одного кружка по ID', async () => {
    const club = await getClubById({ _params: { id: String(createdClubId) } } as any)
    expect(club.id).toBe(createdClubId)
    expect(club.price).toBe(5200)
  })

  it('6. Запрет доступа без авторизации при создании записи', async () => {
    state.session = {}
    await expect(
      createBooking({
        _body: { childName: 'Миша', childAge: 9, clubId: createdClubId }
      } as any)
    ).rejects.toMatchObject({ statusCode: 401 })
  })

  it('5. Ошибка при неправильных данных (валидация Zod)', async () => {
    state.session = {
      user: { id: parentUserId, name: 'Родитель 1', email: 'p1@test.ru', role: 'parent' }
    }
    await expect(
      createBooking({
        _body: { childName: 'А', childAge: 1, clubId: createdClubId }
      } as any)
    ).rejects.toMatchObject({ statusCode: 400 })
  })

  it('4. Создание записи авторизованным пользователем', async () => {
    state.session = {
      user: { id: parentUserId, name: 'Родитель 1', email: 'p1@test.ru', role: 'parent' }
    }
    const event: any = {
      _body: {
        childName: 'Миша',
        childAge: 9,
        parentName: 'Иван',
        phone: '+79991112233',
        clubId: createdClubId
      }
    }
    const booking = await createBooking(event)
    expect(event._status).toBe(201)
    expect(booking.childName).toBe('Миша')
    createdBookingId = booking.id
  })

  it('7. Запрет изменения чужой записи', async () => {
    state.session = {
      user: { id: otherUserId, name: 'Родитель 2', email: 'p2@test.ru', role: 'parent' }
    }
    await expect(
      patchBooking({
        _params: { id: String(createdBookingId) },
        _body: { status: 'cancelled' }
      } as any)
    ).rejects.toMatchObject({ statusCode: 403 })
  })
})
