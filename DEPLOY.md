# Block Escape - Deployment Guide 🚀

## Local Development

### Method 1: Direct Open (Easiest)

Simply open the `index.html` file in your browser.

### Method 2: Using Startup Script

```bash
# macOS/Linux
./start-server.sh

# Windows (Python required)
python -m http.server 8000
```

Then visit `http://localhost:8000`

### Method 3: Other Tools

```bash
# Node.js http-server
npx http-server

# PHP
php -S localhost:8000

# VS Code Live Server Extension
# Right-click index.html → Open with Live Server
```

---

## Deploy to Cloud Platforms

### 1. GitHub Pages (Free)

**Steps:**

1. Create a new repository on GitHub
2. Upload all files to the repository
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/repository-name.git
   git push -u origin main
   ```
3. In repository settings:
   - Go to `Settings` → `Pages`
   - Select `main` branch as Source
   - Click `Save`
4. Wait a few minutes, then visit: `https://yourusername.github.io/repository-name/`

**Advantages:**
- ✅ Completely free
- ✅ Automatic HTTPS
- ✅ No server maintenance

---

### 2. Netlify (Free)

**Steps:**

1. Visit [netlify.com](https://netlify.com)
2. Sign up/login
3. Click "Add new site" → "Deploy manually"
4. Drag and drop project folder
5. Wait for deployment

**Or use Git auto-deploy:**

1. Connect GitHub repository
2. Select repository and branch
3. Click Deploy

**Advantages:**
- ✅ Super fast deployment (drag & drop)
- ✅ Automatic HTTPS
- ✅ Free custom domain
- ✅ Automatic builds

---

### 3. Vercel（免费）

**步骤：**

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel
```

**或通过网页：**

1. 访问 [vercel.com](https://vercel.com)
2. 导入 GitHub 仓库
3. 点击 Deploy

**Advantages:**
- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Instant deployment
- ✅ Preview deployments

---

### 4. Cloudflare Pages（免费）

**步骤：**

1. 访问 [pages.cloudflare.com](https://pages.cloudflare.com)
2. 连接 GitHub 账号
3. 选择仓库
4. 点击 "Begin setup"
5. 配置：
   - Build command: 留空
   - Build output directory: `/`
6. 点击 "Save and Deploy"

**优点：**
- ✅ 全球 CDN
- ✅ 无限带宽
- ✅ 自动 HTTPS
- ✅ 快速部署

---

### 5. 腾讯云静态网站托管

**步骤：**

1. 登录 [腾讯云](https://cloud.tencent.com/)
2. 开通静态网站托管服务
3. 上传文件
4. 配置域名（可选）

**优点：**
- ✅ 国内访问快
- ✅ 支持自定义域名
- ✅ 有免费额度

---

### 6. 阿里云 OSS

**步骤：**

1. 登录 [阿里云](https://www.aliyun.com/)
2. 创建 OSS Bucket
3. 设置为公共读
4. 上传文件
5. 开启静态网站托管
6. 配置 CDN（可选）

**优点：**
- ✅ 国内访问快
- ✅ 稳定可靠
- ✅ 按量付费

---

## 自定义域名

### GitHub Pages

1. 在仓库根目录创建 `CNAME` 文件
2. 文件内容为你的域名，如：`game.example.com`
3. 在域名 DNS 设置中添加 CNAME 记录：
   - 主机记录：`game`
   - 记录类型：`CNAME`
   - 记录值：`你的用户名.github.io`

### Netlify/Vercel/Cloudflare

在平台设置中直接添加自定义域名，按照提示配置 DNS 即可。

---

## 性能优化建议

### 1. 启用 Gzip 压缩

大多数平台自动启用，无需配置。

### 2. CDN 加速

- GitHub Pages：自带 CDN
- Netlify/Vercel/Cloudflare：自带全球 CDN
- 自建服务器：可使用 Cloudflare 或其他 CDN 服务

### 3. 缓存设置

在项目根目录创建 `_headers` 文件（Netlify）：

```
/*
  Cache-Control: public, max-age=31536000
  
/*.html
  Cache-Control: public, max-age=0, must-revalidate
```

---

## 移动端优化

游戏已默认支持移动端，无需额外配置。

### 添加到主屏幕图标

在 `index.html` 中添加：

```html
<link rel="apple-touch-icon" href="icon.png">
<link rel="icon" type="image/png" href="icon.png">
<meta name="theme-color" content="#667eea">
```

---

## 常见问题

### Q: 游戏无法保存进度？
A: 确保浏览器启用了 LocalStorage，不要使用无痕模式。

### Q: 移动端拖动不流畅？
A: 确保使用现代浏览器，避免在微信内置浏览器中打开（可选择在浏览器中打开）。

### Q: 如何修改关卡？
A: 编辑 `levels.js` 文件即可。

### Q: 可以商用吗？
A: 本项目采用 MIT 许可证，可自由使用、修改和商用。

---

## 技术支持

如有问题，欢迎提交 Issue 或联系开发者。

---

**祝部署顺利！** 🎉

