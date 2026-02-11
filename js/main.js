// ===================================
// Main JavaScript
// ===================================

// Menu Data
const menuItems = [
    // Coffee
    {
        id: 1,
        name: "Cappuccino",
        description: "Klassik italyan kofesi, yumshoq ko'pik bilan",
        price: 25000,
        category: "coffee",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
        available: true
    },
    {
        id: 2,
        name: "Espresso",
        description: "Kuchli va boy ta'mli kofe",
        price: 20000,
        category: "coffee",
        image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80",
        available: true
    },
    {
        id: 3,
        name: "Latte",
        description: "Sut va kofe aralashmasi",
        price: 28000,
        category: "coffee",
        image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&q=80",
        available: true
    },
    {
        id: 4,
        name: "Americano",
        description: "Suvli espresso, yumshoq ta'm",
        price: 22000,
        category: "coffee",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80",
        available: true
    },
    {
        id: 13,
        name: "Mocha",
        description: "Kofe va shokolad aralashmasi",
        price: 30000,
        category: "coffee",
        image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&q=80",
        available: true,
        hidden: true
    },
    {
        id: 14,
        name: "Macchiato",
        description: "Espresso va sut ko'pigi",
        price: 24000,
        category: "coffee",
        image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&q=80",
        available: true,
        hidden: true
    },
    // Tea
    {
        id: 5,
        name: "Ko'k choy",
        description: "Tabiiy ko'k choy, antioksidantlar bilan",
        price: 15000,
        category: "tea",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80",
        available: true
    },
    {
        id: 6,
        name: "Qora choy",
        description: "An'anaviy qora choy",
        price: 12000,
        category: "tea",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&q=80",
        available: true
    },
    {
        id: 15,
        name: "Kok choy limon bilan",
        description: "Yangi limon va ko'k choy",
        price: 18000,
        category: "tea",
        image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80",
        available: true,
        hidden: true
    },
    {
        id: 16,
        name: "Meva choyi",
        description: "Turli mevalar aralashmasi",
        price: 16000,
        category: "tea",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80",
        available: true,
        hidden: true
    },
    // Desserts
    {
        id: 7,
        name: "Tiramisu",
        description: "Klassik italyan deserti",
        price: 35000,
        category: "desserts",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80",
        available: true
    },
    {
        id: 8,
        name: "Cheesecake",
        description: "Yumshoq va mazali cheesecake",
        price: 32000,
        category: "desserts",
        image: "https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=400&q=80",
        available: true
    },
    {
        id: 9,
        name: "Brownie",
        description: "Shokoladli brownie, muzqaymoq bilan",
        price: 28000,
        category: "desserts",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80",
        available: true
    },
    {
        id: 17,
        name: "Panna Cotta",
        description: "Italyan sut deserti",
        price: 30000,
        category: "desserts",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80",
        available: true,
        hidden: true
    },
    {
        id: 18,
        name: "Macarons",
        description: "Fransuz pechenyesi, turli xil ta'mlar",
        price: 25000,
        category: "desserts",
        image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&q=80",
        available: true,
        hidden: true
    },
    // Food
    {
        id: 10,
        name: "Caesar Salad",
        description: "Tovuq go'shti va parmesan bilan",
        price: 45000,
        category: "food",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80",
        available: true
    },
    {
        id: 11,
        name: "Pasta Carbonara",
        description: "Klassik italyan pastasi",
        price: 50000,
        category: "food",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80",
        available: true
    },
    {
        id: 12,
        name: "Club Sandwich",
        description: "Tovuq, bekon va sabzavotlar bilan",
        price: 42000,
        category: "food",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80",
        available: true
    },
    {
        id: 19,
        name: "Burger",
        description: "Klassik burger, kartoshka fri bilan",
        price: 48000,
        category: "food",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
        available: true,
        hidden: true
    },
    {
        id: 20,
        name: "Pizza Margherita",
        description: "Klassik italyan pitsasi",
        price: 55000,
        category: "food",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
        available: true,
        hidden: true
    },
    {
        id: 21,
        name: "Steak",
        description: "Mol go'shti steak, garnitur bilan",
        price: 85000,
        category: "food",
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&q=80",
        available: true,
        hidden: true
    }
];

let showAllItems = false;

// Render Menu Items
function renderMenuItems(items) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    // Filter items based on showAllItems flag
    const itemsToShow = showAllItems ? items : items.filter(item => !item.hidden);
    
    itemsToShow.forEach(item => {
        const menuItemHTML = `
            <div class="menu-item" data-category="${item.category}">
                <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='images/placeholder.svg'" class="loaded">
                <h3 class="item-name">${item.name}</h3>
                <p class="item-description">${item.description}</p>
                <span class="item-price">${item.price.toLocaleString('uz-UZ')} so'm</span>
            </div>
        `;
        menuGrid.innerHTML += menuItemHTML;
    });
    
    // Add loaded class to images after render
    setTimeout(() => {
        const images = menuGrid.querySelectorAll('img');
        images.forEach(img => {
            if (img.complete) {
                img.classList.add('loaded');
            } else {
                img.addEventListener('load', function() {
                    this.classList.add('loaded');
                });
            }
        });
    }, 100);
    
    // Update button text
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        const btnText = loadMoreBtn.querySelector('span');
        const btnIcon = loadMoreBtn.querySelector('svg polyline');
        if (showAllItems) {
            btnText.textContent = 'Kamroq ko\'rsatish';
            btnIcon.setAttribute('points', '18 15 12 9 6 15');
        } else {
            btnText.textContent = 'Barcha menyular';
            btnIcon.setAttribute('points', '6 9 12 15 18 9');
        }
    }
}

// Filter Menu Items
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

// Initialize Menu
document.addEventListener('DOMContentLoaded', function() {
    // Render all menu items
    renderMenuItems(menuItems);
    
    // Setup filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');
            
            // Filter menu
            const category = this.dataset.filter;
            filterMenu(category);
        });
    });
    
    // Load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            showAllItems = !showAllItems;
            renderMenuItems(menuItems);
            
            // Smooth scroll to show new items
            if (showAllItems) {
                setTimeout(() => {
                    const menuGrid = document.getElementById('menuGrid');
                    const lastItems = menuGrid.querySelectorAll('.menu-item');
                    if (lastItems.length > 12) {
                        lastItems[12].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                }, 100);
            }
        });
    }
    
    // Image load animation
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
        
        // If image is already loaded (cached)
        if (img.complete) {
            img.classList.add('loaded');
        }
    });
    
    // Scroll reveal animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);
    
    // Observe sections for scroll reveal
    const sections = document.querySelectorAll('.menu, .about, .contact');
    sections.forEach(section => {
        section.classList.add('scroll-reveal');
        observer.observe(section);
    });
});

// Error handling for map
window.addEventListener('load', function() {
    const mapIframe = document.querySelector('.contact-map iframe');
    if (mapIframe) {
        mapIframe.addEventListener('error', function() {
            const mapContainer = document.querySelector('.contact-map');
            mapContainer.innerHTML = `
                <div class="map-fallback" style="padding: 2rem; text-align: center; background: #f5f5f5; border-radius: 10px;">
                    <p style="font-size: 1.2rem; margin-bottom: 1rem;">Xarita yuklanmadi</p>
                    <p style="color: #666;">Manzil: Toshkent sh., Amir Temur ko'chasi 1</p>
                </div>
            `;
        });
    }
    
    // Global image error handler
    document.addEventListener('error', function(e) {
        if (e.target.tagName === 'IMG') {
            e.target.src = 'images/placeholder.svg';
            e.target.alt = 'Rasm yuklanmadi';
            console.warn('Image failed to load:', e.target.dataset.originalSrc || e.target.src);
        }
    }, true);
});
