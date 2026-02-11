# Optimization Guide

## Image Optimization

### Tavsiya etiladigan rasm o'lchamlari:

1. **Hero Background**: 1920x1080px (Full HD)
2. **Menu Items**: 800x600px
3. **About Images**: 800x600px

### Rasm formatlari:

- **WebP**: Zamonaviy brauzerlar uchun (70-80% kichikroq)
- **JPEG**: Fallback uchun (quality: 80-85%)
- **PNG**: Faqat transparent rasmlar uchun

### Rasm optimizatsiya qilish:

#### Online tools:
- TinyPNG (https://tinypng.com)
- Squoosh (https://squoosh.app)
- ImageOptim (macOS)

#### Command line:
```bash
# WebP ga o'tkazish
cwebp input.jpg -q 80 -o output.webp

# JPEG optimize
jpegoptim --max=85 *.jpg

# PNG optimize
optipng -o7 *.png
```

### Responsive images (srcset):

```html
<img 
  src="image-800.jpg" 
  srcset="image-400.jpg 400w, image-800.jpg 800w, image-1200.jpg 1200w"
  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 800px"
  alt="Description"
  loading="lazy"
>
```

## CSS Optimization

### Minification:
```bash
# Online: https://cssminifier.com
# CLI: npm install -g clean-css-cli
cleancss -o style.min.css style.css
```

### Critical CSS:
Hero section CSS ni inline qo'shish page load tezligini oshiradi.

## JavaScript Optimization

### Minification:
```bash
# Online: https://javascript-minifier.com
# CLI: npm install -g terser
terser main.js -o main.min.js -c -m
```

### Defer loading:
```html
<script src="js/main.js" defer></script>
```

## Performance Checklist

- [ ] Barcha rasmlar optimizatsiya qilingan (<200KB)
- [ ] WebP format qo'shilgan
- [ ] Lazy loading ishlayapti
- [ ] CSS minified
- [ ] JavaScript minified
- [ ] Google Fonts preconnect qo'shilgan
- [ ] Lighthouse score >90

## Caching

### .htaccess (Apache):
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

### nginx:
```nginx
location ~* \.(jpg|jpeg|png|webp|gif|ico)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

location ~* \.(css|js)$ {
    expires 1M;
    add_header Cache-Control "public";
}
```
