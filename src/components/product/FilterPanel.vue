<script setup>
import { computed, ref } from 'vue'
import { ageStages, bodySizes, budgetOptions, excludeOptions, healthNeeds } from '../../data/categories'
import { ageLabel } from '../../utils/format'

const props = defineProps({
  category: { type: Object, default: null }, // null 代表「全部商品」
  filters: { type: Object, required: true },
})
const emit = defineEmits(['reset'])

// 手機版預設收合，避免商品被篩選條件擠到下方
const open = ref(false)
const pet = computed(() => props.category?.pet)

function toggle(list, value) {
  const index = list.indexOf(value)
  if (index === -1) list.push(value)
  else list.splice(index, 1)
}
</script>

<template>
  <aside class="filter-panel" :class="{ 'is-open': open }">
    <div class="filter-panel__head">
      <h2>篩選條件</h2>
      <div class="d-flex gap-3">
        <button type="button" class="link-btn" @click="emit('reset')">清除全部</button>
        <button type="button" class="link-btn filter-panel__toggle" :aria-expanded="open" @click="open = !open">
          {{ open ? '收合' : '展開' }}
        </button>
      </div>
    </div>

    <fieldset v-if="!category">
      <legend>寵物種類</legend>
      <button v-for="option in [['', '不限'], ['dog', '狗'], ['cat', '貓']]" :key="option[1]" type="button" class="chip"
        :class="{ 'is-active': filters.pet === option[0] }" @click="filters.pet = option[0]">{{ option[1] }}</button>
      <p class="filter-panel__hint">想依體型、年齡、健康需求挑選，請點上方的飼料分類；罐頭則可以篩選主食罐、副食罐。</p>
    </fieldset>

    <fieldset v-else-if="category.type === 'can'">
      <legend>罐頭用途</legend>
      <button v-for="option in ['', '主食罐', '副食罐']" :key="option" type="button" class="chip"
        :class="{ 'is-active': filters.purpose === option }" @click="filters.purpose = option">{{ option || '不限' }}</button>
      <p class="filter-panel__hint">
        <strong>主食罐</strong>：營養完整均衡，可以當正餐長期吃。<br />
        <strong>副食罐</strong>：當點心或拌飼料用，不建議長期當正餐。
      </p>
      <p class="filter-panel__hint">罐頭依每 100g 價格由低到高排列，主食罐和副食罐各自最便宜的一款會標示「最划算」。</p>
    </fieldset>

    <template v-else>
      <fieldset v-if="pet === 'dog'">
        <legend>體型 <RouterLink to="/guide/3">不知道體型？</RouterLink></legend>
        <button type="button" class="chip" :class="{ 'is-active': !filters.size }" @click="filters.size = ''">不限</button>
        <button v-for="size in bodySizes" :key="size" type="button" class="chip"
          :class="{ 'is-active': filters.size === size }" @click="filters.size = size">{{ size }}犬</button>
        <p class="filter-panel__hint">小型 10kg 以下・中型 10～25kg・大型 25kg 以上</p>
      </fieldset>
      <fieldset>
        <legend>年齡</legend>
        <button type="button" class="chip" :class="{ 'is-active': !filters.age }" @click="filters.age = ''">不限</button>
        <button v-for="age in ageStages" :key="age" type="button" class="chip"
          :class="{ 'is-active': filters.age === age }" @click="filters.age = age">{{ ageLabel(age, pet) }}</button>
        <p class="filter-panel__hint">1 歲以下為幼年・1～7 歲為成年・7 歲以上為高齡</p>
      </fieldset>
      <fieldset>
        <legend>健康需求（可複選）</legend>
        <button v-for="need in healthNeeds[pet]" :key="need" type="button" class="chip"
          :class="{ 'is-active': filters.needs.includes(need) }" :aria-pressed="filters.needs.includes(need)"
          @click="toggle(filters.needs, need)">{{ need }}</button>
      </fieldset>
      <fieldset>
        <legend>排除成分（可複選）</legend>
        <button v-for="name in Object.keys(excludeOptions)" :key="name" type="button" class="chip"
          :class="{ 'is-active': filters.exclude.includes(name) }" :aria-pressed="filters.exclude.includes(name)"
          @click="toggle(filters.exclude, name)">{{ name }}</button>
      </fieldset>
      <fieldset>
        <legend>預算（每包）</legend>
        <select v-model.number="filters.budget" class="form-select" aria-label="預算">
          <option v-for="option in budgetOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
        </select>
      </fieldset>
    </template>
  </aside>
</template>
