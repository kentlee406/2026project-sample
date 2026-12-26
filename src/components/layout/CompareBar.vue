<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { clearCompare, comparedProducts, maxCompare } from '../../stores/compare'

const route = useRoute()
const router = useRouter()
const visible = computed(() => comparedProducts.value.length && route.name !== 'compare')
const ready = computed(() => comparedProducts.value.length >= 2)
</script>

<template>
  <div v-if="visible" class="compare-bar">
    <p class="compare-bar__text">
      已選 {{ comparedProducts.length }} / {{ maxCompare }} 款
      <span class="compare-bar__names">：{{ comparedProducts.map((p) => p.name).join('、') }}</span>
      <small v-if="!ready">再選 1 款才能比較</small>
    </p>
    <button type="button" class="compare-bar__clear" @click="clearCompare">清除</button>
    <button type="button" class="btn btn-light" :disabled="!ready" @click="router.push('/compare')">開始比較</button>
  </div>
</template>
