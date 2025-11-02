# test 1235 asd

Bu proje **PareGEN** tarafından otomatik olarak oluşturulmuştur.

## ✨ Özellikler

- User Authentication
- Password Recovery
- Data Management
- Data Storage and Retrieval
- Responsive User Interface
- Payment Processing

## 🏗️ Mimari

Bu proje monorepo yapısında hazırlanmıştır:

- `apps/frontend/` - Next.js 15 frontend uygulaması
- `apps/api/` - NestJS backend API
- `packages/database/` - TypeORM entities ve migrations
- `packages/core/` - Shared types ve DTOs
- `packages/ui/` - Shadcn/UI components

## 🚀 Kurulum

### Ön Gereksinimler

- Node.js 20+
- pnpm 8+
- PostgreSQL 15+

### Lokal Kurulum

1. **Bağımlılıkları yükle**
```bash
pnpm install
```

2. **Environment dosyalarını ayarla**
```bash
# Backend
cp apps/api/env.example apps/api/.env.local

# Frontend
cp apps/frontend/env.example apps/frontend/.env.local

# Database
cp packages/database/env.example packages/database/.env
```

3. **PostgreSQL veritabanını başlat**
```bash
# Docker ile
docker-compose up -d postgres
```

4. **Migration'ları çalıştır**
```bash
cd packages/database
pnpm migration:run
```

5. **Development server'ları başlat**
```bash
pnpm dev
```

Servisler:
- Frontend: http://localhost:3000
- API: http://localhost:3001
- API Docs: http://localhost:3001/api/v1

## 🚢 Deployment (Render)

### Render'a Deploy

1. GitHub'a push edin
2. https://dashboard.render.com/select-repo adresine gidin
3. Repository'nizi seçin
4. "Apply" butonuna tıklayın (render.yaml otomatik algılanır)

### Manuel Ayarlamalar

Deploy sonrası frontend service için:

1. Render Dashboard → Frontend service
2. Environment Variables → Add
   - Key: `NEXT_PUBLIC_API_URL`
   - Value: `https://your-api-service.onrender.com/api/v1`
3. Save → Redeploy

## 📦 Teknoloji Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **UI**: Shadcn/UI + Tailwind CSS
- **State**: TanStack Query
- **HTTP**: Axios

### Backend
- **Framework**: NestJS 10+
- **Database**: PostgreSQL 15 + TypeORM
- **Auth**: JWT + Passport
- **Validation**: class-validator

### DevOps
- **Monorepo**: Turborepo + pnpm
- **Deployment**: Render
- **CI/CD**: GitHub Actions (optional)

## 📚 API Endpoints

### Auth
- `POST /api/v1/auth/register` - Kayıt ol
- `POST /api/v1/auth/login` - Giriş yap
- `GET /api/v1/auth/profile` - Profil bilgisi (protected)


### SubscriptionPlan
- `GET /api/v1/subscription-plans` - Tümünü listele
- `GET /api/v1/subscription-plans/:id` - Detay
- `POST /api/v1/subscription-plans` - Yeni oluştur
- `PUT /api/v1/subscription-plans/:id` - Güncelle
- `DELETE /api/v1/subscription-plans/:id` - Sil

### Data
- `GET /api/v1/datas` - Tümünü listele
- `GET /api/v1/datas/:id` - Detay
- `POST /api/v1/datas` - Yeni oluştur
- `PUT /api/v1/datas/:id` - Güncelle
- `DELETE /api/v1/datas/:id` - Sil

### UserSubscription
- `GET /api/v1/user-subscriptions` - Tümünü listele
- `GET /api/v1/user-subscriptions/:id` - Detay
- `POST /api/v1/user-subscriptions` - Yeni oluştur
- `PUT /api/v1/user-subscriptions/:id` - Güncelle
- `DELETE /api/v1/user-subscriptions/:id` - Sil

## 🧪 Testing

```bash
# Tüm testleri çalıştır
pnpm test

# Watch mode
pnpm test:watch

# E2E tests
pnpm test:e2e
```

## 📝 Lisans

MIT

---

**Powered by PareGEN** 🚀
