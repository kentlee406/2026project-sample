export const formatPrice = (value) => `NT$${Number(value).toLocaleString('en-US')}`

export const formatWeight = (grams) => (grams >= 1000 ? `${grams / 1000}kg` : `${grams}g`)

export const fullName = (product) => `${product.name} ${formatWeight(product.weight)}`

/** 單位價格：飼料算每公斤，罐頭算每 100g */
export const unitPrice = (product) => {
  const base = product.type === 'dry' ? 1000 : 100
  return Math.round((product.price / product.weight) * base)
}

export const unitLabel = (product) => (product.type === 'dry' ? '每公斤' : '每 100g')

/** 依寵物種類顯示年齡，例如「成犬」「高齡貓」 */
export const ageLabel = (age, pet) => {
  const animal = pet === 'dog' ? '犬' : '貓'
  return age === '高齡' ? `高齡${animal}` : `${age[0]}${animal}`
}
