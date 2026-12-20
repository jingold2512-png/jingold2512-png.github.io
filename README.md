# SUPER · 个人品牌与全生命周期 AI 作品整合 H5 官网

将您已置顶的 **5 大核心工程** 整合为一套「幼 · 医 · 老 · 器」全生命周期 AI 数字化个人品牌 H5 官网（桌面端 + 微信/手机端自适应），采用**曜石暗奢（香槟流金） / 宣纸雅白**双主题建筑级视觉设计，去除了代码仓库入口并采用防泄密精简商业简报，保护原创资产。

## 已整合的 5 大置顶项目
1. **托育数字化** — 智托云 AI · 通用托育 SaaS 平台 (`smart_daycare_saas_template`)
2. **中医托育** — 青芽食育 · 智慧成长小程序 & App (`dongba_herb_kids_miniprogram` / `dongba_herb_kids_app`)
3. **医院挂号系统** — 智医通 · 极简 AI 导诊与有号直达 (`AI智能导诊挂号小程序`)
4. **智慧养老院** — 雅集 · 艺术康养数字管家 Atelier Care OS (`art-senior-care-app`)
5. **Antigravity汉化程序** — Antigravity 中文工程化与上下文监控套件 (`antigravity-context-viewer`)

## 快速体验方式
- **推荐方式（支持一键跳转体验所有本地项目原型）**：双击 `一键启动个人官网.bat`，浏览器将自动打开 `http://127.0.0.1:8899/personal-brand-site/index.html`。
- **极简方式**：直接双击 `index.html` 即可在浏览器中查看完整官网。

## 10 秒个性化定制
打开 `data.js`，修改顶部 `SITE_DATA.profile` 对象即可同步更新全站：
- `brandName` / `brandSub`：左上角及页脚品牌标识
- `displayName` / `roleTitle` / `location`：个人名片姓名、头衔与所在城市
- `email` / `githubHandle` / `githubUrl`：邮箱与 GitHub 链接

## 免费部署上线（让客户随时扫码/点链接访问）
本网站为纯静态标准 HTML/CSS/JS，可直接零成本托管到公网：
1. **GitHub Pages**：将 `personal-brand-site` 推送到 GitHub 公开仓库（如 `jingold2512-png.github.io`），在仓库 `Settings → Pages` 中启用 `main` 分支即可获得专属网址。
2. **Vercel / Cloudflare Pages**：直接拖入或绑定仓库即可自动分发全球 CDN 并支持绑定个人域名。
