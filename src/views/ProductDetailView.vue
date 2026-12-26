<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getCategory } from '../data/categories'
import { getProduct, products } from '../data/products'
import { addToCart, quantityOf } from '../stores/cart'
import { isCompared, toggleCompare } from '../stores/compare'
import { isFavorite, toggleFavorite } from '../stores/favorites'
import { ageLabel, formatPrice, formatWeight, fullName, unitLabel, unitPrice } from '../utils/format'
import AppIcon from '../components/common/AppIcon.vue'
import QuantityStepper from '../components/common/QuantityStepper.vue'
import ProductCard from '../components/product/ProductCard.vue'

const route = useRoute()
const product = computed(() => getProduct(route.params.id))
const category = computed(() => getCategory(product.value.category))
const isDry = computed(() => product.value.type === 'dry')

const quantity = ref(1)
const imageIndex = ref(0)
watch(() => route.params.id, () => {
  quantity.value = 1
  imageIndex.value = 0
})

const images = computed(() => {
  const icon = category.value.icon
  return isDry.value ? [icon, 'paw', 'box'] : ['bowl', 'bowl', 'cutlery']
})

const ages = computed(() => product.value.ages.map((a) => ageLabel(a, category.value.pet)))
const sizes = computed(() => product.value.sizes.map((s) => `${s}犬`))
const tags = computed(() =>
  isDry.value ? [...product.value.needs, ...ages.value] : [product.value.purpose, ...ages.value],
)

const intro = computed(() => {
  const p = product.value
  if (!isDry.value) {
    return p.purpose === '主食罐'
      ? `${p.brand}${p.name}，營養完整均衡，可以當正餐長期餵食。`
      : `${p.brand}${p.name}，適合當點心或拌在飼料裡增加香味。`
  }
  const sizeText = sizes.value.length ? `（${sizes.value.join('、')}）` : ''
  return `${p.brand}${p.name}，適合${ages.value.join('、')}${sizeText}，主打${p.needs.join('、')}。`
})

const description = computed(() => {
  const [first, ...rest] = product.value.ingredients
  return isDry.value
    ? `以${first}為第一成分，搭配${rest.join('、')}。建議依包裝上的餵食建議，按毛孩體重調整份量；換飼料時請以 7 天左右慢慢轉換。`
    : `以${first}為主要原料，質地濕潤、香氣足，也能幫助毛孩補充水分。開罐後請冷藏，並在 24 小時內食用完畢。`
})

const specs = computed(() => {
  const p = product.value
  return [
    ['品牌', p.brand],
    ['分類', category.value.label],
    ['容量', formatWeight(p.weight)],
    ['銷售單位', isDry.value ? '包' : '罐'],
    ['適用寵物', category.value.pet === 'dog' ? '狗' : '貓'],
    ['適用年齡', ages.value.join('、')],
    sizes.value.length && ['適用體型', sizes.value.join('、')],
    isDry.value
      ? ['健康需求', p.needs.join('、')]
      : ['罐頭用途', p.purpose === '主食罐' ? '主食罐（可以當正餐長期吃）' : '副食罐（點心或拌飼料用）'],
  ].filter(Boolean)
})

// max 為長條圖滿格對應的百分比
const nutrition = computed(() => {
  const n = product.value.nutrition
  return [
    { label: '粗蛋白', value: n.protein, max: 40, suffix: '以上' },
    { label: '粗脂肪', value: n.fat, max: 25, suffix: '以上' },
    { label: '粗纖維', value: n.fiber, max: 10, suffix: '以下' },
    { label: '水分', value: n.moisture, max: 90, suffix: '以下' },
  ]
})

const related = computed(() =>
  products.filter((p) => p.category === product.value.category && p.id !== product.value.id).slice(0, 4),
)
</script>

<template>
  <div v-if="!product" class="container section">
    <div class="empty-state">
      <p>找不到這項商品。</p>
      <RouterLink to="/products" class="btn btn-primary">回商品列表</RouterLink>
    </div>
  </div>

  <div v-else class="container section product-detail">
    <ol class="crumbs">
      <li><RouterLink to="/">首頁</RouterLink></li>
      <li><RouterLink :to="{ path: '/products', query: { category: category.key } }">{{ category.label }}</RouterLink></li>
      <li><span>{{ product.name }}</span></li>
    </ol>

    <div class="row g-4">
      <div class="col-12 col-md-6">
        <div class="product-detail__image"><AppIcon :name="images[imageIndex]" :size="96" /></div>
        <div class="d-flex gap-2">
          <button v-for="(image, index) in images" :key="index" type="button" class="product-detail__thumb"
            :class="{ 'is-active': index === imageIndex }" :aria-label="`圖片 ${index + 1}`" @click="imageIndex = index">
            <AppIcon :name="image" :size="24" />
          </button>
        </div>
      </div>

      <div class="col-12 col-md-6">
        <p class="text-body-secondary">{{ product.brand }}</p>
        <h1 class="h2">{{ fullName(product) }}</h1>
        <div class="d-flex flex-wrap gap-2 mb-3">
          <span v-for="tag in tags" :key="tag" class="badge rounded-pill tag">{{ tag }}</span>
        </div>
        <p class="product-detail__price">
          {{ formatPrice(product.price) }}
          <del>{{ formatPrice(product.originalPrice) }}</del>
          <span class="badge tag tag--strong">省 {{ formatPrice(product.originalPrice - product.price) }}</span>
        </p>
        <p class="product-detail__unit">{{ unitLabel(product) }} {{ formatPrice(unitPrice(product)) }}</p>
        <p class="text-body-secondary">{{ intro }}</p>
        <hr />
        <div class="d-flex gap-2">
          <QuantityStepper v-model="quantity" />
          <button type="button" class="btn btn-primary flex-grow-1" @click="addToCart(product.id, quantity)">
            <AppIcon name="bag" :size="16" /> 加入購物車
          </button>
          <button type="button" class="icon-btn icon-btn--outline" :class="{ 'is-active': isFavorite(product.id) }"
            :aria-pressed="isFavorite(product.id)" aria-label="收藏" @click="toggleFavorite(product.id)">
            <AppIcon name="heart" />
          </button>
        </div>
        <p v-if="quantityOf(product.id)" class="mt-3 mb-0">
          購物車裡已有 {{ quantityOf(product.id) }} 件・<RouterLink to="/cart">查看購物車</RouterLink>
        </p>
        <label v-if="isDry" class="form-check mt-3">
          <input type="checkbox" class="form-check-input" :checked="isCompared(product.id)"
            @change="$event.target.checked = toggleCompare(product)" />
          <span class="form-check-label">加入比較</span>
        </label>
      </div>
    </div>

    <div class="row g-4 mt-4">
      <section class="col-12 col-md-6">
        <h2 class="h4">商品規格</h2>
        <table class="table">
          <tbody>
            <tr v-for="[label, value] in specs" :key="label">
              <th scope="row">{{ label }}</th>
              <td>{{ value }}</td>
            </tr>
          </tbody>
        </table>
      </section>
      <section class="col-12 col-md-6">
        <h2 class="h4">營養成分</h2>
        <div v-for="item in nutrition" :key="item.label" class="nutrition">
          <span>{{ item.label }}</span>
          <span class="progress" aria-hidden="true">
            <span class="progress-bar" :style="{ width: `${Math.min(100, (item.value / item.max) * 100)}%` }" />
          </span>
          <span>{{ item.value }}% {{ item.suffix }}</span>
        </div>
        <p class="note-text">{{ isDry ? '營養數值依包裝標示；乾飼料水分約 10%。' : '罐頭水分高，粗蛋白數字看起來比飼料低是正常的。' }}</p>
        <h2 class="h4 mt-4">主要成分</h2>
        <div class="d-flex flex-wrap gap-2">
          <span v-for="(item, index) in product.ingredients" :key="item" class="ingredient"
            :class="{ 'is-main': index === 0 }">{{ item }}</span>
        </div>
        <p class="note-text">依含量由多到少排列，第一項是主要來源。</p>
      </section>
    </div>

    <section class="mt-4">
      <h2 class="h4">商品說明</h2>
      <p class="product-detail__description">{{ description }}</p>
    </section>

    <section class="mt-5">
      <div class="section__head">
        <h2 class="h4">同類商品</h2>
        <RouterLink :to="{ path: '/products', query: { category: category.key } }">查看全部{{ category.label }}</RouterLink>
      </div>
      <div class="row g-3">
        <div v-for="item in related" :key="item.id" class="col-6 col-lg-3">
          <ProductCard :product="item" />
        </div>
      </div>
      <p class="note-text">示意用商品資料，品牌、價格與營養數值皆為虛構</p>
    </section>
  </div>
</template>
