# 毛孩選物

寵物食品電商前台，使用 Vue 3 + Vite + Bootstrap 5 + Sass 製作。畫面依[網站原型](https://claude.ai/artifact/Rpc9k6PnLCbT3iFFeMXY7g#home)，操作流程依[流程圖](https://miro.com/app/board/uXjVECKJCbs=/)。

本專案**不串接 API**：商品與文章是 `src/data/` 裡的假資料，會員、購物車、收藏、比較列、訂單都存在瀏覽器的 `localStorage`。

## 開始使用

```bash
npm install
npm run dev      # 開發伺服器
npm run build    # 打包到 dist/
npm run preview  # 預覽打包結果
```

示範帳號：`demo@maohai.tw` / `123456`

## 專案結構

```
src/
├─ main.js            進入點
├─ App.vue            版面骨架（Header、RouterView、Footer、全站浮層）
├─ router/            路由表與登入守衛
├─ views/             頁面元件（一個路由對應一個檔案）
├─ components/
│  ├─ layout/         全站版面
│  ├─ common/         跨頁共用的 UI
│  └─ product/        商品與文章相關
├─ stores/            以 reactive 實作的全域狀態
├─ composables/       組合式函式
├─ data/              假資料與設定值
├─ utils/             格式化、搜尋、localStorage
├─ api/axios.js       串接API
└─ scss/              樣式（7-1 pattern）

```

### SCSS（7-1 pattern）

| 資料夾        | 內容                                                            |
| ------------- | --------------------------------------------------------------- |
| `abstracts/`  | 變數（色彩、間距、斷點）、mixin、Bootstrap 變數覆寫；不輸出 CSS |
| `vendors/`    | Bootstrap 5（只引入用到的模組）                                 |
| `base/`       | 全域元素與文字樣式                                              |
| `layout/`     | Header、Footer、區塊版面                                        |
| `components/` | 按鈕、卡片、標籤、浮層、分頁                                     |
| `pages/`      | 各頁面專屬樣式                                                  |
| `themes/`     | 色調輔助類別                                                    |

`scss/main.scss` 依序引入上述檔案。樣式集中在 `scss/`，Vue 元件內不寫 `<style>`。

**間距規範**：margin、padding、gap 一律使用 4 的倍數，請優先用 `$space-*` 變數。模板中的 Bootstrap 間距類別（`*-1`～`*-5` = 4、8、16、24、48px）也符合此規則。Bootstrap 預設非 4 倍數的元件內距已在 `abstracts/_bootstrap-variables.scss` 覆寫。

**卡片等高**：卡片列表請用 `card-grid` 包住，不要用 `row`／`col-*`。例如 `card-grid card-grid--2 card-grid--md-3 gap-3` 代表手機 2 欄、768px 以上 3 欄，整組卡片在任何寬度都會等高。

## 元件使用規劃

### layout（全站版面，只在 `App.vue` 使用；`SearchPanel`、`UserMenu` 由 `AppHeader` 使用）

| 元件           | 說明                                                        |
| -------------- | ----------------------------------------------------------- |
| `AppHeader`    | 主選單與功能鈕。寬度 ≥ 768px 固定於上方，< 768px 固定於下方 |
| `SearchPanel`  | 搜尋框與即時結果（手機版往上展開）                          |
| `UserMenu`     | 登入後的會員下拉選單：收藏、訂單查詢、登出（桌面版）        |
| `AppFooter`    | 頁尾連結                                                    |
| `AuthModal`    | 登入／註冊視窗                                              |
| `CompareBar`   | 底部比較列，顯示已選數量                                    |
| `FloatingCart` | 桌面版浮動購物車鈕                                          |

### common（共用 UI）

| 元件              | 主要 props / events                        | 使用處                      |
| ----------------- | ------------------------------------------ | --------------------------- |
| `AppIcon`         | `name`、`size`                             | 全站 SVG 圖示               |
| `BaseModal`       | `title`；`@close`；預設 slot               | `AuthModal`、`ConfirmModal` |
| `ConfirmModal`    | 由 `askConfirm()` 開啟                     | 清空購物車                  |
| `ToastMessage`    | 由 `showToast()` 顯示                      | 全站提示                    |
| `PageBanner`      | `title`、`description`、`trail`；預設 slot | 各內頁標題與麵包屑          |
| `QuantityStepper` | `v-model`、`min`                           | 商品詳情、購物車            |
| `CheckoutSteps`   | `current`（1～4）                          | 結帳、付款、完成            |
| `OrderSummary`    | `order`                                    | 付款、完成、訂單查詢        |
| `BasePagination`  | `v-model`、`page-count`、`label`           | 商品列表                    |

### product

| 元件          | 主要 props / events             | 使用處                 |
| ------------- | ------------------------------- | ---------------------- |
| `ProductCard` | `product`、`bestLabel`          | 首頁、列表、詳情、收藏 |
| `FilterPanel` | `category`、`filters`；`@reset` | 商品列表               |
| `FilterHelper` | `v-model`、`label`、`unit`、`title`、`result`；預設 slot | `FilterPanel`（輸入體重／年齡判斷選項） |
| `ArticleCard` | `article`                       | 首頁、選購指南         |

### 狀態（stores）

| 檔案           | 內容                                      |
| -------------- | ----------------------------------------- |
| `auth.js`      | 登入、註冊、登出；`ensureLogin()`         |
| `cart.js`      | 購物車（每位會員一份），數量小於 1 即移除 |
| `favorites.js` | 收藏清單（每位會員一份）                  |
| `compare.js`   | 比較列與數量上限                          |
| `orders.js`    | 建立訂單、付款狀態、查詢                  |
| `ui.js`        | 登入視窗、搜尋、提示、確認框              |

## 路由表

使用 `createWebHashHistory`，部署到任何靜態主機都不需額外設定。

| 路徑                       | name             | 頁面元件            | 需登入 | 說明                                                                    |
| -------------------------- | ---------------- | ------------------- | :----: | ----------------------------------------------------------------------- |
| `/`                        | `home`           | `HomeView`          |        | 首頁                                                                    |
| `/products`                | `products`       | `ProductListView`   |        | 商品列表。`?category=dog-food｜dog-can｜cat-food｜cat-can`、`?q=關鍵字`、`?page=頁碼`、`?sort=price-asc`（價格由低到高，預設由高到低） |
| `/products/:id`            | `product`        | `ProductDetailView` |        | 商品詳情                                                                |
| `/compare`                 | `compare`        | `CompareView`       |        | 商品比較                                                                |
| `/guide`                   | `guide`          | `GuideView`         |        | 選購指南                                                                |
| `/guide/:id`               | `article`        | `ArticleView`       |        | 文章內頁                                                                |
| `/cart`                    | `cart`           | `CartView`          |   ✓    | 購物車                                                                  |
| `/checkout`                | `checkout`       | `CheckoutView`      |   ✓    | 填寫資料與付款方式                                                      |
| `/payment/:orderNo`        | `payment`        | `PaymentView`       |   ✓    | 確認付款                                                                |
| `/order-complete/:orderNo` | `order-complete` | `OrderCompleteView` |   ✓    | 訂單成立                                                                |
| `/orders`                  | `orders`         | `OrderLookupView`   |   ✓    | 訂單查詢                                                                |
| `/favorites`               | `favorites`      | `FavoritesView`     |   ✓    | 收藏清單                                                                |
| `/faq`                     | `faq`            | `ComingSoonView`    |        | 常見問題（內容待補）                                                    |
| `/contact`                 | `contact`        | `ComingSoonView`    |        | 聯絡我們（內容待補）                                                    |

除首頁外的頁面皆為延遲載入。未登入進入需登入的頁面時會開啟登入視窗，登入後自動前往原目標。

**新增頁面**：在 `views/` 建立元件 → 在 `router/index.js` 加入路由（需登入加 `meta.requiresAuth`）→ 需要專屬樣式時在 `scss/pages/` 新增檔案並於 `main.scss` 引入。

## 響應式規則（斷點 768px）

| 項目         | < 768px    | ≥ 768px    |
| ------------ | ---------- | ---------- |
| Header       | 固定於下方 | 固定於上方 |
| 商品比較上限 | 2 項       | 3 項       |

在手機寬度時，原本已選的第 3 項只是暫不顯示，放寬視窗後會再出現。

## 可調整的設定

`src/data/config.js`：運費 `SHIPPING_FEE`、商品列表每頁數量 `PRODUCTS_PER_PAGE`、登入限制 `REQUIRE_LOGIN`、示範帳號 `DEMO_USER`。

> 這是展示用專案，帳號密碼以明文存在瀏覽器，付款流程不會真的扣款，請勿輸入真實資料。
