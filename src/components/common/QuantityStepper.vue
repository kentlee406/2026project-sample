<script setup>
const props = defineProps({
  modelValue: { type: Number, required: true },
  min: { type: Number, default: 1 },
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="stepper">
    <button type="button" aria-label="減少數量" :disabled="modelValue <= props.min"
      @click="emit('update:modelValue', modelValue - 1)">−</button>
    <span aria-live="polite">{{ modelValue }}</span>
    <button type="button" aria-label="增加數量" @click="emit('update:modelValue', modelValue + 1)">+</button>
  </div>
</template>
