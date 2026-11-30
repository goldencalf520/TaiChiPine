# 太极瑜伽松身功 · 官方网站

以「松身功法」为核心，融合瑜伽流动与调息智慧，整合活骨功、易筋经、八段锦、武当太极拳、八卦掌的东方身心训练体系。

## 技术栈

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS 4** — 自定义设计 token（宣纸白 / 墨黑 / 竹青 / 朱砂）
- **Drizzle ORM** + Neon Postgres — 留资数据
- **Zod** — 表单校验

## 快速开始

```bash
# 安装依赖
npm install

# 复制环境变量
cp .env.example .env.local
# 编辑 .env.local，填入 DATABASE_URL（可选，无数据库时留资会写入日志）

# 启动开发服务器
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

## 数据库（可选）

```bash
# 推送 schema 到 Neon
npm run db:push

# 或使用迁移
npm run db:generate
npm run db:migrate
```

## 页面结构

| 路径 | 说明 |
|---|---|
| `/` | 首页 |
| `/system` | 功法体系总览 |
| `/system/[slug]` | 功法详情（7 页） |
| `/courses` | 课程列表 |
| `/courses/[slug]` | 课程详情 |
| `/free-7days` | 免费七日课（转化核心） |
| `/about` | 关于 · 零损伤教学准则 |
| `/journal` | 功法笔记 |
| `/stories` | 学员反馈 |
| `/partnership` | B 端合作 |
| `/contact` | 联系与报名 |

## 部署

推荐部署至 [Vercel](https://vercel.com)：

```bash
npm run build
```

## 待完成（内容侧）

- [x] 品牌影像与创始人照片（课堂实拍已接入功法页「核心动作演示」）
- [ ] 七日课视频素材（接入腾讯云/阿里云 VOD）
- [ ] 微信二维码
- [ ] ICP 备案（面向大陆用户时）
- [ ] Resend / 阿里云邮件推送（七日课解锁邮件）

## 产品文档

详见 [`太极瑜伽松身功_产品需求文档.md`](./太极瑜伽松身功_产品需求文档.md)
