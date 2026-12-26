<script setup>
import { ui } from '../../stores/ui'
</script>

<template>
  <div class="app-toast" role="status" aria-live="polite">
    <span v-if="ui.toast" class="app-toast__body">{{ ui.toast }}</span>
  </div>
</template>
