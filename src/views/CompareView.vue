<script setup>
import { computed } from 'vue'
import { healthNeeds } from '../data/categories'
import { products } from '../data/products'
import { addToCart } from '../stores/cart'
import {
  compareCategory, comparedProducts, compareSlots, maxCompare, setCompareCategory, setCompareSlot,
} from '../stores/compare'
import { ageLabel, formatPrice, formatWeight, unitPrice } from '../utils/format'
import AppIcon from '../components/common/AppIcon.vue'
import PageBanner from '../components/common/PageBanner.vue'

const pet = computed(() => (compareCategory.value === 'dog-food' ? 'dog' : 'cat'))
const options = computed(() => products.filter((p) => p.category === compareCategory.value))

// 某一欄可選的商品：排除其他欄已選的
const optionsFor = (index) =>
  options.value.filter((p) => compareSlots.value[index]?.id === p.id || !comparedProducts.value.includes(p))

const bestUnit = computed(() =>
  comparedProducts.value.length > 1 ? Math.min(...comparedProducts.value.map(unitPrice)) : null,
)

const sections = computed(() => [
  {
    title: '價格', icon: 'tag',
    rows: [
      { label: '售價', value: (p) => formatPrice(p.price) },
      { label: '容量', value: (p) => formatWeight(p.weight) },
      { label: '每公斤價格', value: (p) => formatPrice(unitPrice(p)), best: (p) => unitPrice(p) === bestUnit.value },
    ],
  },
  {
    title: '適用對象', icon: 'paw',
    rows: [
      { label: '年齡', value: (p) => p.ages.map((a) => ageLabel(a, pet.value)).join('、') },
      ...(pet.value === 'dog' ? [{ label: '體型', value: (p) => p.sizes.map((s) => `${s}犬`).join('、') }] : []),
    ],
  },
  {
    title: '營養成分', icon: 'list',
    rows: [
      { label: '粗蛋白', value: (p) => `${p.nutrition.protein}% 以上` },
      { label: '粗脂肪', value: (p) => `${p.nutrition.fat}% 以上` },
      { label: '主要成分', value: (p) => p.ingredients.join('、') },
    ],
  },
  {
    title: '健康需求', icon: 'check-circle',
    rows: healthNeeds[pet.value].map((need) => ({ label: need, value: (p) => (p.needs.includes(need) ? '✓' : '—') })),
  },
])

const select = (index, value) => setCompareSlot(index, value === '' ? null : Number(value))
</script>

<template>
  <PageBanner title="哪一款最適合你的毛孩？" :trail="[{ label: '商品比較' }]"
    :description="`選擇最多 ${maxCompare} 款同類飼料，成分、營養、價格一次看清楚。也可以在商品頁勾選「加入比較」。`" />

  <div class="container section compare" :style="{ '--compare-columns': maxCompare }">
    <div class="tabs">
      <button v-for="item in [['dog-food', '狗飼料'], ['cat-food', '貓飼料']]" :key="item[0]" type="button"
        class="chip chip--lg" :class="{ 'is-active': compareCategory === item[0] }"
        @click="setCompareCategory(item[0])">{{ item[1] }}</button>
    </div>
    <p v-if="comparedProducts.length < 2" class="note" role="status">
      {{ maxCompare === 2 ? '請選擇 2 款商品進行比較。' : '請選擇 2～3 款商品進行比較。' }}
    </p>

    <div class="compare__row compare__selects">
      <select v-for="(slot, index) in compareSlots" :key="index" class="form-select"
        :aria-label="`第 ${index + 1} 款商品`" :value="slot?.id ?? ''" @change="select(index, $event.target.value)">
        <option value="">選擇商品…</option>
        <option v-for="p in optionsFor(index)" :key="p.id" :value="p.id">{{ p.name }}</option>
      </select>
    </div>

    <div class="compare__row">
      <div v-for="(slot, index) in compareSlots" :key="index" class="compare__product">
        <template v-if="slot">
          <RouterLink :to="`/products/${slot.id}`" class="compare__image">
            <AppIcon :name="pet" :size="48" />
          </RouterLink>
          <small class="text-body-secondary">{{ slot.brand }}</small>
          <strong>{{ slot.name }}</strong>
          <span class="mb-2">{{ formatPrice(slot.price) }} <small>/ {{ formatWeight(slot.weight) }}</small></span>
          <button type="button" class="btn btn-primary w-100 mt-auto" @click="addToCart(slot.id)">加入購物車</button>
        </template>
        <div v-else class="compare__placeholder">
          <AppIcon name="plus" :size="24" />
          <strong>尚未選擇商品</strong>
          <small>可從上方選單加入第 {{ index + 1 }} 款</small>
        </div>
      </div>
    </div>

    <section v-for="section in sections" :key="section.title">
      <h2 class="compare__title"><AppIcon :name="section.icon" /> {{ section.title }}</h2>
      <div v-for="row in section.rows" :key="row.label" class="compare__row compare__line">
        <div v-for="(slot, index) in compareSlots" :key="index" class="compare__cell">
          <small>{{ row.label }}</small>
          <span>{{ slot ? row.value(slot) : '—' }}</span>
          <span v-if="slot && row.best?.(slot)" class="badge tag tag--strong">最划算</span>
        </div>
      </div>
    </section>
    <p class="note-text">示意用商品資料，品牌與數值皆為虛構</p>
  </div>
</template>
