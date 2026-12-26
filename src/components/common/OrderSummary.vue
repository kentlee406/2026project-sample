<script setup>
import { computed } from 'vue'
import { getProduct } from '../../data/products'
import { atmAccount, paymentLabels } from '../../stores/orders'
import { formatPrice } from '../../utils/format'

const props = defineProps({ order: { type: Object, required: true } })

const rows = computed(() => [
  ['訂單編號', props.order.orderNo],
  ['訂單狀態', props.order.status],
  ['付款方式', paymentLabels[props.order.payment] + (props.order.cardLast4 ? `（末 4 碼 ${props.order.cardLast4}）` : '')],
  ...(props.order.payment === 'atm' ? [['轉帳帳號', atmAccount(props.order.orderNo)]] : []),
  ['收件人', props.order.name],
  ['手機號碼', props.order.phone],
  ['收件地址', props.order.address],
  ['訂單備註', props.order.note || '無'],
])
</script>

<template>
  <div class="panel">
    <dl class="detail-list">
      <template v-for="[label, value] in rows" :key="label">
        <dt>{{ label }}</dt>
        <dd>{{ value }}</dd>
      </template>
    </dl>
    <ul class="summary-lines">
      <li v-for="line in order.items" :key="line.id">
        <span>{{ getProduct(line.id).name }} × {{ line.quantity }}</span>
        <span>{{ formatPrice(line.price * line.quantity) }}</span>
      </li>
      <li><span>運費</span><span>{{ formatPrice(order.shipping) }}</span></li>
      <li class="summary-lines__total"><span>應付總額</span><span>{{ formatPrice(order.total) }}</span></li>
    </ul>
  </div>
</template>
