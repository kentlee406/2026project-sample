<script setup>
defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 20 },
})

const paths = {
  paw: 'M7 11.5a1.6 2 0 1 0 0-.1M10 7.5a1.6 2 0 1 0 0-.1M14.5 7.5a1.6 2 0 1 0 0-.1M17.5 11.5a1.6 2 0 1 0 0-.1M12 13c-2.5 0-5 3-4 5s2.500.8 4 .8 3 1.200 4-.8-1.500-5-4-5z',
  dog: 'M7 5 3 7l1.500 6 2-1V16a5.500 4.500 0 0 0 11 0v-4l2 1L21 7l-4-2c-3-1.500-7-1.500-10 0zM9.500 11.500v.1M14.500 11.500v.1M10.500 15h3L12 17z',
  cat: 'M5 4l4 3h6l4-3v9c0 4-3 7-7 7s-7-3-7-7zM9 12v.1M15 12v.1M11 15h2l-1 1.500zM2 14l4 1M2 18l4-1M22 14l-4 1M22 18l-4-1',
  bowl: 'M3 8h18l-3 9H6zM6 12h12',
  fish: 'M3 12c3-5 10-6 14 0-4 6-11 5-14 0zM17 12l4-4v8zM7 11v.1M11 9c2 2 2 4 0 6',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  heart: 'M12 20S4 15 4 9.500C4 6 8 4 12 8c4-4 8-2 8 1.500C20 15 12 20 12 20z',
  bag: 'M5 8h14l-1 13H6zM9 10V6a3 3 0 0 1 6 0v4',
  user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 4-6 8-6s8 2 8 6',
  'user-check': 'M11 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3-6 7-6M14 18l2.500 2.500L21 16',
  logout: 'M14 8V4H4v16h10v-4M9 12h12M17 8l4 4-4 4',
  home: 'M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6',
  menu: 'M4 6h16M4 12h16M4 18h16',
  box: 'M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10M8 5l8 4',
  cutlery: 'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M18 3c-3 2-4 6-3 10h3v8z',
  sliders: 'M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M20 17h0M16 5v4M10 10v4M18 15v4',
  list: 'M4 4h6v6H4zM4 14h6v6H4zM14 5h6M14 9h4M14 15h6M14 19h4',
  columns: 'M4 4h16v16H4zM9.300 4v16M14.700 4v16',
  calculator: 'M6 3h12v18H6zM9 7h6M9 12h.1M12 12h.1M15 12h.1M9 16h.1M12 16h.1M15 16h.1',
  check: 'M5 12l5 5L19 7',
  'check-circle': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6',
  'file-search': 'M13 3H5v18h7M13 3l5 5v3M13 3v5h5M16 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18.500 19.500 21 22',
  leaf: 'M5 19C3 9 9 4 20 4c0 11-5 17-15 15zM4 21l9-10',
  ruler: 'M3 5h18M3 3v4M21 3v4M3 11h18v8H3zM7 11v3M11 11v4M15 11v3',
  swap: 'M4 8h15l-4-4M20 16H5l4 4',
  tag: 'M3 3h8l10 10-8 8L3 11zM7.500 7.500v.1',
  plus: 'M12 5v14M5 12h14',
  close: 'M6 6l12 12M18 6 6 18',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
  arrow: 'M4 12h16M14 6l6 6-6 6',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8v.1',
  'chevron-up': 'M6 15l6-6 6 6',
  'chevron-down': 'M6 9l6 6 6-6',
  'chevron-left': 'M15 6l-6 6 6 6',
  'chevron-right': 'M9 6l6 6-6 6',
}
</script>

<template>
  <svg class="app-icon" :width="size" :height="size" viewBox="0 0 24 24" aria-hidden="true">
    <path :d="paths[name]" />
  </svg>
</template>
