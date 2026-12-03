# xuconnor.com

徐聪 (Cong Xu) 的个人主页 · Personal homepage of Cong Xu — https://xuconnor.com

中英双语，静态导出后由 nginx 提供服务。Bilingual (中文 / English), exported as static files and served by nginx.

Based on the [dillionverma/portfolio](https://github.com/dillionverma/portfolio) template (MIT), built with Next.js, Tailwind CSS, shadcn/ui and Magic UI.

## 修改内容 / Editing content

- 所有文字（中英两份）都在 [`src/data/resume.tsx`](./src/data/resume.tsx)
- 语言切换逻辑在 [`src/lib/i18n.tsx`](./src/lib/i18n.tsx)
- 图片在 `public/`（头像 `me.jpg`，`logos/`，`projects/`）

## 本地开发 / Local development

```bash
pnpm install
pnpm dev
```

## 部署 / Deploy

```bash
./deploy.sh          # build, upload to the server, refresh the nginx site
./deploy.sh --cert   # first time only: get the Let's Encrypt certificate
```

Server: Alibaba Cloud (Ubuntu, nginx), files in `/var/www/xuconnor`; nginx config in [`deploy/`](./deploy). Needs SSH key login to the server.
