import { onScopeDispose, ref } from 'vue'

export function useMediaQuery(query) {
  const media = window.matchMedia(query)
  const matches = ref(media.matches)
  const update = (event) => (matches.value = event.matches)
  media.addEventListener('change', update)
  // 第二個參數 true：在 store（元件外）呼叫時不發出警告
  onScopeDispose(() => media.removeEventListener('change', update), true)
  return matches
}

/** 螢幕寬度低於 768px */
export const useIsMobile = () => useMediaQuery('(max-width: 767.98px)')
