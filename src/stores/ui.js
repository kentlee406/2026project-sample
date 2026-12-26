import { reactive } from 'vue'

export const ui = reactive({
  authOpen: false,
  searchOpen: false,
  toast: '',
  confirm: null, // { title, message, confirmText, onConfirm }
})

let toastTimer
export function showToast(message) {
  ui.toast = message
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (ui.toast = ''), 2400)
}

export const askConfirm = (options) => (ui.confirm = options)
