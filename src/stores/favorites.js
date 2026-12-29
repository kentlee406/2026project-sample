import { computed, reactive, watch } from 'vue'
import { getProduct } from '../data/products'
import { load, save } from '../utils/storage'
import { currentUser, ensureLogin } from './auth'
import { showToast } from './ui'

const keyOf = () => `favorites:${currentUser.value?.email ?? 'guest'}`
const state = reactive({ ids: load(keyOf(), []) })

watch(currentUser, () => (state.ids = load(keyOf(), [])), { flush: 'sync' })

export const favoriteProducts = computed(() => state.ids.map(getProduct).filter(Boolean))
export const favoriteCount = computed(() => favoriteProducts.value.length)
export const isFavorite = (id) => state.ids.includes(id)

export function toggleFavorite(id) {
  if (!ensureLogin()) return
  const removing = isFavorite(id)
  state.ids = removing ? state.ids.filter((x) => x !== id) : [...state.ids, id]
  save(keyOf(), state.ids)
  showToast(removing ? '已從收藏移除' : '已加入收藏')
}
