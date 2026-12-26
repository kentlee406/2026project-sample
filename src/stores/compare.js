import { computed, reactive } from 'vue'
import { getProduct } from '../data/products'
import { useIsMobile } from '../composables/useMediaQuery'
import { load, save } from '../utils/storage'
import { showToast } from './ui'

const isMobile = useIsMobile()

/** 可比較數量：寬度低於 768px 為 2 項，否則 3 項 */
export const maxCompare = computed(() => (isMobile.value ? 2 : 3))

// slots 固定三格；手機版僅顯示前兩格，放大螢幕後第三格仍會保留
const stored = load('compare', null)
const state = reactive({
  category: stored?.category ?? 'dog-food',
  slots: stored?.slots ?? [null, null, null],
})

const persist = () => save('compare', { category: state.category, slots: state.slots })

export const compareCategory = computed(() => state.category)
export const compareSlots = computed(() =>
  state.slots.slice(0, maxCompare.value).map((id) => (id === null ? null : getProduct(id))),
)
export const comparedProducts = computed(() => compareSlots.value.filter(Boolean))
export const isCompared = (id) => comparedProducts.value.some((p) => p.id === id)

export function clearCompare() {
  state.slots = [null, null, null]
  persist()
}

/** 切換比較分類（狗飼料／貓飼料）會清空比較列 */
export function setCompareCategory(category) {
  if (state.category === category) return
  state.category = category
  clearCompare()
}

export function setCompareSlot(index, id) {
  state.slots[index] = id
  persist()
}

/** 回傳是否已在比較列中（供 checkbox 同步狀態） */
export function toggleCompare(product) {
  if (isCompared(product.id)) {
    state.slots[state.slots.indexOf(product.id)] = null
    persist()
    return false
  }
  if (product.category !== state.category) {
    if (comparedProducts.value.length) showToast('只能比較同一類商品，已清空原本的比較列')
    setCompareCategory(product.category)
  }
  const free = state.slots.slice(0, maxCompare.value).indexOf(null)
  if (free === -1) {
    showToast(`最多比較 ${maxCompare.value} 款，請先取消 1 項商品`)
    return false
  }
  // 避免手機版隱藏的第三格出現重複商品
  const hidden = state.slots.indexOf(product.id)
  if (hidden !== -1) state.slots[hidden] = null
  setCompareSlot(free, product.id)
  return true
}
