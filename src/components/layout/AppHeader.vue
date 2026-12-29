<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { currentUser, logout } from '../../stores/auth'
import { cartCount } from '../../stores/cart'
import { favoriteCount } from '../../stores/favorites'
import { showToast, ui } from '../../stores/ui'
import AppIcon from '../common/AppIcon.vue'
import SearchPanel from './SearchPanel.vue'
import UserMenu from './UserMenu.vue'

const route = useRoute()
const router = useRouter()
const menuOpen = ref(false)

const links = [
  { to: '/', label: '首頁', icon: 'home', name: 'home' },
  { to: '/products', label: '商品', icon: 'box', name: 'products' },
  { to: '/compare', label: '商品比較', icon: 'columns', name: 'compare' },
  { to: '/guide', label: '選購指南', icon: 'file-search', name: 'guide' },
]
const activeName = () => ({ product: 'products', article: 'guide' })[route.name] ?? route.name

watch(() => route.fullPath, () => {
  menuOpen.value = false
  ui.searchOpen = false
})

function toggleSearch() {
  menuOpen.value = false
  ui.searchOpen = !ui.searchOpen
}

function toggleMenu() {
  ui.searchOpen = false
  menuOpen.value = !menuOpen.value
}

function handleLogout() {
  logout()
  menuOpen.value = false
  showToast('已登出')
  router.push('/')
}
</script>

<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <RouterLink to="/" class="site-header__brand">
        <AppIcon name="paw" />
        <span>毛孩選物</span>
      </RouterLink>

      <nav class="site-header__nav" aria-label="主選單">
        <RouterLink v-for="link in links" :key="link.name" :to="link.to" class="site-header__link"
          :class="[`site-header__link--${link.name}`, { 'is-active': activeName() === link.name }]">
          <AppIcon :name="link.icon" class="site-header__link-icon" />
          <span>{{ link.label }}</span>
        </RouterLink>
      </nav>

      <div class="site-header__actions">
        <button type="button" class="icon-btn" aria-label="搜尋商品" :aria-expanded="ui.searchOpen" @click="toggleSearch">
          <AppIcon name="search" />
        </button>
        <RouterLink to="/orders" class="icon-btn site-header__desktop" aria-label="訂單查詢">
          <AppIcon name="receipt" />
        </RouterLink>
        <RouterLink to="/favorites" class="icon-btn site-header__desktop" aria-label="我的收藏">
          <AppIcon name="heart" />
          <span v-if="favoriteCount" class="count-badge">{{ favoriteCount }}</span>
        </RouterLink>
        <RouterLink to="/cart" class="icon-btn" aria-label="購物車">
          <AppIcon name="bag" />
          <span v-if="cartCount" class="count-badge">{{ cartCount }}</span>
        </RouterLink>
        <UserMenu v-if="currentUser" class="site-header__desktop" @logout="handleLogout" />
        <button v-else type="button" class="btn btn-outline-primary site-header__desktop" @click="ui.authOpen = true">
          <AppIcon name="user" :size="16" />
          登入／註冊
        </button>
        <button type="button" class="icon-btn site-header__mobile" aria-label="更多功能" :aria-expanded="menuOpen"
          @click="toggleMenu">
          <AppIcon :name="menuOpen ? 'close' : 'menu'" />
        </button>
      </div>
    </div>

    <div v-if="menuOpen" class="site-header__menu">
      <RouterLink to="/guide">選購指南</RouterLink>
      <RouterLink to="/orders">訂單查詢</RouterLink>
      <RouterLink to="/favorites">我的收藏</RouterLink>
      <button v-if="currentUser" type="button" @click="handleLogout">登出（{{ currentUser.name }}）</button>
      <button v-else type="button" @click="ui.authOpen = true; menuOpen = false">登入／註冊</button>
    </div>

    <SearchPanel v-if="ui.searchOpen" />
  </header>
</template>
