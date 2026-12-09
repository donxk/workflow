<script setup lang="ts">
defineProps<{
  open: boolean
  title?: string
}>()

defineEmits<{
  close: []
}>()
</script>

<template>
  <div
    v-if="open"
    style="
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 50;
    "
    @click.self="$emit('close')"
  >
    <div
      style="background: #fff; padding: 24px; border-radius: 10px; max-width: 440px; width: 100%"
    >
      <div
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        "
      >
        <h3 v-if="title" style="margin: 0">{{ title }}</h3>
        <button type="button" @click="$emit('close')">✕</button>
      </div>
      <slot />
    </div>
  </div>
</template>
