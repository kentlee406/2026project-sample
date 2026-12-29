<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { currentUser } from '../../stores/auth'
import { ui } from '../../stores/ui'
import AppIcon from '../common/AppIcon.vue'

const emit = defineEmits(['logout'])

const route = useRoute()
const open = ref(false)
const root = ref(null)
const trigger = ref(null)

const links = [
  { to: '/favorites', label: '我的收藏', icon: 'heart' },
  { to: '/orders', label: '訂單查詢', icon: 'receipt' },
]

watch(() => route.fullPath, close)

function toggle() {
  ui.searchOpen = false
  open.value = !open.value
}

function close() {
  open.value = false
}

function closeAndRefocus() {
  if (!open.value) return
  close()
  trigger.value?.focus()
}

// 點擊選單外側時關閉
function onPointerdown(event) {
  if (!root.value?.contains(event.target)) close()
}

// 以 Tab 鍵移出選單時關閉
function onFocusout(event) {
  if (event.relatedTarget && !root.value?.contains(event.relatedTarget)) close()
}

onMounted(() => document.addEventListener('pointerdown', onPointerdown))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerdown))
</script>

<template>
  <div ref="root" class="user-menu" @keydown.esc="closeAndRefocus" @focusout="onFocusout">
    <button ref="trigger" type="button" class="btn btn-primary user-menu__trigger" aria-controls="user-menu-panel"
      :aria-expanded="open" :title="currentUser.name" @click="toggle">
      <AppIcon name="user-check" />
      <span class="user-menu__label">{{ currentUser.name }}</span>
      <AppIcon name="chevron-down" :size="16" class="user-menu__chevron" />
    </button>

    <div v-show="open" id="user-menu-panel" class="user-menu__panel">
      <div class="user-menu__profile">
        <strong>{{ currentUser.name }}</strong>
        <small>{{ currentUser.email }}</small>
      </div>
      <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="user-menu__item" @click="close">
        <AppIcon :name="link.icon" />
        {{ link.label }}
      </RouterLink>
      <button type="button" class="user-menu__item user-menu__item--danger" @click="emit('logout')">
        <AppIcon name="logout" />
        登出
      </button>
    </div>
  </div>
</template>
