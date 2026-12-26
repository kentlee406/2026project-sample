<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { confirmPayment, findOrder } from '../stores/orders'
import CheckoutSteps from '../components/common/CheckoutSteps.vue'
import OrderSummary from '../components/common/OrderSummary.vue'
import PageBanner from '../components/common/PageBanner.vue'

const route = useRoute()
const router = useRouter()
const order = computed(() => findOrder(route.params.orderNo))
const buttonText = computed(() => ({ card: '確認付款', atm: '我知道轉帳資訊了', cod: '確認訂單' })[order.value?.payment])

function confirm() {
  confirmPayment(order.value.orderNo)
  router.replace(`/order-complete/${order.value.orderNo}`)
}
</script>

<template>
  <PageBanner title="確認付款" :trail="[{ label: '結帳' }, { label: '付款' }]">
    <CheckoutSteps :current="3" />
  </PageBanner>
  <div class="container section narrow">
    <template v-if="order">
      <OrderSummary :order="order" />
      <p v-if="order.payment === 'atm'" class="note mt-3">
        示意轉帳帳號：（000）0000-0000-0000，請於 3 天內完成付款。此為展示用，請勿實際轉帳。
      </p>
      <p v-else-if="order.payment === 'card'" class="note mt-3">示意畫面：按下確認付款不會真的扣款。</p>
      <button v-if="order.status === '待付款'" type="button" class="btn btn-primary w-100 mt-3" @click="confirm">
        {{ buttonText }}
      </button>
      <RouterLink v-else :to="`/order-complete/${order.orderNo}`" class="btn btn-primary w-100 mt-3">查看訂單</RouterLink>
    </template>
    <div v-else class="empty-state"><p>找不到這筆訂單。</p></div>
  </div>
</template>
