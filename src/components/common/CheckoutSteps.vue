<script setup>
defineProps({ current: { type: Number, required: true } })
const steps = ['購物車', '填寫資料', '付款', '完成']
</script>

<template>
  <ol class="checkout-steps">
    <li v-for="(step, index) in steps" :key="step"
      :class="{ 'is-done': index + 1 < current, 'is-current': index + 1 === current }">
      <span>{{ index + 1 < current ? '✓' : index + 1 }}</span>{{ step }}
    </li>
  </ol>
</template>
