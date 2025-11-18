# 🚀 Vercel Deployment Guide

## 📋 Prerequisites

- Node.js 18+ 
- Vercel Account
- GitHub Repository

## 🔧 Setup Steps

### 1. Prepare Your Repository

```bash
# Add all files
git add .

# Commit changes
git commit -m "Ready for Vercel deployment"

# Push to GitHub
git push origin main
```

### 2. Configure Environment Variables di Vercel

1. Buka Vercel Dashboard
2. Pilih project Anda
3. Go to **Settings** → **Environment Variables**
4. Tambahkan variables berikut:

```
NEXT_PUBLIC_APP_NAME=QQS Silence
NEXT_PUBLIC_APP_DESCRIPTION=Download Source Code Silence
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-super-secret-key-here
```

### 3. Generate NEXTAUTH_SECRET

```bash
# Generate secure secret
openssl rand -base64 32

# Atau gunakan online generator
# https://generate-secret.vercel.app/32
```

### 4. Deploy ke Vercel

#### Option A: Via Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login ke Vercel
vercel login

# Deploy
vercel --prod
```

#### Option B: Via GitHub Integration (Recommended)
1. Connect GitHub repository ke Vercel
2. Vercel akan otomatis mendeteksi Next.js framework
3. Auto-deploy setiap push ke main branch
4. Build command: `npm run build`
5. Output directory: `.next`

## 🔧 Vercel Configuration

Project sudah include `vercel.json` dengan konfigurasi optimal:

- ✅ Next.js 15 auto-detection
- ✅ API routes configuration
- ✅ Security headers
- ✅ Static file caching
- ✅ CORS configuration
- ✅ Function timeout settings

## 🛡 Security Features

- HTTP-only cookies
- Secure cookies (HTTPS only)
- XSS Protection headers
- Frame protection
- Content Type protection
- Referrer Policy

## 🚀 Deployment Commands

```bash
# Build untuk production
npm run build

# Type checking (optional)
npm run type-check

# Linting (optional)
npm run lint
```

## 📱 Post-Deployment Checklist

- [ ] Login dengan username: `admin`, password: `password`
- [ ] Test proteksi halaman `/home`
- [ ] Test logout functionality
- [ ] Test redirect setelah login
- [ ] Check responsive design
- [ ] Test semua download links
- [ ] Verify SEO meta tags

## 🔍 Troubleshooting

### Common Issues:

1. **Build Failed**
   - Check Node.js version (min 18)
   - Run `npm install` locally first
   - Check TypeScript errors

2. **Session Not Working**
   - Verify NEXTAUTH_SECRET is set
   - Check NEXTAUTH_URL matches domain
   - Clear browser cookies

3. **API Routes Not Working**
   - Check Vercel function logs
   - Verify API routes in `vercel.json`
   - Check CORS configuration

4. **Static Assets Not Loading**
   - Verify public folder structure
   - Check file paths in components
   - Clear browser cache

## 📊 Monitoring

Vercel provides built-in monitoring:
- Function logs
- Performance metrics
- Error tracking
- Analytics

## 🔄 Auto-Deployment

Setiap push ke `main` branch akan:
1. Trigger auto-build
2. Run type checking
3. Deploy ke production
4. Update SSL certificates

## 🌐 Custom Domain (Optional)

1. Go to Vercel project settings
2. Add custom domain
3. Update DNS records
4. Update environment variables with new domain

## 💡 Pro Tips

- Use GitHub branches untuk staging
- Enable Vercel Analytics
- Set up error monitoring
- Regularly update dependencies
- Monitor function performance

## 📞 Support

Jika ada issues:
1. Check Vercel logs
2. Verify environment variables
3. Test locally with same env vars
4. Check this guide for updates

---

**Ready to deploy! 🎉**

### Quick Deploy Commands:

```bash
# Install dependencies
npm install

# Build project
npm run build

# Deploy to Vercel
vercel --prod
```

### Environment Variables Template:

Copy dari `.env.example` file dan update nilainya:

```bash
# App Configuration
NEXT_PUBLIC_APP_NAME="QQS Silence"
NEXT_PUBLIC_APP_DESCRIPTION="Download Source Code Silence - Dibuat oleh omhc"
NEXT_PUBLIC_SITE_URL="https://your-domain.vercel.app"

# Session Configuration
NEXTAUTH_URL="https://your-domain.vercel.app"
NEXTAUTH_SECRET="your-super-secret-key-change-this-in-production"
```