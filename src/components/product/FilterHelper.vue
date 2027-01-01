<script setup>
// 篩選條件的輔助輸入：輸入體重或年齡，由父層換算成對應的選項
defineProps({
  label: { type: String, required: true },
  unit: { type: String, required: true },
  title: { type: String, required: true },
  result: { type: String, default: '' }, // 判斷結果，供螢幕報讀器朗讀
})
const value = defineModel({ type: [Number, String], default: '' })
</script>

<template>
  <div class="filter-helper">
    <label class="filter-helper__field">
      {{ label }}
      <input v-model.number="value" type="number" min="0" step="any" inputmode="decimal" class="form-control" />
      {{ unit }}
    </label>
    <p class="filter-helper__title">{{ title }}</p>
    <p class="filter-helper__note"><slot /></p>
    <span class="visually-hidden" role="status">{{ result && `判斷結果：${result}` }}</span>
  </div>
</template>
