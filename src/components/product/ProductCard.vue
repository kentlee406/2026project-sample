<script setup>
import { computed } from 'vue'
import { getCategory } from '../../data/categories'
import { addToCart, quantityOf } from '../../stores/cart'
import { isCompared, toggleCompare } from '../../stores/compare'
import { isFavorite, toggleFavorite } from '../../stores/favorites'
import { formatPrice, fullName, unitLabel, unitPrice } from '../../utils/format'
import AppIcon from '../common/AppIcon.vue'

const props = defineProps({
  product: { type: Object, required: true },
  bestLabel: { type: String, default: '' }, // 例如「主食罐最划算」
})

const icon = computed(() => getCategory(props.product.category).icon)
const tag = computed(() => props.bestLabel || props.product.purpose || props.product.needs[0])
const inCart = computed(() => quantityOf(props.product.id))

// checkbox 以實際比較列狀態為準（超過上限時不會打勾）
function onCompare(event) {
  event.target.checked = toggleCompare(props.product)
}
</script>

<template>
  <article class="product-card">
    <div class="product-card__media">
      <RouterLink :to="`/products/${product.id}`" class="product-card__image" :aria-label="fullName(product)">
        <AppIcon :name="icon" :size="48" />
      </RouterLink>
      <span class="product-card__tag" :class="{ 'is-best': bestLabel }">{{ tag }}</span>
      <button type="button" class="product-card__favorite" :class="{ 'is-active': isFavorite(product.id) }"
        :aria-pressed="isFavorite(product.id)" :aria-label="`收藏 ${product.name}`" @click="toggleFavorite(product.id)">
        <AppIcon name="heart" />
      </button>
    </div>
    <p class="product-card__brand">{{ product.brand }}</p>
    <h3 class="product-card__name">
      <RouterLink :to="`/products/${product.id}`">{{ fullName(product) }}</RouterLink>
    </h3>
    <p class="product-card__price">{{ formatPrice(product.price) }}</p>
    <p class="product-card__unit">{{ unitLabel(product) }} {{ formatPrice(unitPrice(product)) }}</p>
    <button type="button" class="btn btn-outline-primary w-100 mt-auto" @click="addToCart(product.id)">
      <AppIcon name="bag" :size="16" />
      {{ inCart ? `已在購物車（${inCart}）` : '加入購物車' }}
    </button>
    <label v-if="product.type === 'dry'" class="product-card__compare form-check">
      <input type="checkbox" class="form-check-input" :checked="isCompared(product.id)" @change="onCompare" />
      <span class="form-check-label">加入比較</span>
    </label>
  </article>
</template>
