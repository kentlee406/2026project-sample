<script setup>
import { computed, ref, watch } from 'vue'
import {
  ageStages, bodySizes, budgetOptions, excludeOptions, healthNeeds, sizeFromWeight, stageFromAge,
} from '../../data/categories'
import { ageLabel } from '../../utils/format'
import FilterHelper from './FilterHelper.vue'

const props = defineProps({
  category: { type: Object, default: null }, // null 代表「全部商品」
  filters: { type: Object, required: true },
})
const emit = defineEmits(['reset'])

// 手機版預設收合，避免商品被篩選條件擠到下方
const open = ref(false)
const pet = computed(() => props.category?.pet)

// 「不知道體型？」「不知道年齡階段？」展開的輔助輸入，輸入後自動選取對應選項
const sizeHelperOpen = ref(false)
const ageHelperOpen = ref(false)
const weight = ref('')
const years = ref('')

function setWeight(value) {
  weight.value = value
  props.filters.size = sizeFromWeight(value)
}

function setYears(value) {
  years.value = value
  props.filters.age = stageFromAge(value)
}

// 改為手動選取或清除條件時，清空與選項不符的輸入值
watch(() => props.filters.size, (size) => {
  if (size !== sizeFromWeight(weight.value)) weight.value = ''
})
watch(() => props.filters.age, (age) => {
  if (age !== stageFromAge(years.value)) years.value = ''
})

watch(() => props.category?.key, () => {
  sizeHelperOpen.value = false
  ageHelperOpen.value = false
})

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
      <p class="filter-panel__hint">主食罐和副食罐各自每 100g 價格最低的一款會標示「最划算」。</p>
    </fieldset>

    <template v-else>
      <fieldset v-if="pet === 'dog'">
        <legend>
          體型
          <button type="button" class="link-btn" :aria-expanded="sizeHelperOpen" @click="sizeHelperOpen = !sizeHelperOpen">不知道體型？</button>
        </legend>
        <button type="button" class="chip" :class="{ 'is-active': !filters.size }" @click="filters.size = ''">不限</button>
        <button v-for="size in bodySizes" :key="size" type="button" class="chip"
          :class="{ 'is-active': filters.size === size }" @click="filters.size = size">{{ size }}犬</button>
        <FilterHelper v-if="sizeHelperOpen" :model-value="weight" label="毛孩體重" unit="公斤" title="輸入體重，幫你判斷體型"
          :result="weight !== '' && filters.size ? `${filters.size}犬` : ''" @update:model-value="setWeight">
          還在長大的幼犬，請填「預估成犬體重」。不確定的話，可以參考父母犬的體重，或問問獸醫。
        </FilterHelper>
      </fieldset>
      <fieldset>
        <legend>
          年齡
          <button type="button" class="link-btn" :aria-expanded="ageHelperOpen" @click="ageHelperOpen = !ageHelperOpen">不知道年齡階段？</button>
        </legend>
        <button type="button" class="chip" :class="{ 'is-active': !filters.age }" @click="filters.age = ''">不限</button>
        <button v-for="age in ageStages" :key="age" type="button" class="chip"
          :class="{ 'is-active': filters.age === age }" @click="filters.age = age">{{ ageLabel(age, pet) }}</button>
        <FilterHelper v-if="ageHelperOpen" :model-value="years" label="毛孩年齡" unit="歲" title="輸入年齡，幫你判斷年齡階段"
          :result="years !== '' && filters.age ? ageLabel(filters.age, pet) : ''" @update:model-value="setYears">
          領養時不知道確切年齡？可以看獸醫病歷上的推估年齡。<template v-if="pet === 'dog'">大型犬老得比較快，5～6 歲就可以開始留意高齡犬配方。</template>
        </FilterHelper>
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
