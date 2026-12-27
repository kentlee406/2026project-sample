<script setup>
import { categories } from '../../data/categories'
import AppIcon from '../common/AppIcon.vue'

const groups = [
  { title: '商品', links: categories.map((c) => ({ label: c.label, to: { path: '/products', query: { category: c.key } } })) },
  {
    title: '功能',
    links: [
      { label: '商品比較', to: '/compare' },
      { label: '選購指南', to: '/guide' },
      { label: '我的收藏', to: '/favorites' },
    ],
  },
  {
    title: '顧客服務',
    links: [
      { label: '訂單查詢', to: '/orders' },
      { label: '常見問題', to: '/faq' },
      { label: '聯絡我們', to: '/contact' },
    ],
  },
]
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="row g-4">
        <div class="col-12 col-md-4">
          <p class="site-footer__brand"><AppIcon name="paw" /> 毛孩選物</p>
          <p class="text-body-secondary">選得明白，寵得更好</p>
        </div>
        <div class="col-12 col-md-8">
          <div v-for="group in groups" :key="group.title" class="site-footer__group">
            <h2 class="site-footer__title">{{ group.title }}</h2>
            <ul class="site-footer__links">
              <li v-for="link in group.links" :key="link.label">
                <RouterLink :to="link.to">{{ link.label }}</RouterLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p class="site-footer__copyright">© 毛孩選物｜專題作品，僅供展示</p>
    </div>
  </footer>
</template>
