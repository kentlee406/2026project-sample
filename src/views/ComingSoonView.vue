<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageBanner from '../components/common/PageBanner.vue'

const route = useRoute()
const title = computed(() => route.meta.title)
</script>

<template>
  <PageBanner :title="title" :trail="[{ label: title }]" />
  <div class="container section">
    <div class="empty-state">
      <p>這個頁面的內容還在準備中。</p>
      <RouterLink to="/" class="btn btn-primary">回首頁</RouterLink>
    </div>
  </div>
</template>
