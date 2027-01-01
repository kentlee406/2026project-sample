export const categories = [
  { key: 'dog-food', label: '狗飼料', pet: 'dog', type: 'dry', icon: 'dog' },
  { key: 'dog-can', label: '狗罐頭', pet: 'dog', type: 'can', icon: 'bowl' },
  { key: 'cat-food', label: '貓飼料', pet: 'cat', type: 'dry', icon: 'cat' },
  { key: 'cat-can', label: '貓罐頭', pet: 'cat', type: 'can', icon: 'fish' },
]

export const getCategory = (key) => categories.find((c) => c.key === key)

export const healthNeeds = {
  dog: ['無穀', '低敏', '皮膚毛髮保健', '腸胃保健', '體重控制', '關節保健'],
  cat: ['無穀', '低敏', '皮膚毛髮保健', '腸胃保健', '體重控制', '泌尿道保健', '化毛'],
}

export const bodySizes = ['小型', '中型', '大型']
export const ageStages = ['幼年', '成年', '高齡']

// 輸入體重（公斤）或年齡（歲）換算成上述選項；未填或無效時回傳空字串（不限）
const isValid = (value) => typeof value === 'number' && value >= 0

export const sizeFromWeight = (kg) => {
  if (!isValid(kg) || kg === 0) return ''
  if (kg <= 10) return '小型'
  return kg < 25 ? '中型' : '大型'
}

export const stageFromAge = (years) => {
  if (!isValid(years)) return ''
  if (years < 1) return '幼年'
  return years < 7 ? '成年' : '高齡'
}

// 排除成分：以主要成分名稱比對
export const excludeOptions = {
  雞肉: ['雞肉', '雞胸肉', '雞肝', '雞湯'],
  牛肉: ['牛肉'],
  羊肉: ['羊肉'],
  魚類: ['鮭魚', '鱈魚', '鮪魚', '魚湯'],
  穀物: ['糙米', '米', '燕麥', '大麥'],
}

export const budgetOptions = [
  { value: 0, label: '不限' },
  { value: 500, label: 'NT$500 以下' },
  { value: 1000, label: 'NT$1,000 以下' },
  { value: 1500, label: 'NT$1,500 以下' },
]
