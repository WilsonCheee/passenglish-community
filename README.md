# PassEnglish Community

用美剧学地道英语的社区平台。

## 技术栈

- **前端**: Next.js 15 + TypeScript + Tailwind CSS
- **后端**: Next.js API Routes
- **数据库**: Supabase (PostgreSQL)
- **存储**: Cloudflare R2
- **部署**: Vercel

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.local.example` 为 `.env.local` 并填入你的配置：

```bash
cp .env.local.example .env.local
```

### 3. 设置 Supabase

1. 去 [supabase.com](https://supabase.com) 创建项目
2. 在 SQL Editor 执行 `supabase/schema.sql`
3. 复制 API URL 和 anon key 到 `.env.local`

### 4. 设置 Cloudflare R2

1. 去 [Cloudflare Dashboard](https://dash.cloudflare.com) → R2
2. 创建 bucket `passenglish-videos`
3. 生成 API Token，复制到 `.env.local`
4. 可选：设置公开访问域名

### 5. 本地运行

```bash
npm run dev
```

访问 http://localhost:3000

## 部署到 Vercel

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel

# 添加环境变量
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add R2_ACCOUNT_ID
vercel env add R2_ACCESS_KEY_ID
vercel env add R2_SECRET_ACCESS_KEY
vercel env add R2_BUCKET_NAME
vercel env add R2_PUBLIC_URL
```

## 绑定域名 passenglish.ai

1. Vercel Dashboard → Domains → Add `passenglish.ai`
2. 在域名注册商设置 DNS：
   - A 记录: `@` → `76.76.21.21`
   - CNAME 记录: `www` → `cname.vercel-dns.com`

## 目录结构

```
passenglish-community/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── upload/       # 视频上传 API
│   │   │   └── cards/        # 视频卡片 CRUD
│   │   ├── page.tsx          # 首页
│   │   └── layout.tsx
│   ├── components/
│   │   ├── VideoCard.tsx     # 视频卡片组件
│   │   └── VideoUpload.tsx   # 上传组件
│   └── lib/
│       ├── supabase.ts       # Supabase 客户端
│       └── r2.ts             # R2 存储操作
├── supabase/
│   └── schema.sql            # 数据库建表语句
└── .env.local.example
```

## 下一步

- [ ] 添加用户认证（Supabase Auth）
- [ ] 视频转码（压缩上传的视频）
- [ ] 自动生成缩略图
- [ ] 搜索功能
- [ ] 推荐算法
- [ ] 移动端 App
