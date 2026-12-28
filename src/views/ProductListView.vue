<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { categories, excludeOptions, getCategory } from '../data/categories'
import { PRODUCTS_PER_PAGE } from '../data/config'
import { products } from '../data/products'
import { unitPrice } from '../utils/format'
import { searchProducts } from '../utils/search'
import BasePagination from '../components/common/BasePagination.vue'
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

const isCan = computed(() => category.value?.type === 'can')

// 排序存在網址（?sort=price-asc），未指定時為價格由高到低
const sortOptions = [
  { value: 'price-desc', label: '價格由高到低' },
  { value: 'price-asc', label: '價格由低到高' },
]
const DEFAULT_SORT = sortOptions[0].value
const sort = computed({
  get: () => (sortOptions.some((o) => o.value === route.query.sort) ? route.query.sort : DEFAULT_SORT),
  // 改變排序時回到第 1 頁
  set: (value) => router.replace({
    query: { ...route.query, sort: value === DEFAULT_SORT ? undefined : value, page: undefined },
  }),
})

const list = computed(() => {
  const source = keyword.value
    ? searchProducts(keyword.value)
    : products.filter((p) => !category.value || p.category === category.value.key)
  const direction = sort.value === 'price-asc' ? 1 : -1
  return source.filter(matches).sort((a, b) => (a.price - b.price) * direction)
})

// 頁碼存在網址（?page=2），重新整理、分享連結與上一頁都能保留位置
const listTop = ref(null)
const pageCount = computed(() => Math.max(1, Math.ceil(list.value.length / PRODUCTS_PER_PAGE)))
const page = computed({
  get: () => Math.min(Math.max(1, Math.trunc(Number(route.query.page)) || 1), pageCount.value),
  set: async (value) => {
    await router.push({ query: { ...route.query, page: value > 1 ? value : undefined } })
    listTop.value?.scrollIntoView()
  },
})
const pagedList = computed(() => list.value.slice((page.value - 1) * PRODUCTS_PER_PAGE, page.value * PRODUCTS_PER_PAGE))

// 篩選條件改變時回到第 1 頁；以字串比較，避免內容相同的重設也觸發
watch(() => JSON.stringify(filters), () => {
  if (route.query.page) router.replace({ query: { ...route.query, page: undefined } })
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

// 切換分類時保留目前的排序
const selectCategory = (key) => router.push({ path: '/products', query: { category: key, sort: route.query.sort } })
</script>

<template>
  <PageBanner title="幫毛孩找飼料" description="選分類，再依毛孩的狀況篩選。條件都是選填，選越多推薦越準。" :trail="[{ label: '商品' }]" />

  <div class="container section">
    <div class="tabs tabs--categories">
      <button type="button" class="chip chip--lg" :class="{ 'is-active': !category }" @click="selectCategory()">全部商品</button>
      <button v-for="item in categories" :key="item.key" type="button" class="chip chip--lg"
        :class="{ 'is-active': category?.key === item.key }" @click="selectCategory(item.key)">{{ item.label }}</button>
    </div>

    <div class="row g-4">
      <div class="col-12 col-lg-3">
        <FilterPanel :category="category" :filters="filters" @reset="reset" />
      </div>
      <div class="col-12 col-lg-9">
        <div ref="listTop" class="list-head">
          <span aria-live="polite">
            <template v-if="keyword">「{{ keyword }}」的搜尋結果：</template>
            共 {{ list.length }} 項{{ category?.label ?? '商品' }}
          </span>
          <select v-model="sort" class="form-select list-head__sort" aria-label="商品排序">
            <option v-for="option in sortOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
          </select>
        </div>
        <div v-if="list.length" class="card-grid card-grid--2 card-grid--md-3 gap-3">
          <ProductCard v-for="product in pagedList" :key="product.id" :product="product" :best-label="bestCans[product.id]" />
        </div>
        <div v-else class="empty-state">
          <p>沒有符合條件的商品，請調整篩選條件。</p>
          <button type="button" class="btn btn-primary" @click="reset">清除篩選條件</button>
        </div>
        <BasePagination v-model="page" :page-count="pageCount" label="商品列表分頁" />
        <p class="note-text">示意用商品資料，品牌與價格皆為虛構</p>
      </div>
    </div>
  </div>
</template>
