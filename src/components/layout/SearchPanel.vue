<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getCategory } from '../../data/categories'
import { ui } from '../../stores/ui'
import { formatPrice } from '../../utils/format'
import { searchProducts } from '../../utils/search'
import AppIcon from '../common/AppIcon.vue'

const router = useRouter()
const keyword = ref('')
const input = ref(null)
const results = computed(() => searchProducts(keyword.value))

onMounted(() => input.value.focus())

function showAll() {
  if (!results.value.length) return
  ui.searchOpen = false
  router.push({ path: '/products', query: { q: keyword.value.trim() } })
}
</script>

<template>
  <div class="search-panel" @keydown.esc="ui.searchOpen = false">
    <div class="container">
      <form class="search-panel__form" role="search" @submit.prevent="showAll">
        <AppIcon name="search" />
        <input ref="input" v-model="keyword" type="search" placeholder="輸入商品名稱、品牌或成分" aria-label="搜尋商品" />
        <button type="button" class="icon-btn" aria-label="關閉搜尋" @click="ui.searchOpen = false">
          <AppIcon name="close" />
        </button>
      </form>

      <div v-if="keyword.trim()" class="search-panel__results">
        <p v-if="!results.length" class="search-panel__empty">查無商品，請換個關鍵字再試一次。</p>
        <template v-else>
          <RouterLink v-for="product in results.slice(0, 5)" :key="product.id" :to="`/products/${product.id}`"
            class="search-panel__item" @click="ui.searchOpen = false">
            <span class="thumb"><AppIcon :name="getCategory(product.category).icon" /></span>
            <span>
              <strong>{{ product.name }}</strong>
              <small>{{ product.brand }}・{{ getCategory(product.category).label }}・{{ formatPrice(product.price) }}</small>
            </span>
          </RouterLink>
          <button type="button" class="search-panel__all" @click="showAll">
            查看全部 {{ results.length }} 筆結果 →
          </button>
        </template>
      </div>
    </div>
  </div>
</template>
