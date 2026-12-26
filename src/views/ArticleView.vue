<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { articles } from '../data/articles'
import AppIcon from '../components/common/AppIcon.vue'

const route = useRoute()
const article = computed(() => articles.find((a) => a.id === Number(route.params.id)))
</script>

<template>
  <article class="container section article">
    <RouterLink to="/guide">← 回選購指南</RouterLink>
    <template v-if="article">
      <p class="mt-3 mb-2"><span class="badge rounded-pill tag">{{ article.category }}</span> {{ article.date }}</p>
      <h1 class="h2 mb-4">{{ article.title }}</h1>
      <div class="article__cover" :class="`tone-${article.tone}`"><AppIcon :name="article.icon" :size="48" /></div>
      <section v-for="section in article.sections" :key="section.heading" class="mb-4">
        <h2 class="h5">{{ section.heading }}</h2>
        <p>{{ section.body }}</p>
      </section>
      <p class="note-text">示意文章，內容僅供參考；毛孩的健康問題請諮詢獸醫。</p>
      <div class="article__cta">
        <p class="mb-0"><strong>看完了，幫毛孩挑挑看？</strong><br /><small>用篩選找出適合的飼料</small></p>
        <RouterLink to="/products" class="btn btn-primary">開始選購</RouterLink>
      </div>
    </template>
    <p v-else class="mt-3">找不到這篇文章。</p>
  </article>
</template>
