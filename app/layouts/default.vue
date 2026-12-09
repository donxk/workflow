<template>
  <div class="app-layout">
    <AppHeader />

    <main>
      <slot />
    </main>

    <footer class="site-footer">
  <div class="footer-inner">
    <div>
      <strong>WorkFlow</strong> — учебный full-stack проект (Nuxt 4, TypeScript, PostgreSQL) · 2026
    </div>
    <div class="footer-links">
      <NuxtLink to="/catalog">Каталог</NuxtLink>
      <NuxtLink to="/bookings">Мои записи</NuxtLink>
      <a href="https://github.com/donxk/workflow" target="_blank" rel="noopener noreferrer">GitHub</a>
    </div>
  </div>
</footer>

  </div>
</template>
