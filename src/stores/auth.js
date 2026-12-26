import { computed, reactive } from 'vue'
import { DEMO_USER, REQUIRE_LOGIN } from '../data/config'
import { load, save } from '../utils/storage'
import { ui } from './ui'

// 示意功能：帳號僅存在本機瀏覽器，沒有串接後端
const state = reactive({
  users: load('users', [DEMO_USER]),
  current: load('currentUser', null),
})

export const currentUser = computed(() => state.current)

function setCurrent({ name, email }) {
  state.current = { name, email }
  save('currentUser', state.current)
}

export function login(email, password) {
  const user = state.users.find((u) => u.email === email.trim().toLowerCase() && u.password === password)
  if (!user) return '登入失敗，請重新填寫電子郵件與密碼'
  setCurrent(user)
  return ''
}

export function register(name, email, password) {
  const normalized = email.trim().toLowerCase()
  if (state.users.some((u) => u.email === normalized)) return '這個 Email 已經註冊過，請改用登入'
  const user = { name: name.trim(), email: normalized, password }
  state.users.push(user)
  save('users', state.users)
  setCurrent(user)
  return ''
}

export function logout() {
  state.current = null
  save('currentUser', null)
}

/** 需登入的功能先呼叫；未登入時開啟登入視窗並回傳 false */
export function ensureLogin() {
  if (!REQUIRE_LOGIN || state.current) return true
  ui.authOpen = true
  return false
}
