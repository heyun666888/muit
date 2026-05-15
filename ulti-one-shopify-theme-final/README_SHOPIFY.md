# ULTI ONE - Shopify Liquid 主题部署教程

## 项目概述

这是一个基于 ULTI ONE 高端压缩沙发销售网站重构的 Shopify Liquid 主题。

**在线预览（React 原版）**: https://kme7kzqzc1wk.space.minimaxi.com

---

## 第一部分：目录结构

```
shopify-theme/
├── layout/
│   └── theme.liquid          # 主布局文件（HTML head、body 结构）
├── sections/
│   ├── header.liquid          # 导航栏
│   ├── footer.liquid          # 页脚
│   ├── section-hero.liquid    # Hero 首屏区域
│   ├── section-philosophy.liquid  # 品牌理念
│   ├── section-technology.liquid   # 压缩技术介绍
│   ├── section-scenarios.liquid    # 使用场景
│   ├── section-products.liquid     # 产品列表
│   └── section-details.liquid      # 工艺细节
├── snippets/                   # 可复用组件片段
├── templates/
│   └── index.json             # 首页模板
├── assets/
│   ├── styles.css             # 编译后的 CSS 样式
│   └── theme.js               # JavaScript 交互逻辑
├── config/
│   └── settings_data.json     # 主题设置数据
└── locales/
    └── en.default.json         # 英文翻译文件
```

---

## 第二部分：部署到 Shopify

### 方式一： Shopify CLI 部署（推荐）

1. **安装 Shopify CLI**
   ```bash
   # macOS
   brew install shopify-cli

   # 或使用 npm
   npm install -g @shopify/cli
   ```

2. **登录 Shopify**
   ```bash
   shopify auth login
   ```

3. **创建主题**
   ```bash
   shopify theme init ulti-one-theme
   # 选择空主题或复制本项目文件
   ```

4. **推送主题到 Shopify**
   ```bash
   shopify theme push
   ```

### 方式二：手动上传

1. 登录 Shopify Admin
2. 进入 **Online Store > Themes**
3. 点击 **Add theme > Upload zip file**
4. 压缩 `shopify-theme` 文件夹为 zip 上传

### 方式三：GitHub + Shopify Connect

1. 将代码推送到 GitHub 仓库
2. 在 Shopify Admin 连接 GitHub
3. 设置自动部署

---

## 第三部分：修改内容

### 1. 修改文字内容

每个 section 文件中的 `settings` 部分定义了可编辑内容：

```liquid
{% schema %}
{
  "settings": [
    {
      "type": "text",
      "id": "title",
      "label": "Title",
      "default": "ULTI ONE"
    }
  ]
}
{% endschema %}
```

**通过 Shopify Admin 修改：**
1. 进入 **Online Store > Themes**
2. 点击 **Customize**
3. 选择要编辑的 Section
4. 修改右侧面板中的字段

### 2. 更换产品图片

在 `section-products.liquid` 中，每个 product block 有 `image_picker` 字段：

```liquid
{
  "type": "image_picker",
  "id": "image",
  "label": "Image"
}
```

**步骤：**
1. 在 Shopify Admin 进入 **Content > Files**
2. 上传新图片
3. 复制图片 URL
4. 在 Theme Editor 中粘贴到产品图片字段

### 3. 修改品牌名称

在以下位置修改：
- `layout/theme.liquid` - HTML title
- `sections/header.liquid` - Logo
- `sections/footer.liquid` - Footer brand

### 4. 修改联系方式

在 `sections/footer.liquid` 的 settings 中：
- `email` - 邮箱地址
- `phone` - 电话号码
- `address` - 地址

### 5. 添加/删除 Section

在 `templates/index.json` 中修改：
```json
{
  "sections": {
    "header": { "type": "header" },
    "hero": { "type": "hero" },
    // 添加新 section
    "new-section": { "type": "section-name" }
  }
}
```

---

## 第四部分：Shopify 后端集成

### 1. 连接产品数据

使用 Shopify 的产品对象替代静态数据：

```liquid
{% for product in collections['all'].products %}
  <div class="product-card">
    <img src="{{ product.featured_image | image_url }}" alt="{{ product.title }}">
    <h3>{{ product.title }}</h3>
    <p>{{ product.price | money }}</p>
  </div>
{% endfor %}
```

### 2. 添加到购物车

在产品详情弹窗中添加：

```liquid
<form method="post" action="/cart/add">
  <input type="hidden" name="id" value="{{ product.variants.first.id }}">
  <button type="submit" class="btn-primary">Add to Cart</button>
</form>
```

### 3. 接入 Shopify Storefront API

如需更复杂的交互，使用 Storefront API：

```javascript
// 在 theme.js 中
const storefrontAccessToken = 'your-token';
const domain = 'your-store.myshopify.com';

async function fetchProducts() {
  const query = `
    {
      products(first: 10) {
        edges {
          node {
            id
            title
            images(first: 3) {
              edges {
                node {
                  url
                }
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch(`https://${domain}/api/2024-01/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': storefrontAccessToken
    },
    body: JSON.stringify({ query })
  });

  return response.json();
}
```

---

## 第五部分：常用配置

### 颜色主题

在 `assets/styles.css` 的 CSS Custom Properties 中修改：

```css
:root {
  --color-arctic: #8BAABB;
  --color-midnight: #0A1628;
  --color-ice: #E8EEF2;
  --color-snow: #F8FAFB;
}
```

### 字体配置

在 `layout/theme.liquid` 的 Google Fonts 链接中修改：

```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

然后在 CSS 中更新：
```css
--font-serif: 'Your Font', Georgia, serif;
```

---

## 第六部分：本地开发

### 1. 设置本地环境

```bash
# 安装 Shopify CLI
npm install -g @shopify/cli

# 进入主题目录
cd shopify-theme

# 启动本地预览
shopify theme dev --store=your-store.myshopify.com
```

### 2. 实时预览更改

Shopify CLI 会提供本地预览 URL，修改文件后自动刷新。

---

## 第七部分：技术细节

### CSS 架构

- 所有样式编译到 `assets/styles.css`
- 使用 CSS Custom Properties 管理设计变量
- 响应式设计：移动优先

### JavaScript 功能

- 滚动动画（Intersection Observer）
- 导航栏滚动效果
- 产品弹窗交互
- 颜色选择器
- 移动端菜单

### Liquid 模板

- 使用 `{% schema %}` 定义可编辑设置
- 使用 `{%- for -%}` 循环产品
- 使用 `{{ | asset_url }}` 引用资源
- 使用 `{{ | image_url: width: 800 }}` 处理图片

---

## 技术支持

如需进一步定制开发，请联系开发者。

---

*最后更新：2026年5月15日*