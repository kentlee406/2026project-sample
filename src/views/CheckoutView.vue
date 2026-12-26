<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { SHIPPING_FEE } from '../data/config'
import { currentUser } from '../stores/auth'
import { cartItems, clearCart, subtotal, total } from '../stores/cart'
import { createOrder, paymentLabels } from '../stores/orders'
import { formatPrice } from '../utils/format'
import AppIcon from '../components/common/AppIcon.vue'
import CheckoutSteps from '../components/common/CheckoutSteps.vue'
import PageBanner from '../components/common/PageBanner.vue'

const router = useRouter()
const form = reactive({
  name: currentUser.value?.name ?? '',
  phone: '',
  email: currentUser.value?.email ?? '',
  address: '',
  note: '',
  payment: 'card',
})
// 信用卡欄位僅供示意，只保留末 4 碼
const card = reactive({ holder: '', number: '', expiry: '', cvc: '' })
const submitted = ref(false)

const paymentHints = { card: '線上刷卡，付款後立即成立', atm: '取得轉帳帳號後 3 天內完成付款', cod: '收到商品時付現' }

function submit(event) {
  submitted.value = true
  if (!event.target.checkValidity()) {
    event.target.querySelector(':invalid')?.focus()
    return
  }
  const orderNo = createOrder({
    ...form,
    owner: currentUser.value?.email ?? null,
    cardLast4: form.payment === 'card' ? card.number.replace(/\s/g, '').slice(-4) : '',
    items: cartItems.value.map(({ product, quantity }) => ({ id: product.id, price: product.price, quantity })),
    shipping: SHIPPING_FEE,
    total: total.value,
  })
  router.replace(`/payment/${orderNo}`)
  clearCart()
}
</script>

<template>
  <PageBanner title="填寫訂購資料" :trail="[{ label: '購物車', to: '/cart' }, { label: '結帳' }]">
    <CheckoutSteps :current="2" />
  </PageBanner>

  <div class="container section">
    <div v-if="!cartItems.length" class="empty-state">
      <p>購物車是空的，還不能結帳。</p>
      <RouterLink to="/products" class="btn btn-primary">去逛逛</RouterLink>
    </div>

    <div v-else class="row g-4">
      <form class="col-12 col-lg-8" novalidate :class="{ 'was-validated': submitted }" @submit.prevent="submit">
        <h2 class="h5">收件資料</h2>
        <div class="row g-3 mb-4">
          <div class="col-12 col-md-6">
            <label class="form-label" for="name">收件人姓名 *</label>
            <input id="name" v-model.trim="form.name" class="form-control" required placeholder="王小明" autocomplete="name" />
            <div class="invalid-feedback">請填寫收件人姓名</div>
          </div>
          <div class="col-12 col-md-6">
            <label class="form-label" for="phone">手機號碼 *</label>
            <input id="phone" v-model.trim="form.phone" type="tel" class="form-control" required pattern="09[0-9]{8}"
              placeholder="0912345678" autocomplete="tel" />
            <div class="invalid-feedback">請填寫 09 開頭的 10 碼手機號碼</div>
          </div>
          <div class="col-12 col-md-6">
            <label class="form-label" for="email">電子信箱 *</label>
            <input id="email" v-model.trim="form.email" type="email" class="form-control" required
              placeholder="name@example.com" autocomplete="email" />
            <div class="invalid-feedback">請填寫正確的電子信箱</div>
          </div>
          <div class="col-12">
            <label class="form-label" for="address">收件地址 *</label>
            <input id="address" v-model.trim="form.address" class="form-control" required placeholder="台北市中正區…"
              autocomplete="street-address" />
            <div class="invalid-feedback">請填寫收件地址</div>
          </div>
          <div class="col-12">
            <label class="form-label" for="note">訂單備註（選填）</label>
            <textarea id="note" v-model="form.note" class="form-control" rows="3" placeholder="例如：請在平日白天配送" />
          </div>
        </div>

        <h2 class="h5">付款方式</h2>
        <div v-for="(label, key) in paymentLabels" :key="key" class="payment-option"
          :class="{ 'is-active': form.payment === key }">
          <label class="payment-option__head">
            <input v-model="form.payment" type="radio" class="form-check-input" name="payment" :value="key" />
            <span><strong>{{ label }}</strong><small>{{ paymentHints[key] }}</small></span>
            <AppIcon v-if="key !== 'cod'" :name="form.payment === key ? 'chevron-up' : 'chevron-down'" :size="20"
              class="payment-option__toggle" />
          </label>

          <div v-if="key === 'atm' && form.payment === 'atm'" class="payment-option__body">
            <ol>
              <li>送出訂單後，系統會產生這筆訂單<strong>專屬的虛擬帳號</strong>。</li>
              <li>請在 3 天內用 ATM、網路銀行或行動銀行轉帳到這組帳號，金額需與訂單相同。</li>
              <li>銀行收到款項後會自動確認付款，<strong>不需要回報帳號末五碼</strong>。</li>
            </ol>
            <p class="note-text"><AppIcon name="info" :size="16" /> 轉帳帳號會顯示在訂單頁，也能用「訂單查詢」再次查看。逾期未付款的訂單會自動取消。</p>
          </div>

          <div v-if="key === 'card' && form.payment === 'card'" class="row g-3 pt-3">
            <div class="col-12">
              <label class="form-label" for="card-holder">持卡人姓名 *</label>
              <input id="card-holder" v-model.trim="card.holder" class="form-control" required placeholder="與卡片上相同" />
              <div class="invalid-feedback">請填寫持卡人姓名</div>
            </div>
            <div class="col-12">
              <label class="form-label" for="card-number">信用卡卡號 *</label>
              <input id="card-number" v-model.trim="card.number" class="form-control" required inputmode="numeric"
                pattern="([0-9]{4} ?){4}" placeholder="0000 0000 0000 0000" autocomplete="off" />
              <div class="invalid-feedback">請填寫 16 碼卡號</div>
            </div>
            <div class="col-6">
              <label class="form-label" for="card-expiry">有效期限 *</label>
              <input id="card-expiry" v-model.trim="card.expiry" class="form-control" required
                pattern="(0[1-9]|1[0-2])/[0-9]{2}" placeholder="MM/YY" autocomplete="off" />
              <div class="invalid-feedback">格式為 MM/YY</div>
            </div>
            <div class="col-6">
              <label class="form-label" for="card-cvc">安全碼 *</label>
              <input id="card-cvc" v-model.trim="card.cvc" class="form-control" required inputmode="numeric"
                pattern="[0-9]{3}" placeholder="卡片背面 3 碼" autocomplete="off" />
              <div class="invalid-feedback">請填寫 3 碼安全碼</div>
            </div>
            <p class="note-text col-12"><AppIcon name="lock" :size="16" /> 示意畫面：不會真的扣款，請勿輸入真實卡號。訂單只會保留卡號末 4 碼。</p>
          </div>
        </div>

        <div class="d-flex gap-2 mt-4">
          <RouterLink to="/cart" class="btn btn-outline-primary">回購物車</RouterLink>
          <button type="submit" class="btn btn-primary">送出訂單</button>
        </div>
      </form>

      <div class="col-12 col-lg-4">
        <div class="panel">
          <h2 class="h5">訂單明細</h2>
          <ul class="summary-lines">
            <li v-for="{ product, quantity } in cartItems" :key="product.id">
              <span>{{ product.name }} × {{ quantity }}</span>
              <span>{{ formatPrice(product.price * quantity) }}</span>
            </li>
            <li><span>商品小計</span><span>{{ formatPrice(subtotal) }}</span></li>
            <li><span>運費</span><span>{{ formatPrice(SHIPPING_FEE) }}</span></li>
            <li class="summary-lines__total"><span>應付總額</span><span>{{ formatPrice(total) }}</span></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
