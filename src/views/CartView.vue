<script setup>
import { SHIPPING_FEE } from '../data/config'
import { getCategory } from '../data/categories'
import { cartCount, cartItems, clearCart, removeFromCart, setQuantity, subtotal, total } from '../stores/cart'
import { askConfirm } from '../stores/ui'
import { formatPrice, fullName, unitLabel, unitPrice } from '../utils/format'
import AppIcon from '../components/common/AppIcon.vue'
import PageBanner from '../components/common/PageBanner.vue'
import QuantityStepper from '../components/common/QuantityStepper.vue'

const confirmClear = () =>
  askConfirm({ title: '清空購物車', message: '確定要移除購物車裡的所有商品嗎？', confirmText: '確定清空', onConfirm: clearCart })
</script>

<template>
  <PageBanner title="購物車" :description="`共 ${cartCount} 件商品`" :trail="[{ label: '購物車' }]" />
  <div class="container section">
    <div v-if="!cartItems.length" class="empty-state">
      <p>購物車是空的。</p>
      <RouterLink to="/products" class="btn btn-primary">去逛逛</RouterLink>
    </div>

    <div v-else class="row g-4">
      <div class="col-12 col-lg-8">
        <div class="list-head">
          <span>共 {{ cartCount }} 件商品</span>
          <button type="button" class="btn btn-outline-secondary btn-sm" @click="confirmClear">
            <AppIcon name="trash" :size="16" /> 清空購物車
          </button>
        </div>
        <ul class="cart-list">
          <li v-for="{ product, quantity } in cartItems" :key="product.id" class="cart-item">
            <RouterLink :to="`/products/${product.id}`" class="thumb thumb--lg" :aria-label="product.name">
              <AppIcon :name="getCategory(product.category).icon" :size="32" />
            </RouterLink>
            <div class="cart-item__info">
              <small>{{ product.brand }}・{{ getCategory(product.category).label }}</small>
              <strong>{{ fullName(product) }}</strong>
              <small>單價 {{ formatPrice(product.price) }}｜{{ unitLabel(product) }} {{ formatPrice(unitPrice(product)) }}</small>
              <!-- 數量減到 0 時移除商品 -->
              <QuantityStepper :model-value="quantity" :min="0" @update:model-value="setQuantity(product.id, $event)" />
            </div>
            <div class="cart-item__price">
              <span>{{ formatPrice(product.price * quantity) }}</span>
              <button type="button" class="link-btn" @click="removeFromCart(product.id)">移除</button>
            </div>
          </li>
        </ul>
      </div>

      <div class="col-12 col-lg-4">
        <div class="panel">
          <h2 class="h5">訂單金額</h2>
          <ul class="summary-lines">
            <li><span>商品小計</span><span>{{ formatPrice(subtotal) }}</span></li>
            <li><span>運費</span><span>{{ formatPrice(SHIPPING_FEE) }}</span></li>
            <li class="summary-lines__total"><span>應付總額</span><span>{{ formatPrice(total) }}</span></li>
          </ul>
          <RouterLink to="/checkout" class="btn btn-primary w-100">前往結帳</RouterLink>
          <p class="note-text mb-0">運費一律 {{ formatPrice(SHIPPING_FEE) }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
