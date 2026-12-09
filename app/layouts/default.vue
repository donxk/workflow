<template>
  <div class="app-layout">
    <AppHeader />

    <main>
      <slot />
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div>
          <strong>WorkFlow</strong> — сервис онлайн-записи детей в кружки и секции
        </div>
        <div class="footer-links">
          <NuxtLink to="/catalog">Каталог</NuxtLink>
          <NuxtLink to="/bookings">Мои записи</NuxtLink>
          <NuxtLink to="/profile">Личный кабинет</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
