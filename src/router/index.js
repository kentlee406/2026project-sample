import { createRouter, createWebHashHistory } from 'vue-router'
import { ensureLogin } from '../stores/auth'
import HomeView from '../views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: '首頁' } },
  { path: '/products', name: 'products', component: () => import('../views/ProductListView.vue'), meta: { title: '商品' } },
  { path: '/products/:id(\\d+)', name: 'product', component: () => import('../views/ProductDetailView.vue'), meta: { title: '商品詳情' } },
  { path: '/compare', name: 'compare', component: () => import('../views/CompareView.vue'), meta: { title: '商品比較' } },
  { path: '/guide', name: 'guide', component: () => import('../views/GuideView.vue'), meta: { title: '選購指南' } },
  { path: '/guide/:id(\\d+)', name: 'article', component: () => import('../views/ArticleView.vue'), meta: { title: '選購指南' } },
  { path: '/cart', name: 'cart', component: () => import('../views/CartView.vue'), meta: { title: '購物車', requiresAuth: true } },
  { path: '/checkout', name: 'checkout', component: () => import('../views/CheckoutView.vue'), meta: { title: '結帳', requiresAuth: true } },
  { path: '/payment/:orderNo', name: 'payment', component: () => import('../views/PaymentView.vue'), meta: { title: '確認付款', requiresAuth: true } },
  { path: '/order-complete/:orderNo', name: 'order-complete', component: () => import('../views/OrderCompleteView.vue'), meta: { title: '訂單成立', requiresAuth: true } },
  { path: '/orders', name: 'orders', component: () => import('../views/OrderLookupView.vue'), meta: { title: '訂單查詢', requiresAuth: true } },
  { path: '/favorites', name: 'favorites', component: () => import('../views/FavoritesView.vue'), meta: { title: '我的收藏', requiresAuth: true } },
  { path: '/faq', name: 'faq', component: () => import('../views/ComingSoonView.vue'), meta: { title: '常見問題' } },
  { path: '/contact', name: 'contact', component: () => import('../views/ComingSoonView.vue'), meta: { title: '聯絡我們' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: (to, from, saved) => saved ?? (to.path === from.path ? false : { top: 0 }),
})

// 未登入時停留原頁（直接開網址則回首頁），並開啟登入視窗
router.beforeEach((to, from) => {
  if (!to.meta.requiresAuth || ensureLogin()) return true
  return from.matched.length ? false : { path: '/', query: { redirect: to.fullPath } }
})

router.afterEach((to) => {
  document.title = `毛孩選物 ${to.meta.title}`
})

export default router
