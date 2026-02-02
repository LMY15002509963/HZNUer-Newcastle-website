# GitHub Pages 部署指南

## 快速部署步骤

### 方式一：通过 GitHub 网页界面（最简单）

1. **创建 GitHub 仓库**
   - 访问 https://github.com/new
   - 仓库名称建议：`hangzhou-uni-photo-gallery`
   - 选择 Public（公开）或 Private（私有）
   - 点击 "Create repository"

2. **上传文件**
   - 点击 "uploading an existing file" 链接
   - 将以下文件拖拽到上传区域：
     - `index.html`
     - `styles.css`
     - `app.js`
     - `README.md`
   - 填写提交信息："Initial commit - 杭州师范大学访学团照片集"
   - 点击 "Commit changes"

3. **启用 GitHub Pages**
   - 点击仓库顶部的 "Settings" 标签
   - 在左侧菜单找到 "Pages"（在 "Code and automation" 部分）
   - 在 "Source" 部分：
     - 在 "Branch" 下拉菜单中选择 "main"
     - 在文件夹下拉菜单中选择 "/(root)"
   - 点击 "Save"

4. **等待部署完成**
   - GitHub 会自动构建和部署网站（通常需要 1-2 分钟）
   - 部署成功后，你会在 Pages 页面顶部看到你的网站地址

5. **访问网站**
   - 你的网站地址格式为：`https://你的GitHub用户名.github.io/hangzhou-uni-photo-gallery/`
   - 例如：`https://johnsmith.github.io/hangzhou-uni-photo-gallery/`

### 方式二：通过 Git 命令行（推荐给开发者）

```bash
# 1. 初始化 Git 仓库
cd "e:\澳大利亚留学\网页测试"
git init

# 2. 添加所有文件到暂存区
git add .

# 3. 创建初始提交
git commit -m "Initial commit - 杭州师范大学访学团照片集"

# 4. 创建 GitHub 仓库（在 GitHub 网页上操作完成后）
#    然后添加远程仓库（替换下面的 URL）
git remote add origin https://github.com/你的用户名/hangzhou-uni-photo-gallery.git

# 5. 重命名分支为 main
git branch -M main

# 6. 推送到 GitHub
git push -u origin main

# 7. 按照方式一的步骤 3-5 启用 GitHub Pages
```

## 自定义域名（可选）

如果你想使用自己的域名：

1. 在 GitHub Pages 设置中点击 "Custom domain"
2. 输入你的域名（例如：`photos.hangzhou.edu.cn`）
3. 在你的域名 DNS 设置中添加 CNAME 记录：
   - 主机记录：`photos`（或你想要的子域名）
   - 记录值：`你的用户名.github.io`
   - TTL：600

## 更新网站

当你修改了文件后：

```bash
# 添加所有修改的文件
git add .

# 提交修改
git commit -m "更新内容描述"

# 推送到 GitHub
git push
```

GitHub Pages 会自动检测到更新并重新部署。

## 故障排除

### 问题 1：网站显示 404

**原因**：可能是仓库为私有且未正确配置

**解决方案**：
- 检查 GitHub Pages 设置中的分支和文件夹是否正确
- 确保仓库至少包含 `index.html` 文件
- 等待 1-2 分钟让 GitHub 完成部署

### 问题 2：样式丢失

**原因**：CSS 文件路径不正确

**解决方案**：
- 确认 `styles.css` 文件在仓库根目录
- 检查 `index.html` 中的链接：`<link rel="stylesheet" href="styles.css">`

### 问题 3：JavaScript 功能不工作

**原因**：JavaScript 文件路径不正确或代码错误

**解决方案**：
- 确认 `app.js` 文件在仓库根目录
- 检查浏览器控制台是否有错误信息（按 F12）
- 确认 `index.html` 中的脚本标签：`<script src="app.js"></script>`

### 问题 4：部署超时

**原因**：文件过大或网络问题

**解决方案**：
- 单个文件大小不要超过 25MB
- 确保网络连接稳定
- 检查 GitHub Status 页面是否有服务问题

## 高级功能

### 添加自定义域名

参考"自定义域名"部分。

### 使用自定义 404 页面

创建 `404.html` 文件：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>页面未找到 - 杭州师范大学访学团</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div style="text-align: center; padding: 100px 20px;">
        <h1 style="font-size: 100px;">404</h1>
        <h2>页面未找到</h2>
        <p>抱歉，您访问的页面不存在。</p>
        <a href="index.html" style="color: #4a90e2;">返回首页</a>
    </div>
</body>
</html>
```

### 添加网站图标

1. 准备一个 `favicon.ico` 文件（32x32 或 16x16 像素）
2. 将其上传到仓库根目录
3. 在 `index.html` 的 `<head>` 中添加：

```html
<link rel="icon" href="favicon.ico" type="image/x-icon">
```

## 性能优化

### 启用压缩

在 `index.html` 的 `<head>` 中添加：

```html
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

### 添加 SEO 标签

```html
<meta name="description" content="杭州师范大学访学团纽卡斯尔大学第二小组照片集">
<meta name="keywords" content="杭州师范大学, 访学, 纽卡斯尔大学, 照片集">
<meta name="author" content="杭州师范大学访学团">
```

## 安全建议

1. **不要在代码中硬编码敏感信息**（如 API 密钥）
2. **定期更新依赖**（如果使用 npm）
3. **启用 HTTPS**（GitHub Pages 默认启用）
4. **限制仓库访问权限**（如需要的话）

## 监控和维护

- 使用 GitHub Actions 自动部署
- 定期检查网站访问统计（如 Google Analytics）
- 定期备份重要数据

## 需要帮助？

- GitHub Pages 官方文档：https://docs.github.com/en/pages
- GitHub 社区论坛：https://github.community/
- 联系项目维护者

---

祝你部署成功！🎉
