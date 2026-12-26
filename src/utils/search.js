import { getCategory } from '../data/categories'
import { products } from '../data/products'

/** 比對名稱、品牌、分類與主要成分 */
export function searchProducts(keyword) {
  const q = keyword.trim().toLowerCase()
  if (!q) return []
  return products.filter((p) =>
    [p.name, p.brand, getCategory(p.category).label, ...p.ingredients].some((text) => text.toLowerCase().includes(q)),
  )
}
