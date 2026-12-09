import { test, expect } from '@playwright/test'

const uniqueEmail = `parent_${Date.now()}@test.ru`
const adminEmail = `admin_${Date.now()}@test.ru`

test.describe('E2E сценарии пользователя WorkFlow', () => {
  test('1. Пользователь открывает каталог', async ({ page }) => {
    await page.goto('/catalog')
    await expect(page.getByRole('heading', { name: /каталог/i })).toBeVisible()
  })

  test('2. Регистрация, создание кружка админом и выход из аккаунта', async ({ page }) => {
    await page.goto('/register', { waitUntil: 'networkidle' })
    await page.getByPlaceholder('Ваше имя').fill('Тест Админ')
    await page.getByPlaceholder('Email').fill(adminEmail)
    await page.getByPlaceholder('Пароль').fill('123456')
    await page.locator('select').selectOption('admin')
    await page.getByRole('button', { name: 'Зарегистрироваться' }).click()

    await expect(page).toHaveURL('/profile')

    await page.goto('/admin')
    await page.getByPlaceholder('Название кружка').fill('Робототехника E2E')
    await page.getByPlaceholder('Описание').fill('Тестовое описание кружка')
    await page.locator('form button[type="submit"]').click()
    await expect(page.getByText('Робототехника E2E').first()).toBeVisible()

    await page.getByRole('button', { name: 'Выйти' }).first().click()
    await expect(page).toHaveURL('/login')
  })

  test('3. Регистрация родителя, поиск, запись и отмена записи', async ({ page }) => {
    await page.goto('/register', { waitUntil: 'networkidle' })
    await page.getByPlaceholder('Ваше имя').fill('Тест Родитель')
    await page.getByPlaceholder('Email').fill(uniqueEmail)
    await page.getByPlaceholder('Пароль').fill('123456')
    await page.getByRole('button', { name: 'Зарегистрироваться' }).click()
    await expect(page).toHaveURL('/profile')

    await page.goto('/catalog')
    await page.getByPlaceholder('Найти кружок...').fill('Робототехника E2E')
    await expect(page.getByText('Робототехника E2E').first()).toBeVisible()

    await page.getByRole('link', { name: /подробнее/i }).first().click()
    const inputs = page.locator('form input')
    await inputs.nth(0).fill('Артём')
    await inputs.nth(1).fill('9')
    await inputs.nth(2).fill('Тест Родитель')
    await inputs.nth(3).fill('+79990001122')
    await page.locator('form button[type="submit"]').click()
    await expect(page.getByText('Запись успешно создана!')).toBeVisible()

    await page.goto('/bookings')
    await expect(page.getByText('Артём')).toBeVisible()
    await page.getByRole('button', { name: 'Отменить запись' }).first().click()
    await expect(page.getByText('Отменена')).toBeVisible()

    await page.getByRole('button', { name: 'Выйти' }).first().click()
    await expect(page).toHaveURL('/login')

    await page.getByPlaceholder('Email').fill(uniqueEmail)
    await page.getByPlaceholder('Пароль').fill('123456')
    await page.getByRole('button', { name: 'Войти' }).click()
    await expect(page).toHaveURL('/bookings')
  })
})

