<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { cartCount } from '../../stores/cart'
import AppIcon from '../common/AppIcon.vue'

const route = useRoute()
const visible = computed(() => cartCount.value && !['cart', 'checkout', 'payment'].includes(route.name))
</script>

<template>
  <!-- 手機版的購物車在底部 Header，故僅桌面版顯示 -->
  <RouterLink v-if="visible" to="/cart" class="floating-cart" aria-label="查看購物車">
    <AppIcon name="bag" :size="24" />
    <span class="count-badge">{{ cartCount }}</span>
  </RouterLink>
</template>
