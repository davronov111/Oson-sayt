# Manual Testing Checklist

## Browser Testing

### Desktop Browsers
- [ ] Chrome (oxirgi versiya)
  - [ ] Navigation ishlayapti
  - [ ] Menu filter ishlayapti
  - [ ] Smooth scrolling ishlayapti
  - [ ] Rasmlar yuklanmoqda
  - [ ] Animatsiyalar ishlayapti

- [ ] Firefox (oxirgi versiya)
  - [ ] Navigation ishlayapti
  - [ ] Menu filter ishlayapti
  - [ ] Smooth scrolling ishlayapti
  - [ ] Rasmlar yuklanmoqda
  - [ ] Animatsiyalar ishlayapti

- [ ] Safari (oxirgi versiya)
  - [ ] Navigation ishlayapti
  - [ ] Menu filter ishlayapti
  - [ ] Smooth scrolling ishlayapti
  - [ ] Rasmlar yuklanmoqda
  - [ ] Animatsiyalar ishlayapti

- [ ] Edge (oxirgi versiya)
  - [ ] Navigation ishlayapti
  - [ ] Menu filter ishlayapti
  - [ ] Smooth scrolling ishlayapti
  - [ ] Rasmlar yuklanmoqda
  - [ ] Animatsiyalar ishlayapti

### Mobile Browsers
- [ ] Chrome Mobile (Android)
  - [ ] Mobile menu ishlayapti
  - [ ] Touch scrolling silliq
  - [ ] Responsive layout to'g'ri
  - [ ] Rasmlar optimallashtirilgan

- [ ] Safari Mobile (iOS)
  - [ ] Mobile menu ishlayapti
  - [ ] Touch scrolling silliq
  - [ ] Responsive layout to'g'ri
  - [ ] Rasmlar optimallashtirilgan

## Responsive Testing

### Viewport Sizes
- [ ] 320px (Small mobile)
  - [ ] Content to'liq ko'rinadi
  - [ ] Horizontal scroll yo'q
  - [ ] Text o'qiladi

- [ ] 375px (iPhone)
  - [ ] Layout to'g'ri
  - [ ] Navigation ishlayapti
  - [ ] Images scaled correctly

- [ ] 768px (Tablet portrait)
  - [ ] 2-column menu grid
  - [ ] Navigation visible
  - [ ] Spacing appropriate

- [ ] 1024px (Tablet landscape)
  - [ ] 2-column layouts
  - [ ] Full navigation visible
  - [ ] Images properly sized

- [ ] 1920px (Desktop)
  - [ ] 3-column menu grid
  - [ ] Content centered
  - [ ] Max-width respected

## Functionality Testing

### Navigation
- [ ] Logo link qaytadi home ga
- [ ] Barcha navigation linklar ishlayapti
- [ ] Smooth scroll to sections
- [ ] Active section highlighted
- [ ] Mobile menu toggle ishlayapti
- [ ] Mobile menu yopiladi link bosilganda

### Hero Section
- [ ] Background image yuklanmoqda
- [ ] Text o'qiladi
- [ ] CTA button ishlayapti
- [ ] Animations play on load

### Menu Section
- [ ] Barcha menu items ko'rinmoqda
- [ ] Filter buttons ishlayapti
- [ ] "Hammasi" filter barcha itemlarni ko'rsatadi
- [ ] Category filters to'g'ri ishlayapti
- [ ] Menu item hover effects ishlayapti
- [ ] Rasmlar lazy load qilinmoqda

### About Section
- [ ] Text o'qiladi
- [ ] Images yuklanmoqda
- [ ] Hover effects ishlayapti
- [ ] Scroll animation triggers

### Contact Section
- [ ] Phone link telefon ochadi (mobile)
- [ ] Email link email client ochadi
- [ ] Map yuklanmoqda
- [ ] Map fallback ishlayapti (agar map yuklanmasa)
- [ ] Social links yangi tabda ochiladi
- [ ] Working hours ko'rinmoqda

### Footer
- [ ] Barcha linklar ishlayapti
- [ ] Social icons ishlayapti
- [ ] Copyright text to'g'ri

## Performance Testing

### Lighthouse Audit
- [ ] Performance score > 90
- [ ] Accessibility score > 90
- [ ] Best Practices score > 90
- [ ] SEO score > 90

### Load Times
- [ ] First Contentful Paint < 1.5s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Time to Interactive < 3s
- [ ] Total page load < 3s (3G)

### Image Optimization
- [ ] Barcha rasmlar < 200KB
- [ ] WebP format qo'llab-quvvatlanadi
- [ ] Lazy loading ishlayapti
- [ ] Placeholder images ko'rinmoqda

## Accessibility Testing

### Keyboard Navigation
- [ ] Tab order mantiqiy
- [ ] Barcha interactive elements accessible
- [ ] Focus indicators ko'rinmoqda
- [ ] Skip to content link ishlayapti
- [ ] Enter key activates buttons/links

### Screen Reader Testing
- [ ] ARIA labels to'g'ri
- [ ] Alt text barcha rasmlarda
- [ ] Headings hierarchy to'g'ri
- [ ] Landmarks (nav, main, footer) aniqlangan

### Color Contrast
- [ ] Text contrast ratio > 4.5:1
- [ ] Button contrast sufficient
- [ ] Link colors distinguishable

### Other Accessibility
- [ ] No flashing content
- [ ] Animations respect prefers-reduced-motion
- [ ] Form labels associated correctly
- [ ] Error messages clear

## Error Handling

### Image Errors
- [ ] Placeholder ko'rinmoqda agar rasm yuklanmasa
- [ ] Console error logged
- [ ] Alt text displayed

### Map Errors
- [ ] Fallback content ko'rinmoqda
- [ ] Address still visible
- [ ] No broken layout

### JavaScript Disabled
- [ ] Noscript warning ko'rinmoqda
- [ ] Basic content accessible
- [ ] Navigation links ishlayapti

## Cross-Device Testing

### Real Devices
- [ ] iPhone (Safari)
- [ ] Android phone (Chrome)
- [ ] iPad (Safari)
- [ ] Android tablet (Chrome)
- [ ] Windows laptop (Chrome/Edge)
- [ ] Mac (Safari/Chrome)

## Network Conditions

### Slow 3G
- [ ] Page loads < 5s
- [ ] Images load progressively
- [ ] No timeout errors

### Offline
- [ ] Appropriate error messages
- [ ] Cached content available (if service worker)

## Final Checks

- [ ] No console errors
- [ ] No console warnings (critical)
- [ ] All links work
- [ ] All images load
- [ ] Favicon present
- [ ] Meta tags correct
- [ ] Open Graph tags work
- [ ] Mobile viewport meta tag present
- [ ] HTTPS (if deployed)
- [ ] Gzip compression enabled (if deployed)
