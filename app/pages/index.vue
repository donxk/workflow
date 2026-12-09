<script setup lang="ts">
useSeoMeta({
  title: 'WorkFlow — Детские кружки и секции онлайн',
  description: 'Удобный поиск кружков, секций и онлайн-запись для детей от 3 до 18 лет.'
})

const categories = [
  { title: 'Робототехника и IT', icon: '🤖', desc: 'Программирование, конструирование и 3D-моделирование' },
  { title: 'Спорт и танцы', icon: '⚽', desc: 'Футбол, плавание, гимнастика и современные танцы' },
  { title: 'Творчество и музыка', icon: '🎨', desc: 'Рисование, вокал, игра на инструментах и театр' },
  { title: 'Языки и наука', icon: '🚀', desc: 'Английский язык, шахматы, ментальная арифметика' }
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
          <div class="feature-icon">{{ cat.icon }}</div>
          <h3>{{ cat.title }}</h3>
          <p style="color: var(--text-muted); margin: 0;">{{ cat.desc }}</p>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
