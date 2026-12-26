<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findOrder } from '../stores/orders'
import AppIcon from '../components/common/AppIcon.vue'
import CheckoutSteps from '../components/common/CheckoutSteps.vue'
import OrderSummary from '../components/common/OrderSummary.vue'
import PageBanner from '../components/common/PageBanner.vue'

const route = useRoute()
const order = computed(() => findOrder(route.params.orderNo))
const title = computed(() => (order.value?.payment === 'card' ? '付款完成，訂單已成立' : '訂單已成立'))
</script>

<template>
  <PageBanner :title="title" :trail="[{ label: '完成' }]">
    <CheckoutSteps :current="4" />
  </PageBanner>
  <div class="container section narrow">
    <template v-if="order">
      <div class="text-center mb-4">
        <AppIcon name="check-circle" :size="48" class="text-accent" />
        <h2 class="h4 mt-2">謝謝你的訂購！</h2>
        <p class="text-body-secondary">訂單編號 <strong>{{ order.orderNo }}</strong>，建議記下來或截圖，方便查詢訂單。</p>
      </div>
      <OrderSummary :order="order" />
      <div class="d-flex justify-content-center gap-2 mt-4">
        <RouterLink to="/orders" class="btn btn-outline-primary">訂單查詢</RouterLink>
        <RouterLink to="/products" class="btn btn-primary">繼續選購</RouterLink>
      </div>
    </template>
    <div v-else class="empty-state"><p>找不到這筆訂單。</p></div>
  </div>
</template>
