# 🎮 Pixel Dashboard - Quick Start

## 安装

```bash
cd /home/dali_al/.openclaw/workspace/dashboard/pixel-dashboard
npm install
```

## 运行

```bash
npm run dev
# 访问 http://localhost:3000
```

## 功能

### 🎮 Pixel Agent Game Zone
- 6个Agent角色：MILO, JOSH, MARKETING, DEV, RACHEL, AZHE
- 5个位置：Office, Lab, Studio, Home, Arena
- 状态：Working, Idle, Resting, Building, Error
- 拖拽改变位置

### 📱 Social Media Dashboard
- YouTube, Instagram, TikTok, X/Twitter, Douyin
- 关注者、浏览量、互动率
- 趋势数据

## 扩展

### 添加更多Agent
```typescript
const initialAgents: Agent[] = [
  // 添加新Agent
];
```

### 添加更多社交平台
```typescript
const socialData: SocialData[] = [
  // 添加新平台
];
```

## 部署到Vercel

```bash
npm run build
vercel deploy
```
