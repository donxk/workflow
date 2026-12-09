<script setup lang="ts">
defineProps<{
  type?: 'success' | 'error'
  message: string
}>()
</script>

<template>
  <p
    v-if="message"
    :style="{
      padding: '10px 14px',
      borderRadius: '6px',
      backgroundColor: type === 'error' ? '#fee2e2' : '#dcfce7',
      color: type === 'error' ? '#b91c1c' : '#15803d'
    }"
  >
    {{ message }}
  </p>
</template>
