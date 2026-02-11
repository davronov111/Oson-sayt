# Kafe.uz Website

Zamonaviy kafe uchun landing page veb-sayti.

## Xususiyatlar

- 📱 Responsive dizayn (mobil, planshet, desktop)
- 🎨 Zamonaviy va chiroyli UI/UX
- ⚡ Tez yuklash va optimallashtirilgan performance
- 🍽️ Dinamik menyu filterlash
- 📍 Google Maps integratsiyasi
- 🎭 Smooth animations va transitions
- ♿ Accessibility-friendly

## Texnologiyalar

- HTML5
- CSS3 (Flexbox, Grid, CSS Variables)
- Vanilla JavaScript (ES6+)
- Google Fonts (Montserrat, Playfair Display)

## Fayl Strukturasi

```
kafe-uz/
├── index.html              # Asosiy HTML fayl
├── css/
│   ├── style.css          # Asosiy styles
│   ├── responsive.css     # Media queries
│   └── animations.css     # Animations
├── js/
│   ├── main.js            # Asosiy JavaScript
│   ├── navigation.js      # Navigation va scrolling
│   └── lazy-load.js       # Image lazy loading
├── images/
│   ├── hero/              # Hero section rasmlari
│   ├── menu/              # Menu item rasmlari
│   └── about/             # About section rasmlari
└── README.md
```

## O'rnatish

1. Loyihani yuklab oling yoki clone qiling
2. `index.html` faylini brauzerda oching
3. Rasmlarni `images/` papkasiga qo'shing

## Ishga tushirish

### Local Development

Oddiy HTTP server ishga tushiring:

```bash
# Python 3
python -m http.server 8000

# Node.js (http-server)
npx http-server

# PHP
php -S localhost:8000
```

Keyin brauzerda oching: `http://localhost:8000`

## Rasmlarni qo'shish

Placeholder rasmlarni haqiqiy rasmlar bilan almashtiring:

- `images/hero/hero-bg.jpg` - Kafe ichki yoki tashqi ko'rinishi (1920x1080px tavsiya etiladi)
- `images/menu/*.jpg` - Menyu itemlar rasmlari (800x600px tavsiya etiladi)
- `images/about/cafe-1.jpg` - Kafe ichki ko'rinishi
- `images/about/cafe-2.jpg` - Kafe tashqi ko'rinishi

## Menyuni tahrirlash

`js/main.js` faylidagi `menuItems` arrayini tahrirlang:

```javascript
const menuItems = [
    {
        id: 1,
        name: "Cappuccino",
        description: "Klassik italyan kofesi",
        price: 25000,
        category: "coffee",
        image: "images/menu/cappuccino.jpg",
        available: true
    },
    // Qo'shimcha itemlar...
];
```

## Aloqa ma'lumotlarini o'zgartirish

`index.html` faylidagi Contact Section qismini tahrirlang:

- Telefon raqami
- Email manzil
- Fizik manzil
- Ish vaqti
- Google Maps URL
- Ijtimoiy tarmoq havolalari

## Brauzer qo'llab-quvvatlash

- Chrome (oxirgi versiya)
- Firefox (oxirgi versiya)
- Safari (oxirgi versiya)
- Edge (oxirgi versiya)

## Qo'shimcha Hujjatlar

- [TESTING.md](TESTING.md) - Manual testing checklist
- [OPTIMIZATION.md](OPTIMIZATION.md) - Performance optimization guide
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment va hosting guide

## Litsenziya

© 2026 Kafe.uz. Barcha huquqlar himoyalangan.
"# Oson-sayt" 
"# Oson-sayt" 
