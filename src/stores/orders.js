import { reactive } from 'vue'
import { load, save } from '../utils/storage'

const state = reactive({ list: load('orders', []) })

export function createOrder(data) {
  let orderNo
  do {
    orderNo = `MH${Math.floor(10000000 + Math.random() * 90000000)}`
  } while (findOrder(orderNo))
  state.list.push({ ...data, orderNo, createdAt: new Date().toISOString(), status: '待付款' })
  save('orders', state.list)
  return orderNo
}

export const findOrder = (orderNo) => state.list.find((o) => o.orderNo === orderNo)

export function confirmPayment(orderNo) {
  const order = findOrder(orderNo)
  if (!order) return
  order.status = { card: '已付款', atm: '待轉帳', cod: '貨到付款' }[order.payment]
  save('orders', state.list)
}

// 示意用虛擬帳號：由訂單編號產生，每筆訂單各不相同（銀行代碼 000 不存在）
export const atmAccount = (orderNo) => `（000）9990-${orderNo.slice(2, 6)}-${orderNo.slice(6)}`

export const paymentLabels = { card: '信用卡', atm: 'ATM 轉帳', cod: '貨到付款' }
