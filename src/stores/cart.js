import { computed, reactive, watch } from 'vue'
import { SHIPPING_FEE } from '../data/config'
import { getProduct } from '../data/products'
import { load, save } from '../utils/storage'
import { ensureLogin, currentUser } from './auth'
import { showToast } from './ui'

// 每位會員各自一份購物車
const keyOf = () => `cart:${currentUser.value?.email ?? 'guest'}`
const state = reactive({ lines: load(keyOf(), []) })
let activeKey = keyOf()

watch(currentUser, () => {
  activeKey = keyOf()
  state.lines = load(activeKey, [])
}, { flush: 'sync' })

const persist = () => save(activeKey, state.lines)

export const cartItems = computed(() =>
  state.lines
    .map(({ id, quantity }) => ({ product: getProduct(id), quantity }))
    .filter((item) => item.product),
)
export const cartCount = computed(() => cartItems.value.reduce((sum, i) => sum + i.quantity, 0))
export const subtotal = computed(() => cartItems.value.reduce((sum, i) => sum + i.product.price * i.quantity, 0))
export const total = computed(() => (cartCount.value ? subtotal.value + SHIPPING_FEE : 0))

export const quantityOf = (id) => state.lines.find((l) => l.id === id)?.quantity ?? 0

export function addToCart(id, quantity = 1) {
  if (!ensureLogin()) return
  const line = state.lines.find((l) => l.id === id)
  if (line) line.quantity += quantity
  else state.lines.push({ id, quantity })
  persist()
  showToast('已加入購物車')
}

/** 數量小於 1 時從購物車移除 */
export function setQuantity(id, quantity) {
  if (quantity < 1) return removeFromCart(id)
  const line = state.lines.find((l) => l.id === id)
  if (line) line.quantity = quantity
  persist()
}

export function removeFromCart(id) {
  state.lines = state.lines.filter((l) => l.id !== id)
  persist()
}

export function clearCart() {
  state.lines = []
  persist()
}
