<script setup>
import { reactive, ref } from 'vue'
import { currentUser } from '../stores/auth'
import { findOrder } from '../stores/orders'
import OrderSummary from '../components/common/OrderSummary.vue'
import PageBanner from '../components/common/PageBanner.vue'

const form = reactive({ orderNo: '', email: currentUser.value?.email ?? '' })
const submitted = ref(false)
const result = ref(undefined) // undefined：尚未查詢；null：查無訂單

function search(event) {
  submitted.value = true
  if (!event.target.checkValidity()) return
  const order = findOrder(form.orderNo.trim().toUpperCase())
  result.value = order && order.email.toLowerCase() === form.email.trim().toLowerCase() ? order : null
}
</script>

<template>
  <PageBanner title="訂單查詢" description="輸入訂單編號和下單時填的電子信箱就能查詢。" :trail="[{ label: '訂單查詢' }]" />
  <div class="container section narrow">
    <form novalidate :class="{ 'was-validated': submitted }" @submit.prevent="search">
      <div class="mb-3">
        <label class="form-label" for="order-no">訂單編號 *</label>
        <input id="order-no" v-model="form.orderNo" class="form-control" required placeholder="例如 MH38206268" />
        <div class="invalid-feedback">請填寫訂單編號</div>
      </div>
      <div class="mb-3">
        <label class="form-label" for="order-email">下單時填的電子信箱 *</label>
        <input id="order-email" v-model="form.email" type="email" class="form-control" required
          placeholder="name@example.com" />
        <div class="invalid-feedback">請填寫正確的電子信箱</div>
      </div>
      <button type="submit" class="btn btn-primary w-100">查詢訂單</button>
    </form>

    <div class="mt-4" aria-live="polite">
      <OrderSummary v-if="result" :order="result" />
      <div v-else-if="result === null" class="alert alert-warning">查無訂單，請確認訂單編號與電子信箱。</div>
      <div v-else class="note">
        <strong>訂單編號在哪裡？</strong><br />
        送出訂單後，訂單成立頁最上方就有訂單編號，開頭是 MH。建議下單後先記下來或截圖。
      </div>
    </div>
  </div>
</template>
