<script setup>
import { computed, reactive, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { categories, excludeOptions, getCategory } from '../data/categories'
import { products } from '../data/products'
import { unitPrice } from '../utils/format'
import { searchProducts } from '../utils/search'
import PageBanner from '../components/common/PageBanner.vue'
import FilterPanel from '../components/product/FilterPanel.vue'
import ProductCard from '../components/product/ProductCard.vue'

const route = useRoute()
const router = useRouter()

const category = computed(() => getCategory(route.query.category) ?? null)
const keyword = computed(() => String(route.query.q ?? ''))

const emptyFilters = () => ({ pet: '', purpose: '', size: '', age: '', needs: [], exclude: [], budget: 0 })
const filters = reactive(emptyFilters())
const reset = () => Object.assign(filters, emptyFilters())
watch([category, keyword], reset)

const matches = (p) => {
  if (filters.pet && getCategory(p.category).pet !== filters.pet) return false
  if (filters.purpose && p.purpose !== filters.purpose) return false
  if (filters.size && !p.sizes.includes(filters.size)) return false
  if (filters.age && !p.ages.includes(filters.age)) return false
  if (filters.budget && p.price > filters.budget) return false
  if (filters.needs.length && !filters.needs.some((n) => p.needs.includes(n))) return false
  return !filters.exclude.some((name) => p.ingredients.some((i) => excludeOptions[name].includes(i)))
}

const score = (p) => filters.needs.filter((n) => p.needs.includes(n)).length
const isCan = computed(() => category.value?.type === 'can')

const list = computed(() => {
  const source = keyword.value
    ? searchProducts(keyword.value)
    : products.filter((p) => !category.value || p.category === category.value.key)
  const priceOf = (p) => (isCan.value ? unitPrice(p) : p.price)
  return source.filter(matches).sort((a, b) => score(b) - score(a) || priceOf(a) - priceOf(b))
})

// 同一罐頭分類中，主食罐與副食罐各自單價最低者
const bestCans = computed(() => {
  if (!isCan.value) return {}
  const result = {}
  for (const purpose of ['主食罐', '副食罐']) {
    const [best] = products
      .filter((p) => p.category === category.value.key && p.purpose === purpose)
      .sort((a, b) => unitPrice(a) - unitPrice(b))
    if (best) result[best.id] = `${purpose}最划算`
  }
  return result
})

const sortLabel = computed(() => {
  if (filters.needs.length) return '依符合程度推薦'
  return isCan.value ? '依每 100g 價格由低到高' : '依價格由低到高'
})

const selectCategory = (key) => router.push({ path: '/products', query: key ? { category: key } : {} })
</script>

<template>
  <PageBanner title="幫毛孩找飼料" description="選分類，再依毛孩的狀況篩選。條件都是選填，選越多推薦越準。" :trail="[{ label: '商品' }]" />

  <div class="container section">
    <div class="tabs tabs--categories">
      <button type="button" class="chip chip--lg" :class="{ 'is-active': !category }" @click="selectCategory()">全部飼料</button>
      <button v-for="item in categories" :key="item.key" type="button" class="chip chip--lg"
        :class="{ 'is-active': category?.key === item.key }" @click="selectCategory(item.key)">{{ item.label }}</button>
    </div>

    <div class="row g-4">
      <div class="col-12 col-lg-3">
        <FilterPanel :category="category" :filters="filters" @reset="reset" />
      </div>
      <div class="col-12 col-lg-9">
        <div class="list-head">
          <span aria-live="polite">
            <template v-if="keyword">「{{ keyword }}」的搜尋結果：</template>
            共 {{ list.length }} 項{{ category?.label ?? '商品' }}
          </span>
          <span>{{ sortLabel }}</span>
        </div>
        <div v-if="list.length" class="row g-3">
          <div v-for="product in list" :key="product.id" class="col-6 col-md-4">
            <ProductCard :product="product" :best-label="bestCans[product.id]" />
          </div>
        </div>
        <div v-else class="empty-state">
          <p>沒有符合條件的商品，請調整篩選條件。</p>
          <button type="button" class="btn btn-primary" @click="reset">清除篩選條件</button>
        </div>
        <p class="note-text">示意用商品資料，品牌與價格皆為虛構</p>
      </div>
    </div>
  </div>
</template>
