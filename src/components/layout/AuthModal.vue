<script setup>
import { reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DEMO_USER } from '../../data/config'
import { login, register } from '../../stores/auth'
import { showToast, ui } from '../../stores/ui'
import BaseModal from '../common/BaseModal.vue'

const route = useRoute()
const router = useRouter()
const mode = ref('login')
const form = reactive({ name: '', email: '', password: '' })
const error = ref('')
const submitted = ref(false)

watch([mode, () => ui.authOpen], () => {
  error.value = ''
  submitted.value = false
  form.password = ''
})

function submit(event) {
  submitted.value = true
  if (!event.target.checkValidity()) return
  error.value = mode.value === 'login'
    ? login(form.email, form.password)
    : register(form.name, form.email, form.password)
  if (error.value) return
  ui.authOpen = false
  if (route.query.redirect) router.push(route.query.redirect)
  showToast(mode.value === 'login' ? '登入成功' : '註冊成功，已自動登入')
}
</script>

<template>
  <BaseModal v-if="ui.authOpen" title="毛孩選物會員" @close="ui.authOpen = false">
    <div class="segmented" role="tablist">
      <button v-for="tab in [['login', '登入'], ['register', '註冊']]" :key="tab[0]" type="button" role="tab"
        :aria-selected="mode === tab[0]" :class="{ 'is-active': mode === tab[0] }" @click="mode = tab[0]">
        {{ tab[1] }}
      </button>
    </div>

    <form novalidate :class="{ 'was-validated': submitted }" @submit.prevent="submit">
      <div v-if="mode === 'register'" class="mb-3">
        <label class="form-label" for="auth-name">姓名</label>
        <input id="auth-name" v-model="form.name" class="form-control" required autocomplete="name" />
        <div class="invalid-feedback">請填寫姓名</div>
      </div>
      <div class="mb-3">
        <label class="form-label" for="auth-email">電子郵件</label>
        <input id="auth-email" v-model="form.email" type="email" class="form-control" required autocomplete="email"
          placeholder="name@example.com" />
        <div class="invalid-feedback">請填寫正確的電子郵件</div>
      </div>
      <div class="mb-3">
        <label class="form-label" for="auth-password">密碼</label>
        <input id="auth-password" v-model="form.password" type="password" class="form-control" required minlength="6"
          placeholder="至少 6 個字元" :autocomplete="mode === 'login' ? 'current-password' : 'new-password'" />
        <div class="invalid-feedback">密碼至少 6 個字元</div>
      </div>
      <div v-if="error" class="alert alert-danger" role="alert">{{ error }}</div>
      <button type="submit" class="btn btn-primary w-100">{{ mode === 'login' ? '登入' : '註冊' }}</button>
    </form>

    <p class="note mt-3 mb-0">
      示範帳號：{{ DEMO_USER.email }}／密碼 {{ DEMO_USER.password }}<br />
      示意功能：帳號只存在這台裝置的瀏覽器，請勿使用真實密碼。
    </p>
  </BaseModal>
</template>
