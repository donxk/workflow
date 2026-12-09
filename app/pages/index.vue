<script setup lang="ts">
useSeoMeta({
  title: 'WorkFlow — Детские кружки и секции онлайн',
  description: 'Удобный поиск кружков, секций и онлайн-запись для детей от 3 до 18 лет.'
})

const categories = [
  {
    title: 'Робототехника и IT',
    desc: 'Программирование, конструирование и 3D-моделирование',
    bg: 'linear-gradient(135deg, #1d4ed8 0%, #38bdf8 100%)',
    emoji: '🤖'
  },
  {
    title: 'Спорт и танцы',
    desc: 'Футбол, плавание, гимнастика и современные танцы',
    bg: 'linear-gradient(135deg, #059669 0%, #34d399 100%)',
    emoji: '⚽'
  },
  {
    title: 'Творчество и музыка',
    desc: 'Рисование, вокал, игра на инструментах и театр',
    bg: 'linear-gradient(135deg, #7c3aed 0%, #f472b6 100%)',
    emoji: '🎨'
  },
  {
    title: 'Языки и наука',
    desc: 'Английский язык, шахматы, ментальная арифметика',
    bg: 'linear-gradient(135deg, #d97706 0%, #fbbf24 100%)',
    emoji: '🚀'
  }
]
</script>

<template>
  <div>
    <!-- Первый экран (Hero) -->
    <section class="hero-banner">
      <span class="hero-badge">Онлайн-запись за 1 минуту</span>
      <h1>Найдите идеальный кружок для вашего ребёнка</h1>
      <p>
        Сравнивайте секции по возрасту, расписанию и стоимости. Добавляйте профили детей
        и управляйте всеми записями в одном личном кабинете.
      </p>
      <div class="hero-actions">
        <NuxtLink to="/catalog" class="btn-primary">Перейти в каталог кружков</NuxtLink>
        <NuxtLink to="/register" class="btn-secondary">Создать кабинет родителя</NuxtLink>
      </div>
    </section>

    <!-- Карточки направлений -->
    <section style="margin-top: 40px;">
      <h2>Популярные направления</h2>
      <div class="features-grid">
        <NuxtLink
          v-for="cat in categories"
          :key="cat.title"
          to="/catalog"
          class="club-card feature-item"
        >
          <div
            :style="{ background: cat.bg }"
            style="width: 100%; height: 136px; border-radius: 14px; margin-bottom: 14px; display: flex; align-items: center; justify-content: center; font-size: 52px; box-shadow: inset 0 -12px 24px rgba(0,0,0,0.08);"
          >
            {{ cat.emoji }}
          </div>
          <h3>{{ cat.title }}</h3>
          <p>{{ cat.desc }}</p>
        </NuxtLink>
      </div>
    </section>

    <!-- Блок 3 шагов -->
    <section style="margin-top: 48px;">
      <h2>Как это работает</h2>
      <div class="features-grid">
        <div class="club-card">
          <div class="step-badge">Шаг 1</div>
          <h3>Выберите секцию</h3>
          <p>
            Найдите подходящий кружок в каталоге по возрасту, категории и расписанию.
          </p>
        </div>
        <div class="club-card">
          <div class="step-badge">Шаг 2</div>
          <h3>Заполните заявку</h3>
          <p>
            Укажите данные ребёнка или выберите сохранённый профиль в один клик.
          </p>
        </div>
        <div class="club-card">
          <div class="step-badge">Шаг 3</div>
          <h3>Управляйте записями</h3>
          <p>
            Отслеживайте статус подтверждения и расписание в личном кабинете.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
