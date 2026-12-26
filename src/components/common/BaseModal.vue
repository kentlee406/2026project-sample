<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'

defineProps({ title: { type: String, required: true } })
const emit = defineEmits(['close'])

const dialog = ref(null)
const onKeydown = (event) => event.key === 'Escape' && emit('close')

onMounted(() => {
  document.body.classList.add('overflow-hidden')
  window.addEventListener('keydown', onKeydown)
  dialog.value.focus()
})
onUnmounted(() => {
  document.body.classList.remove('overflow-hidden')
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div ref="dialog" class="modal d-block" tabindex="-1" role="dialog" aria-modal="true" :aria-label="title"
    @click.self="emit('close')">
    <div class="modal-dialog modal-dialog-centered app-modal" @click.self="emit('close')">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title h5">{{ title }}</h2>
          <button type="button" class="icon-btn" aria-label="關閉" @click="emit('close')">
            <AppIcon name="close" />
          </button>
        </div>
        <div class="modal-body">
          <slot />
        </div>
      </div>
    </div>
  </div>
  <div class="modal-backdrop show" />
</template>
