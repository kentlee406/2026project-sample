<script setup>
import AppIcon from '../common/AppIcon.vue'

defineProps({ article: { type: Object, required: true } })
</script>

<template>
  <RouterLink :to="`/guide/${article.id}`" class="article-card">
    <span class="article-card__cover" :class="`tone-${article.tone}`">
      <AppIcon :name="article.icon" :size="32" />
    </span>
    <span class="article-card__meta">{{ article.date }}・{{ article.category }}</span>
    <strong class="article-card__title">{{ article.title }}</strong>
    <span class="article-card__summary">{{ article.summary }}</span>
  </RouterLink>
</template>
