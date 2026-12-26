<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  trail: { type: Array, default: () => [] }, // [{ label, to }]
})
</script>

<template>
  <header class="page-banner">
    <div class="container">
      <nav aria-label="breadcrumb">
        <ol class="crumbs">
          <li><RouterLink to="/">首頁</RouterLink></li>
          <li v-for="item in trail" :key="item.label">
            <RouterLink v-if="item.to" :to="item.to">{{ item.label }}</RouterLink>
            <span v-else>{{ item.label }}</span>
          </li>
        </ol>
      </nav>
      <h1 class="page-banner__title">{{ title }}</h1>
      <p v-if="description" class="page-banner__description">{{ description }}</p>
      <slot />
    </div>
  </header>
</template>
