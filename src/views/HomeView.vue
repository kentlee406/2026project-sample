<script setup>
import { articles } from '../data/articles'
import { categories } from '../data/categories'
import { getProduct, products } from '../data/products'
import { maxCompare } from '../stores/compare'
import AppIcon from '../components/common/AppIcon.vue'
import ArticleCard from '../components/product/ArticleCard.vue'
import ProductCard from '../components/product/ProductCard.vue'

const featured = [1, 6, 3, 12].map(getProduct)
const countOf = (key) => products.filter((p) => p.category === key).length
</script>

<template>
  <section class="hero">
    <div class="container">
      <div class="row align-items-center g-4">
        <div class="col-12 col-lg-6">
          <h1 class="hero__title">選得明白，<br />寵得更好</h1>
          <p class="hero__lead">統一格式的成分與營養資訊、並排比較、每公斤價格自動換算。讓每一次選購，都更貼近毛孩的真正需求。</p>
          <div class="d-flex flex-wrap gap-2">
            <RouterLink to="/products" class="btn btn-primary btn-lg">開始選購 →</RouterLink>
            <RouterLink to="/compare" class="btn btn-outline-primary btn-lg">比較商品</RouterLink>
          </div>
        </div>
        <div class="col-12 col-lg-6">
          <div class="hero__art">
            <svg viewBox="0 0 472 400" role="img" aria-label="兩隻貓咪的插畫">
              <ellipse class="hero__shadow" cx="236" cy="388" rx="196" ry="32" />
              <g class="hero__cat">
                <path d="M126 390c0-90 20-140 56-160-28-14-40-44-38-70l12-66 34 36q18-4 36 0l36-36 10 66c2 28-10 56-36 70 34 22 46 80 46 160z" />
                <path d="M270 390c0-70 16-106 42-120-22-12-30-30-28-52l8-54 28 32q14-4 28 0l28-32 8 56c2 22-8 40-28 50 28 16 48 56 48 120z" />
              </g>
              <g class="hero__eye">
                <circle cx="186" cy="194" r="5" /><circle cx="222" cy="194" r="5" />
                <circle cx="326" cy="252" r="4" /><circle cx="356" cy="252" r="4" />
              </g>
              <g class="hero__nose">
                <ellipse cx="204" cy="212" rx="8" ry="6" /><ellipse cx="342" cy="266" rx="7" ry="5" />
              </g>
            </svg>
            <span class="hero__badge hero__badge--price"><AppIcon name="calculator" :size="16" /> 每公斤 <strong>NT$527</strong></span>
            <span class="hero__badge hero__badge--tag"><AppIcon name="check-circle" :size="16" /> 無穀・低敏</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section__head">
        <h2>依分類挑選</h2>
        <RouterLink to="/products">查看全部商品</RouterLink>
      </div>
      <div class="row g-3">
        <div v-for="category in categories" :key="category.key" class="col-6 col-md-3">
          <RouterLink :to="{ path: '/products', query: { category: category.key } }" class="category-card">
            <AppIcon :name="category.icon" :size="32" />
            <strong>{{ category.label }}</strong>
            <small>{{ countOf(category.key) }} 件商品</small>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--cream">
    <div class="container">
      <h2 class="mb-4">更聰明的選購方式</h2>
      <div class="row g-4">
        <div v-for="feature in [
          { icon: 'sliders', title: '篩選與推薦', text: '依體型、年齡、健康需求與預算篩選，並依符合程度推薦。' },
          { icon: 'list', title: '統一成分規格', text: '每款商品都用相同格式呈現成分與營養資訊。' },
          { icon: 'columns', title: '並排比較', text: `最多 ${maxCompare} 款商品並排，差異一眼看清楚。` },
          { icon: 'calculator', title: '單位價格換算', text: '自動換算每公斤價格，比較真實成本。' },
        ]" :key="feature.title" class="col-12 col-sm-6 col-lg-3">
          <AppIcon :name="feature.icon" :size="24" class="text-accent" />
          <h3 class="h6 mt-3">{{ feature.title }}</h3>
          <p class="text-body-secondary mb-0">{{ feature.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section__head">
        <h2>本月精選</h2>
        <RouterLink to="/products">查看全部商品</RouterLink>
      </div>
      <div class="row g-3">
        <div v-for="product in featured" :key="product.id" class="col-6 col-lg-3">
          <ProductCard :product="product" />
        </div>
      </div>
    </div>
  </section>

  <section class="section pt-0">
    <div class="container">
      <div class="section__head">
        <h2>選購指南</h2>
        <RouterLink to="/guide">所有文章</RouterLink>
      </div>
      <div class="row g-4">
        <div v-for="article in articles.slice(0, 3)" :key="article.id" class="col-12 col-md-4">
          <ArticleCard :article="article" />
        </div>
      </div>
    </div>
  </section>
</template>
