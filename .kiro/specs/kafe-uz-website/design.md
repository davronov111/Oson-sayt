# Design Document: Kafe.uz Website

## Overview

Kafe.uz - bu zamonaviy, responsive landing page veb-sayti bo'lib, HTML5, CSS3 va vanilla JavaScript yordamida yaratiladi. Sayt single-page application (SPA) sifatida ishlaydi, barcha bo'limlar bitta sahifada joylashgan va smooth scrolling orqali navigatsiya qilinadi.

Sayt quyidagi asosiy tamoyillarga asoslanadi:
- **Mobile-first approach**: Avval mobil qurilmalar uchun dizayn, keyin kattaroq ekranlar uchun moslash
- **Performance-focused**: Optimallashtirilgan rasmlar, minimal JavaScript, tez yuklash
- **Accessibility**: WCAG 2.1 standartlariga muvofiq
- **Modern design**: Zamonaviy UI/UX tendentsiyalari, smooth animatsiyalar

## Architecture

### Technology Stack

- **HTML5**: Semantik markup, SEO-friendly struktura
- **CSS3**: Modern styling, Flexbox/Grid layout, CSS variables, animations
- **Vanilla JavaScript**: DOM manipulation, smooth scrolling, lazy loading
- **No frameworks**: Oddiy loyiha uchun framework kerak emas, bu performance va yuklash tezligini yaxshilaydi

### File Structure

```
kafe-uz/
├── index.html              # Asosiy HTML fayl
├── css/
│   ├── style.css          # Asosiy styles
│   ├── responsive.css     # Media queries
│   └── animations.css     # Animations va transitions
├── js/
│   ├── main.js            # Asosiy JavaScript
│   ├── navigation.js      # Navigation va scrolling
│   └── lazy-load.js       # Image lazy loading
├── images/
│   ├── hero/              # Hero section rasmlari
│   ├── menu/              # Menu item rasmlari
│   ├── about/             # About section rasmlari
│   └── logo/              # Logo va icons
└── assets/
    └── icons/             # SVG icons
```

### Component Architecture

Sayt quyidagi asosiy komponentlardan iborat:

1. **Header Component**: Fixed position, transparent/solid background on scroll
2. **Hero Component**: Full-screen banner with parallax effect
3. **Menu Component**: Grid layout with category filters
4. **About Component**: Two-column layout with images
5. **Contact Component**: Form va embedded map
6. **Footer Component**: Multi-column layout

## Components and Interfaces

### 1. Header Component

**Structure:**
```html
<header class="header" id="header">
  <div class="container">
    <div class="logo">
      <img src="logo.svg" alt="Kafe.uz">
    </div>
    <nav class="nav">
      <ul class="nav-list">
        <li><a href="#home">Home</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
    <button class="mobile-menu-toggle" aria-label="Toggle menu">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </div>
</header>
```

**Behavior:**
- Default: Transparent background
- On scroll (>50px): Solid background with shadow
- Mobile: Hamburger menu, slide-in navigation
- Smooth scroll to sections on link click

**CSS Classes:**
- `.header`: Base styles
- `.header--scrolled`: Applied when scrolled
- `.nav--open`: Mobile menu open state

### 2. Hero Component

**Structure:**
```html
<section class="hero" id="home">
  <div class="hero-background">
    <img src="hero-bg.jpg" alt="Kafe interior" loading="eager">
  </div>
  <div class="hero-content">
    <h1 class="hero-title">Kafe.uz</h1>
    <p class="hero-subtitle">Eng mazali kofe va taomlar</p>
    <a href="#menu" class="btn btn-primary">Menyuni ko'rish</a>
  </div>
</section>
```

**Behavior:**
- Full viewport height (100vh)
- Background image with overlay
- Optional: Parallax scrolling effect
- Fade-in animation on load

### 3. Menu Component

**Structure:**
```html
<section class="menu" id="menu">
  <div class="container">
    <h2 class="section-title">Bizning Menyu</h2>
    <div class="menu-filters">
      <button class="filter-btn active" data-filter="all">Hammasi</button>
      <button class="filter-btn" data-filter="coffee">Kofe</button>
      <button class="filter-btn" data-filter="tea">Choy</button>
      <button class="filter-btn" data-filter="desserts">Desertlar</button>
      <button class="filter-btn" data-filter="food">Taomlar</button>
    </div>
    <div class="menu-grid">
      <!-- Menu items -->
      <div class="menu-item" data-category="coffee">
        <img src="menu/item.jpg" alt="Item name" loading="lazy">
        <h3 class="item-name">Cappuccino</h3>
        <p class="item-description">Klassik italyan kofesi</p>
        <span class="item-price">25,000 so'm</span>
      </div>
    </div>
  </div>
</section>
```

**Behavior:**
- Grid layout: 3 columns (desktop), 2 columns (tablet), 1 column (mobile)
- Filter functionality: Show/hide items based on category
- Lazy loading for images
- Hover effects on items

**JavaScript Interface:**
```javascript
// Menu filtering
function filterMenu(category) {
  const items = document.querySelectorAll('.menu-item');
  items.forEach(item => {
    if (category === 'all' || item.dataset.category === category) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}
```

### 4. About Component

**Structure:**
```html
<section class="about" id="about">
  <div class="container">
    <h2 class="section-title">Biz haqimizda</h2>
    <div class="about-content">
      <div class="about-text">
        <p>Kafe.uz 2020-yilda tashkil etilgan...</p>
        <ul class="about-features">
          <li>100% tabiiy mahsulotlar</li>
          <li>Professional oshpazlar</li>
          <li>Qulay muhit</li>
        </ul>
      </div>
      <div class="about-images">
        <img src="about/cafe-1.jpg" alt="Cafe interior" loading="lazy">
        <img src="about/cafe-2.jpg" alt="Cafe exterior" loading="lazy">
      </div>
    </div>
  </div>
</section>
```

**Behavior:**
- Two-column layout (desktop), single column (mobile)
- Images with subtle hover effects
- Fade-in animation on scroll into view

### 5. Contact Component

**Structure:**
```html
<section class="contact" id="contact">
  <div class="container">
    <h2 class="section-title">Bog'lanish</h2>
    <div class="contact-content">
      <div class="contact-info">
        <div class="info-item">
          <i class="icon-phone"></i>
          <a href="tel:+998901234567">+998 90 123 45 67</a>
        </div>
        <div class="info-item">
          <i class="icon-email"></i>
          <a href="mailto:info@kafe.uz">info@kafe.uz</a>
        </div>
        <div class="info-item">
          <i class="icon-location"></i>
          <p>Toshkent sh., Amir Temur ko'chasi 1</p>
        </div>
        <div class="info-item">
          <i class="icon-clock"></i>
          <p>Har kuni: 08:00 - 23:00</p>
        </div>
        <div class="social-links">
          <a href="#" aria-label="Instagram"><i class="icon-instagram"></i></a>
          <a href="#" aria-label="Facebook"><i class="icon-facebook"></i></a>
          <a href="#" aria-label="Telegram"><i class="icon-telegram"></i></a>
        </div>
      </div>
      <div class="contact-map">
        <iframe 
          src="https://www.google.com/maps/embed?pb=..."
          width="100%" 
          height="400" 
          style="border:0;" 
          allowfullscreen="" 
          loading="lazy">
        </iframe>
      </div>
    </div>
  </div>
</section>
```

**Behavior:**
- Two-column layout: Info + Map
- Clickable phone/email links
- Responsive iframe for map
- Social media links open in new tab

### 6. Footer Component

**Structure:**
```html
<footer class="footer">
  <div class="container">
    <div class="footer-content">
      <div class="footer-logo">
        <img src="logo.svg" alt="Kafe.uz">
        <p>Eng mazali kofe va taomlar</p>
      </div>
      <div class="footer-links">
        <h4>Havolalar</h4>
        <ul>
          <li><a href="#home">Bosh sahifa</a></li>
          <li><a href="#menu">Menyu</a></li>
          <li><a href="#about">Biz haqimizda</a></li>
          <li><a href="#contact">Bog'lanish</a></li>
        </ul>
      </div>
      <div class="footer-social">
        <h4>Ijtimoiy tarmoqlar</h4>
        <div class="social-icons">
          <a href="#"><i class="icon-instagram"></i></a>
          <a href="#"><i class="icon-facebook"></i></a>
          <a href="#"><i class="icon-telegram"></i></a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 Kafe.uz. Barcha huquqlar himoyalangan.</p>
    </div>
  </div>
</footer>
```

## Data Models

### Menu Item Model

```javascript
const MenuItem = {
  id: Number,           // Unique identifier
  name: String,         // Item name (e.g., "Cappuccino")
  description: String,  // Short description
  price: Number,        // Price in so'm
  category: String,     // Category: 'coffee', 'tea', 'desserts', 'food'
  image: String,        // Image filename
  available: Boolean    // Availability status
};
```

**Example:**
```javascript
const menuItems = [
  {
    id: 1,
    name: "Cappuccino",
    description: "Klassik italyan kofesi",
    price: 25000,
    category: "coffee",
    image: "cappuccino.jpg",
    available: true
  },
  {
    id: 2,
    name: "Tiramisu",
    description: "Italyan deserti",
    price: 35000,
    category: "desserts",
    image: "tiramisu.jpg",
    available: true
  }
];
```

### Contact Information Model

```javascript
const ContactInfo = {
  phone: String,        // Phone number
  email: String,        // Email address
  address: String,      // Physical address
  hours: String,        // Working hours
  mapUrl: String,       // Google Maps embed URL
  social: {
    instagram: String,  // Instagram URL
    facebook: String,   // Facebook URL
    telegram: String    // Telegram URL
  }
};
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Navigation Links Target Valid Sections

*For any* navigation link in the header, clicking it should scroll to a section that exists in the DOM with a matching ID.

**Validates: Requirements 1.3**

### Property 2: Responsive Breakpoints Maintain Layout Integrity

*For any* viewport width, the website should display content without horizontal scrolling and all interactive elements should remain accessible.

**Validates: Requirements 7.1, 7.2, 7.3, 7.4**

### Property 3: Menu Filter Consistency

*For any* menu category filter selection, all visible menu items should belong to the selected category (or all categories if "all" is selected).

**Validates: Requirements 3.2**

### Property 4: Image Lazy Loading

*For any* image marked with lazy loading, it should only be loaded when it enters or is about to enter the viewport.

**Validates: Requirements 9.4**

### Property 5: Contact Link Functionality

*For any* contact link (phone, email), clicking it should trigger the appropriate system action (phone dialer or email client).

**Validates: Requirements 5.6, 5.7**

### Property 6: Header Scroll State

*For any* scroll position greater than 50 pixels from the top, the header should have the "scrolled" class applied with solid background.

**Validates: Requirements 1.4**

### Property 7: Smooth Scroll Behavior

*For any* internal anchor link click, the page should smoothly scroll to the target section rather than jumping instantly.

**Validates: Requirements 1.3, 9.5**

### Property 8: Menu Item Display Completeness

*For any* menu item displayed, it should contain all required fields: name, description, price, and image.

**Validates: Requirements 3.3**

### Property 9: Mobile Menu Toggle

*For any* mobile menu toggle button click, the navigation menu should alternate between open and closed states.

**Validates: Requirements 1.3**

### Property 10: Image Optimization

*For any* image loaded on the page, it should be in an optimized web format (WebP with fallback) and appropriately sized for its display context.

**Validates: Requirements 9.2**

## Error Handling

### Image Loading Errors

**Strategy:** Provide fallback images and graceful degradation

```javascript
function handleImageError(img) {
  img.src = 'images/placeholder.jpg';
  img.alt = 'Image not available';
  console.warn(`Failed to load image: ${img.dataset.src}`);
}

// Apply to all images
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => handleImageError(img));
});
```

### Map Loading Errors

**Strategy:** Show static image or address text if iframe fails

```javascript
function handleMapError() {
  const mapContainer = document.querySelector('.contact-map');
  mapContainer.innerHTML = `
    <div class="map-fallback">
      <p>Xarita yuklanmadi</p>
      <p>Manzil: Toshkent sh., Amir Temur ko'chasi 1</p>
    </div>
  `;
}
```

### Navigation Errors

**Strategy:** Validate section existence before scrolling

```javascript
function scrollToSection(sectionId) {
  const section = document.querySelector(sectionId);
  if (!section) {
    console.error(`Section not found: ${sectionId}`);
    return;
  }
  section.scrollIntoView({ behavior: 'smooth' });
}
```

### JavaScript Disabled

**Strategy:** Ensure basic functionality works without JavaScript

- All sections visible and accessible
- Navigation links work as standard anchor links
- Forms submit normally (if added later)
- CSS-only mobile menu fallback

## Testing Strategy

### Unit Tests

Unit tests will verify specific functionality and edge cases:

1. **Navigation Tests**
   - Test smooth scroll function with valid section IDs
   - Test scroll behavior with invalid section IDs
   - Test mobile menu toggle functionality

2. **Menu Filter Tests**
   - Test filter with each category
   - Test "all" filter shows all items
   - Test empty category handling

3. **Image Lazy Loading Tests**
   - Test images load when entering viewport
   - Test images don't load when outside viewport
   - Test error handling for failed image loads

4. **Responsive Tests**
   - Test layout at common breakpoints (320px, 768px, 1024px, 1920px)
   - Test mobile menu appears below 768px
   - Test grid columns adjust correctly

### Property-Based Tests

Property-based tests will verify universal properties across many inputs using a JavaScript property testing library (fast-check):

**Configuration:**
- Minimum 100 iterations per test
- Use fast-check library for JavaScript property testing
- Each test references its design document property

**Test Examples:**

1. **Property 1: Navigation Links Target Valid Sections**
   ```javascript
   // Feature: kafe-uz-website, Property 1: Navigation Links Target Valid Sections
   // Validates: Requirements 1.3
   ```
   Generate random section IDs, verify all navigation links point to existing sections

2. **Property 3: Menu Filter Consistency**
   ```javascript
   // Feature: kafe-uz-website, Property 3: Menu Filter Consistency
   // Validates: Requirements 3.2
   ```
   Generate random menu items with categories, apply filters, verify only matching items visible

3. **Property 6: Header Scroll State**
   ```javascript
   // Feature: kafe-uz-website, Property 6: Header Scroll State
   // Validates: Requirements 1.4
   ```
   Generate random scroll positions, verify header class applied correctly

**Testing Balance:**
- Unit tests focus on specific examples and integration points
- Property tests handle comprehensive input coverage through randomization
- Both approaches are complementary and necessary for full coverage

### Manual Testing Checklist

- [ ] Test on real devices (iOS, Android, Desktop)
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Verify all links work correctly
- [ ] Check image quality and loading speed
- [ ] Verify accessibility with screen reader
- [ ] Test with slow network connection
- [ ] Verify color contrast ratios
- [ ] Test keyboard navigation

### Performance Testing

- Lighthouse audit: Target score >90 for Performance, Accessibility, Best Practices, SEO
- Page load time: <3 seconds on 3G connection
- First Contentful Paint: <1.5 seconds
- Largest Contentful Paint: <2.5 seconds
- Cumulative Layout Shift: <0.1

## Implementation Notes

### CSS Variables for Theming

```css
:root {
  /* Colors */
  --color-primary: #8B4513;      /* Coffee brown */
  --color-secondary: #D2691E;    /* Lighter brown */
  --color-accent: #FFD700;       /* Gold */
  --color-text: #333333;
  --color-text-light: #666666;
  --color-background: #FFFFFF;
  --color-background-alt: #F5F5F5;
  
  /* Typography */
  --font-primary: 'Montserrat', sans-serif;
  --font-secondary: 'Playfair Display', serif;
  
  /* Spacing */
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 2rem;
  --spacing-lg: 4rem;
  --spacing-xl: 6rem;
  
  /* Breakpoints */
  --breakpoint-mobile: 768px;
  --breakpoint-tablet: 1024px;
}
```

### Accessibility Considerations

- Semantic HTML5 elements
- ARIA labels for icon buttons
- Sufficient color contrast (WCAG AA minimum)
- Keyboard navigation support
- Focus indicators for interactive elements
- Alt text for all images
- Skip to content link

### Performance Optimizations

1. **Image Optimization:**
   - Use WebP format with JPEG/PNG fallback
   - Implement responsive images with srcset
   - Lazy load images below the fold
   - Compress images to <200KB

2. **CSS Optimization:**
   - Minimize and combine CSS files
   - Use CSS containment for isolated components
   - Avoid expensive CSS selectors

3. **JavaScript Optimization:**
   - Defer non-critical JavaScript
   - Use event delegation for dynamic elements
   - Debounce scroll and resize events
   - Minimize DOM manipulation

4. **Caching Strategy:**
   - Set appropriate cache headers
   - Use service worker for offline support (optional)
   - Implement browser caching for static assets
