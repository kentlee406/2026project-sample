<script setup>
import { ui } from '../../stores/ui'
import BaseModal from './BaseModal.vue'

function confirm() {
  ui.confirm.onConfirm()
  ui.confirm = null
}
</script>

<template>
  <BaseModal v-if="ui.confirm" :title="ui.confirm.title" @close="ui.confirm = null">
    <p>{{ ui.confirm.message }}</p>
    <div class="d-flex justify-content-end gap-2">
      <button type="button" class="btn btn-outline-primary" @click="ui.confirm = null">取消</button>
      <button type="button" class="btn btn-primary" @click="confirm">{{ ui.confirm.confirmText }}</button>
    </div>
  </BaseModal>
</template>
