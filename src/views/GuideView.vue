<script setup>
import { computed, ref } from 'vue'
import { articleCategories, articles } from '../data/articles'
import PageBanner from '../components/common/PageBanner.vue'
import ArticleCard from '../components/product/ArticleCard.vue'

const active = ref('全部')
const list = computed(() => articles.filter((a) => active.value === '全部' || a.category === active.value))
</script>

<template>
  <PageBanner title="選購指南" description="從成分表到換飼料，新手飼主需要知道的事都整理在這裡。" :trail="[{ label: '選購指南' }]" />
  <div class="container section">
    <div class="tabs">
      <button v-for="item in articleCategories" :key="item" type="button" class="chip chip--lg"
        :class="{ 'is-active': active === item }" @click="active = item">{{ item }}</button>
    </div>
    <div class="card-grid card-grid--sm-2 card-grid--lg-3 gap-4">
      <ArticleCard v-for="article in list" :key="article.id" :article="article" />
    </div>
    <p class="note-text">示意文章，內容僅供參考；毛孩的健康問題請諮詢獸醫。</p>
  </div>
</template>
