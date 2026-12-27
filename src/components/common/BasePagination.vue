<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  pageCount: { type: Number, required: true },
  label: { type: String, default: '分頁' },
})
const page = defineModel({ type: Number, required: true })
</script>

<template>
  <nav v-if="pageCount > 1" class="pagination-nav" :aria-label="label">
    <button type="button" class="icon-btn" aria-label="上一頁" :disabled="page === 1" @click="page--">
      <AppIcon name="chevron-left" />
    </button>
    <button v-for="n in pageCount" :key="n" type="button" class="icon-btn" :class="{ 'is-current': n === page }"
      :aria-label="`第 ${n} 頁`" :aria-current="n === page ? 'page' : undefined" @click="page = n">{{ n }}</button>
    <button type="button" class="icon-btn" aria-label="下一頁" :disabled="page === pageCount" @click="page++">
      <AppIcon name="chevron-right" />
    </button>
  </nav>
</template>
