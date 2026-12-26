<script setup>
import { favoriteProducts } from '../stores/favorites'
import PageBanner from '../components/common/PageBanner.vue'
import ProductCard from '../components/product/ProductCard.vue'
</script>

<template>
  <PageBanner title="我的收藏" description="先收起來，之後再慢慢比較。" :trail="[{ label: '收藏清單' }]" />
  <div class="container section">
    <div v-if="favoriteProducts.length" class="row g-3">
      <div v-for="product in favoriteProducts" :key="product.id" class="col-6 col-md-4 col-lg-3">
        <ProductCard :product="product" />
      </div>
    </div>
    <div v-else class="empty-state">
      <p>還沒有收藏的商品。在商品卡片右上角點愛心，就能收進這裡。</p>
      <RouterLink to="/products" class="btn btn-primary">去逛逛</RouterLink>
    </div>
  </div>
</template>
