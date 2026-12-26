<script setup>
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import AuthModal from './components/layout/AuthModal.vue'
import CompareBar from './components/layout/CompareBar.vue'
import FloatingCart from './components/layout/FloatingCart.vue'
import ConfirmModal from './components/common/ConfirmModal.vue'
import ToastMessage from './components/common/ToastMessage.vue'
</script>

<template>
  <AppHeader />
  <main class="site-main">
    <RouterView />
  </main>
  <AppFooter />
  <CompareBar />
  <FloatingCart />
  <AuthModal />
  <ConfirmModal />
  <ToastMessage />
</template>
