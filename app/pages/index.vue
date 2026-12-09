<script setup lang="ts">
useSeoMeta({
  title: 'WorkFlow — Детские кружки и секции онлайн',
  description: 'Удобный поиск кружков, секций и онлайн-запись для детей от 3 до 18 лет.'
})

const categories = [
  {
    title: 'Робототехника и IT',
    desc: 'Программирование, конструирование и 3D-моделирование',
    tint: '#eff6ff',
    color: '#2563eb',
    icon: 'cpu'
  },
  {
    title: 'Спорт и танцы',
    desc: 'Футбол, плавание, гимнастика и современные танцы',
    tint: '#ecfdf5',
    color: '#059669',
    icon: 'trophy'
  },
  {
    title: 'Творчество и музыка',
    desc: 'Рисование, вокал, игра на инструментах и театр',
    tint: '#f5f3ff',
    color: '#7c3aed',
    icon: 'palette'
  },
  {
    title: 'Языки и наука',
    desc: 'Английский язык, шахматы, ментальная арифметика',
    tint: '#fffbeb',
    color: '#d97706',
    icon: 'compass'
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

    <!-- Карточки направлений с аккуратными векторными иконками -->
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
            :style="{ backgroundColor: cat.tint, color: cat.color }"
            style="width: 52px; height: 52px; border-radius: 14px; margin-bottom: 16px; display: flex; align-items: center; justify-content: center;"
          >
            <!-- Робототехника / IT -->
            <svg v-if="cat.icon === 'cpu'" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <rect x="9" y="9" width="6" height="6" />
              <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
            </svg>

            <!-- Спорт -->
            <svg v-else-if="cat.icon === 'trophy'" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
              <path d="M4 22h16" />
              <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
              <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
              <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>

            <!-- Творчество -->
            <svg v-else-if="cat.icon === 'palette'" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
              <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
              <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
              <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
            </svg>

            <!-- Наука и языки -->
            <svg v-else width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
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
