# 部署说明

UI Muse 目前有两条发布通道，互不影响，但**共用同一份构建配置**，改错一处会让另一条通道挂掉。本文记录两条通道的操作方式、必须遵守的约定，以及已经踩过的坑。

| 通道 | 线上地址 | 用途 | 触发方式 |
| --- | --- | --- | --- |
| GitHub Pages | https://theemou.github.io/UI-Muse/ | 公开分享、仓库自带托管 | 推送 `main` 后由 Actions 自动构建发布 |
| Trae 部署 | https://37mvfovprb4ciebzrlf.traesite.cn | 通过 deployment 插件发布到 traesite.cn | 手动执行 `trae-deploy` 命令 |

---

## 1. 构建约定（两条通道的共同前提）

### 1.1 资源基路径

[vite.config.ts](vite.config.ts) 中：

```ts
base: process.env.BASE_PATH || '/',
```

- 不传 `BASE_PATH` → `base = '/'`，产物按根路径引用资源，**供 Trae 部署使用**
- 传 `BASE_PATH=/UI-Muse/` → 产物引用 `/UI-Muse/assets/...`，**供 GitHub Pages 使用**

GitHub Pages 的项目站点挂在 `https://<user>.github.io/<repo>/` 子路径下，因此必须带仓库名前缀。工作流里用 `/${{ github.event.repository.name }}/` 自动取值，换仓库名不用改文件。

### 1.2 路由 basename

[src/main.tsx](src/main.tsx) 中：

```tsx
<BrowserRouter basename={import.meta.env.BASE_URL} ...>
```

`import.meta.env.BASE_URL` 由 Vite 按 `base` 注入，`/` 与 `/UI-Muse/` 都能正确工作。

> **只改 `base` 不改 basename 是这个项目 404 的头号原因**：资源能加载（不报错、白屏都没有），但路由拿到的是 `/UI-Muse/`，匹配不到任何路由，直接落到 `<Route path="*">` 的 NotFound 页。

### 1.3 SPA 深链兜底

GitHub Pages 没有服务端回退，直接访问 `/UI-Muse/components` 会返回 404。工作流在构建后执行：

```bash
cp dist/index.html dist/404.html
```

Pages 对未知路径返回 `404.html`（HTTP 状态码仍是 404，但内容是应用外壳），React Router 再用 `basename` 解析路径。**这条必须在 `upload-pages-artifact` 之前完成**，否则上传的 `dist` 里没有 `404.html`。

---

## 2. GitHub Pages

### 2.1 一次性开启（必须人工点）

**Settings → Pages → Build and deployment → Source → GitHub Actions**

这一步无法由工作流代劳。`actions/configure-pages` 即使是 `enablement: true` 也会失败，因为 `GITHUB_TOKEN` 没有仓库管理员权限去创建 Pages 站点，报错信息通常是 `Resource not accessible by integration`。

失败表现：`build` 任务在 `Run actions/configure-pages@v5` 这一步红，`deploy` 被跳过。

### 2.2 日常发布

```bash
git add -A
git commit -m "feat: ..."
git push github master:main
```

本仓库有两个 remote，注意区别：

| remote | 地址 | 用途 |
| --- | --- | --- |
| `origin` | https://gitee.com/emou/ui-muse.git | 主仓，本地 `master` 跟踪它 |
| `github` | https://github.com/TheEmou/UI-Muse.git | Pages 托管源 |

本地分支是 `master`，GitHub 默认分支是 `main`，所以推送要写 `master:main`。两条分支的历史必须保持一致，否则下次推 `main` 时会产生分叉需要合并。

### 2.3 发布后验证

```bash
# 1) 工作流结果
curl.exe -s "https://api.github.com/repos/TheEmou/UI-Muse/actions/runs?per_page=1" |
  ConvertFrom-Json | Select-Object -ExpandProperty workflow_runs |
  Select-Object head_sha,status,conclusion

# 2) 线上 index.html 引用的产物 hash
curl.exe -s "https://theemou.github.io/UI-Muse/" | Select-String -Pattern 'assets/index'

# 3) 深链是否可达（HTTP 404 属正常，说明走的是 404.html 兜底）
curl.exe -s -o NUL -w "%{http_code}`n" "https://theemou.github.io/UI-Muse/components"
```

第 2 步的 hash 必须和最近一次成功构建产出的 `dist/assets/index-*.js` 一致。不一致说明线上跑的不是最新产物，见 4.3。

---

## 3. Trae 部署

使用 deployment 插件的 CLI，**不要**自己拼 HTTP 请求：

```powershell
cmd.exe /d /s /c ""<skill-dir>\bin\win32-x64\trae-deploy.exe" <args>"
```

### 3.1 发布流程

1. 确认为默认根路径构建：
   ```bash
   npm run build          # 不要带 BASE_PATH
   ```
2. 复制 `dist` 到系统临时目录的 `public/` 子目录（CLI 只接受临时目录下的 `public/`）：

   ```powershell
   $sourceDir = Join-Path ([System.IO.Path]::GetTempPath()) ("trae-deploy-" + [guid]::NewGuid().ToString("N"))
   New-Item -ItemType Directory -Path (Join-Path $sourceDir "public") -Force | Out-Null
   Copy-Item -Path "dist\*" -Destination (Join-Path $sourceDir "public") -Recurse -Force
   Set-Content -Path (Join-Path $sourceDir "execution-config.json") -Value "{}" -Encoding utf8 -NoNewline
   ```

3. 复用已有站点 `37mvfovprb4ciebzrlf`（StaticWeb），创建部署：

   ```powershell
   ... deployments create --site-id 37mvfovprb4ciebzrlf `
     --title "UI Muse static build" `
     --description "<来源目录 + 本次变更>" `
     --type static-web --source-dir <sourceDir> `
     --execution-config <sourceDir>\execution-config.json `
     --app-tags <标签>
   ```

4. `deployments wait --deployment-id <id>` 一直查到终态，不要凭时间猜完成。

### 3.2 限额

StaticWeb 最多 99 个文件、50 MiB 未压缩。当前产物约 68 个文件 / 1 MiB，远低于上限；若超过需要用插件自带的静态转 Node 适配脚本，不要删资源或压缩凑数。

### 3.3 描述与分类

- `--app-tags` 是本地内容分类元数据，CLI 校验后不会上报控制面，也不要在对用户说明里展开
- `sites create` 的 `--description` 用于下次判断能否复用站点，务必写清「工作区路径 + 入口 + 输出目录 + 类型」

---

## 4. 踩坑清单

### 4.1 首页显示项目自己的 404 页

- 现象：资源正常加载、控制台无报错，但页面是 NotFound
- 原因：`BrowserRouter` 缺 `basename`，子路径托管时匹配不到路由
- 修复：`basename={import.meta.env.BASE_URL}`（已在 [src/main.tsx](src/main.tsx) 固化）
- 判断依据：线上 HTML 正常、`assets/*.js` 返回 200，但渲染 404

### 4.2 深链刷新 404

- 原因：Pages 无服务端回退
- 修复：构建后 `cp dist/index.html dist/404.html`
- 注意：`/UI-Muse/components` 返回 HTTP 404 是预期行为，页面内容是正常的

### 4.3 重跑历史失败运行，把线上打回旧版本

这是本次两次「修好了又坏」的真实原因，**最容易踩**。

- GitHub Actions 的「Re-run all jobs」会沿用**那次运行对应的提交**，而不是当前 `main`
- 之前旧提交的失败运行重跑成功后，用旧产物覆盖了新产物，`basename` 修复被回滚（`Last-Modified` 时间比新部署还晚就是这个特征）
- 正确做法：只对**最新一次运行**点 Re-run，或者干脆推一个新提交；确认 `head_sha` 是当前 `main` 的 HEAD

### 4.4 用 Pages 基路径的产物去 Trae 部署

- 现象：Trae 站点白屏，`/UI-Muse/assets/*.js` 全部 404
- 原因：本地 `dist` 是带 `BASE_PATH=/UI-Muse/` 构建的，资源写死了子路径
- 修复：Trae 发布前重新 `npm run build`（不带 `BASE_PATH`）；`BASE_PATH` 只在 CI 里设

### 4.5 CDN 缓存导致「还是旧页面」

- Pages 对 `index.html` 设 `Cache-Control: max-age=600`，最长 10 分钟
- 验证或截图时加缓存穿透参数：`https://theemou.github.io/UI-Muse/?v=2`
- 浏览器端 Ctrl+F5；带 hash 的 `assets/*` 是长缓存但文件名随内容变化，不会串版本

### 4.6 Pages 未开启就推代码

- 现象：`configure-pages` 步骤失败，`deploy` 跳过，站点仍是 404
- 修复：按 2.1 人工开启 Source 为 GitHub Actions

### 4.7 `import.meta.env` 类型报错

- 需要 [src/vite-env.d.ts](src/vite-env.d.ts) 里的 `/// <reference types="vite/client" />`
- 缺失时 `npm run build`（内含 `tsc --noEmit`）会直接失败

---

## 5. 发布检查清单

发布前：

- [ ] `npm run check` 通过（类型 + 内容校验 + 构建）
- [ ] 确认要发的是哪条通道，`dist` 的 `base` 是否正确
- [ ] 本次提交已推到对应分支（GitHub 是 `master:main`）

发布后：

- [ ] 工作流 `build` / `deploy` 均 success，`head_sha` 等于当前 HEAD
- [ ] 线上 `index.html` 的 `assets/index-*.js` 与新构建一致
- [ ] 首页、一个深链（如 `/components`）实际渲染正常
- [ ] Trae 站点如也发布过，确认首页不再指向 `/UI-Muse/` 前缀资源
