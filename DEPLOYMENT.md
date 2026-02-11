# Deployment Guide

## Pre-Deployment Checklist

- [ ] Barcha rasmlar optimallashtirilgan
- [ ] CSS va JS minified (production uchun)
- [ ] Lighthouse audit o'tkazilgan
- [ ] Cross-browser testing bajarilgan
- [ ] Mobile testing bajarilgan
- [ ] Barcha linklar tekshirilgan
- [ ] Contact ma'lumotlari to'g'ri
- [ ] Google Maps URL to'g'ri
- [ ] Social media linklar to'g'ri

## Hosting Options

### 1. GitHub Pages (Bepul)

```bash
# Repository yaratish
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/kafe-uz.git
git push -u origin main

# GitHub Pages yoqish
# Settings > Pages > Source: main branch
```

**URL:** `https://username.github.io/kafe-uz/`

### 2. Netlify (Bepul)

1. Netlify.com ga kiring
2. "New site from Git" bosing
3. Repository tanlang
4. Deploy bosing

**Custom domain:** Settings > Domain management

### 3. Vercel (Bepul)

```bash
# Vercel CLI o'rnatish
npm i -g vercel

# Deploy qilish
vercel
```

### 4. Shared Hosting (cPanel)

1. FTP orqali ulanish
2. Barcha fayllarni `public_html/` ga yuklash
3. Domain sozlash

## Domain Setup

### Custom Domain (kafe.uz)

1. Domain registrar (e.g., Uzregister, Namecheap)
2. DNS settings:
   - A record: hosting IP
   - CNAME: www -> domain

### SSL Certificate

- Let's Encrypt (bepul)
- Hosting provider SSL
- Cloudflare SSL

## Post-Deployment

### 1. Google Analytics (optional)

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 2. Google Search Console

1. https://search.google.com/search-console
2. Add property
3. Verify ownership
4. Submit sitemap

### 3. Sitemap.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://kafe.uz/</loc>
    <lastmod>2026-02-06</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
```

### 4. Robots.txt

```
User-agent: *
Allow: /
Sitemap: https://kafe.uz/sitemap.xml
```

## Performance Optimization (Production)

### 1. Enable Gzip Compression

**.htaccess (Apache):**
```apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>
```

**nginx.conf:**
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
```

### 2. Browser Caching

**.htaccess:**
```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

### 3. CDN (optional)

- Cloudflare (bepul)
- jsDelivr (static files)

## Monitoring

### Uptime Monitoring
- UptimeRobot (bepul)
- Pingdom

### Error Tracking
- Sentry (bepul tier)
- LogRocket

## Backup

### Regular Backups
- Weekly full backup
- Daily incremental backup
- Store offsite (Google Drive, Dropbox)

### Version Control
- Git repository
- GitHub/GitLab backup

## Maintenance

### Regular Tasks
- [ ] Rasmlarni yangilash
- [ ] Menyuni yangilash
- [ ] Contact ma'lumotlarni tekshirish
- [ ] SSL certificate yangilash
- [ ] Performance audit (oylik)
- [ ] Security updates
- [ ] Backup tekshirish

## Troubleshooting

### Common Issues

**Rasmlar yuklanmayapti:**
- Path to'g'riligini tekshiring
- File permissions (644 for files, 755 for folders)
- Image optimization

**CSS/JS ishlamayapti:**
- Browser cache tozalash
- File paths to'g'ri
- Minification errors

**Mobile da muammo:**
- Viewport meta tag
- Responsive CSS
- Touch events

**Slow loading:**
- Image optimization
- Enable caching
- Enable compression
- Use CDN

## Support

Muammolar bo'lsa:
- GitHub Issues
- Email: support@kafe.uz
- Documentation: README.md
