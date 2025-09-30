// Navigation Toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('active');
});

// Close navigation when clicking outside
document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !mainNav.contains(e.target)) {
        mainNav.classList.remove('active');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        // Close mobile menu after clicking
        mainNav.classList.remove('active');
    });
});

// Menu Categories functionality
const menuCategories = document.querySelectorAll('.category-item');
const menuData = {
    salads: [
        {            name: "САЛАТ ЦЕЗАРЬ",
            description: "Свежий салат с курицей, сыром пармезан, сухариками и фирменным соусом цезарь",
            price: "8.50",
            plateImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
            foodImage: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=300&h=200&fit=crop"
        },
        {
            name: "ГРЕЧЕСКИЙ САЛАТ",
            description: "Традиционный греческий салат с томатами, огурцами, оливками и сыром фета",
            price: "7.00",
            plateImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
            foodImage: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=200&fit=crop"
        }
    ],
    hot: [
        {
            name: "МЯСО ПО-ВЕНСКИ",
            description: "Медальоны из вырезки свинины с обжаренными картофельными дольками под соусом терияки, овощами гриль, маринованными огурцами",
            price: "12.00",
            plateImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
            foodImage: "https://images.unsplash.com/photo-1558030006-450675393462?w=300&h=200&fit=crop"
        },
        {
            name: "МЕДАЛЬОНЫ ОТ ШЕФА",
            description: "Медальоны из вырезки свинины с обжаренными картофельными дольками под соусом терияки, овощами гриль",
            price: "9.00",
            plateImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
            foodImage: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop"
        },
        {
            name: "СТЕЙК РИБАЙ",
            description: "Сочный стейк рибай с картофелем по-деревенски и овощами на гриле",
            price: "15.00",
            plateImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
            foodImage: "https://images.unsplash.com/photo-1558030006-450675393462?w=300&h=200&fit=crop"
        }
    ],
    desserts: [
        {
            name: "ТИРАМИСУ",
            description: "Классический итальянский десерт с кофе и маскарпоне",
            price: "6.00",
            plateImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
            foodImage: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=200&fit=crop"
        },
        {
            name: "ЧИЗКЕЙК",
            description: "Нежный чизкейк с ягодным соусом",
            price: "5.50",
            plateImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
            foodImage: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&h=200&fit=crop"
        }
    ]
};

const barData = [
    {
        name: "МОХИТО",
        description: "Ром, спрайт, мята, лайм, лимон",
        price: "6.00",
        image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=300&h=400&fit=crop"
    },
    {
        name: "ЛОНГ АЙЛЕНД АЙСТ ТИ",
        description: "Джин, водка, ром, текила, ликер Трипл Сек, кола, лимон",
        price: "8.00",
        image: "https://images.unsplash.com/photo-1560512823-829485b8bf24?w=300&h=400&fit=crop"
    },
    {
        name: "ПИНА КОЛАДА",
        description: "Белый ром, кокосовое молоко, ананасовый сок, лед",
        price: "7.50",
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=400&fit=crop"
    },
    {
        name: "КОСМОПОЛИТАН",
        description: "Водка, клюквенный сок, лайм, куантро",
        price: "7.00",
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300&h=400&fit=crop"
    }
];

// Menu category switching
menuCategories.forEach(category => {
    category.addEventListener('click', () => {
        // Remove active class from all categories
        menuCategories.forEach(cat => cat.classList.remove('active'));
        // Add active class to clicked category
        category.classList.add('active');
        
        // Get category type
        const categoryType = category.dataset.category;
        
        // Update menu items
        updateMenuItems(categoryType);
    });
});

function updateMenuItems(category) {
    const menuItemsContainer = document.querySelector('.menu-items');
    const items = menuData[category] || menuData.hot;
    
    menuItemsContainer.innerHTML = '';
    
    items.forEach((item, index) => {
        const menuItem = document.createElement('div');
        menuItem.className = `menu-item ${index === 0 ? 'active' : ''}`;
        menuItem.innerHTML = `
            <div class="dish-image">
                <div class="plate-container">
                    <img src="${item.plateImage}" alt="${item.name}" class="dish-plate" />
                    <div class="dish-overlay">
                        <img src="${item.foodImage}" alt="${item.name}" class="food-item" />
                    </div>
                </div>
            </div>
            <div class="dish-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="price">${item.price} лв</div>
            </div>
        `;
        menuItemsContainer.appendChild(menuItem);
    });
    
    // Reset carousel
    currentMenuSlide = 0;
    updateMenuCarousel();
}

// Menu Carousel functionality
let currentMenuSlide = 0;
const menuItems = document.querySelector('.menu-items');
const menuPrevBtn = document.getElementById('menuPrev');
const menuNextBtn = document.getElementById('menuNext');
const menuDots = document.querySelectorAll('.menu-section .dot');

function updateMenuCarousel() {
    const items = document.querySelectorAll('.menu-item');
    items.forEach((item, index) => {
        item.classList.remove('active');
        if (index === currentMenuSlide) {
            item.classList.add('active');
        }
    });
    
    // Update dots
    const dots = document.querySelectorAll('.menu-section .dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentMenuSlide) {
            dot.classList.add('active');
        }
    });
}

menuPrevBtn.addEventListener('click', () => {
    const items = document.querySelectorAll('.menu-item');
    currentMenuSlide = currentMenuSlide > 0 ? currentMenuSlide - 1 : items.length - 1;
    updateMenuCarousel();
});

menuNextBtn.addEventListener('click', () => {
    const items = document.querySelectorAll('.menu-item');
    currentMenuSlide = currentMenuSlide < items.length - 1 ? currentMenuSlide + 1 : 0;
    updateMenuCarousel();
});

// Menu dots functionality
document.querySelectorAll('.menu-section .dot').forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentMenuSlide = index;
        updateMenuCarousel();
    });
});

// Bar Carousel functionality
let currentBarSlide = 0;
const barItems = document.querySelector('.bar-items');
const barPrevBtn = document.getElementById('barPrev');
const barNextBtn = document.getElementById('barNext');

function updateBarCarousel() {
    const items = document.querySelectorAll('.bar-item');
    items.forEach((item, index) => {
        item.classList.remove('active');
        if (index === currentBarSlide) {
            item.classList.add('active');
        }
    });
    
    // Update dots
    const dots = document.querySelectorAll('.bar-section .dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentBarSlide) {
            dot.classList.add('active');
        }
    });
}

function initializeBarItems() {
    const barItemsContainer = document.querySelector('.bar-items');
    barItemsContainer.innerHTML = '';
    
    barData.forEach((item, index) => {
        const barItem = document.createElement('div');
        barItem.className = `bar-item ${index === 0 ? 'active' : ''}`;
        barItem.innerHTML = `
            <div class="drink-image">
                <img src="${item.image}" alt="${item.name}" />
            </div>
            <div class="drink-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="price">${item.price} лв</div>
            </div>
        `;
        barItemsContainer.appendChild(barItem);
    });
}

barPrevBtn.addEventListener('click', () => {
    const items = document.querySelectorAll('.bar-item');
    currentBarSlide = currentBarSlide > 0 ? currentBarSlide - 1 : items.length - 1;
    updateBarCarousel();
});

barNextBtn.addEventListener('click', () => {
    const items = document.querySelectorAll('.bar-item');
    currentBarSlide = currentBarSlide < items.length - 1 ? currentBarSlide + 1 : 0;
    updateBarCarousel();
});

// Bar dots functionality
document.querySelectorAll('.bar-section .dot').forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentBarSlide = index;
        updateBarCarousel();
    });
});

// Auto-advance carousels
function autoAdvanceCarousels() {
    // Auto-advance menu carousel
    setInterval(() => {
        const menuItems = document.querySelectorAll('.menu-item');
        if (menuItems.length > 1) {
            currentMenuSlide = currentMenuSlide < menuItems.length - 1 ? currentMenuSlide + 1 : 0;
            updateMenuCarousel();
        }
    }, 5000);
    
    // Auto-advance bar carousel
    setInterval(() => {
        const barItems = document.querySelectorAll('.bar-item');
        if (barItems.length > 1) {
            currentBarSlide = currentBarSlide < barItems.length - 1 ? currentBarSlide + 1 : 0;
            updateBarCarousel();
        }
    }, 6000);
}

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(26, 26, 26, 0.98)';
    } else {
        header.style.background = 'rgba(26, 26, 26, 0.95)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.menu-item, .bar-item, .category-item, .drink-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeBarItems();
    autoAdvanceCarousels();
    
    // Initialize with hot dishes active
    updateMenuItems('hot');
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        // Navigate menu carousel left
        const menuItems = document.querySelectorAll('.menu-item');
        if (menuItems.length > 1) {
            currentMenuSlide = currentMenuSlide > 0 ? currentMenuSlide - 1 : menuItems.length - 1;
            updateMenuCarousel();
        }
    } else if (e.key === 'ArrowRight') {
        // Navigate menu carousel right
        const menuItems = document.querySelectorAll('.menu-item');
        if (menuItems.length > 1) {
            currentMenuSlide = currentMenuSlide < menuItems.length - 1 ? currentMenuSlide + 1 : 0;
            updateMenuCarousel();
        }
    } else if (e.key === 'Escape') {
        // Close navigation
        mainNav.classList.remove('active');
    }
});

// Touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

function handleSwipe() {
    const swipeThreshold = 50;
    const swipeDistance = touchEndX - touchStartX;
    
    if (Math.abs(swipeDistance) > swipeThreshold) {
        if (swipeDistance > 0) {
            // Swipe right - previous slide
            document.getElementById('menuPrev').click();
        } else {
            // Swipe left - next slide
            document.getElementById('menuNext').click();
        }
    }
}

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

// Preload images for better performance
function preloadImages() {
    const imageUrls = [
        ...Object.values(menuData).flat().map(item => item.image),
        ...barData.map(item => item.image)
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Initialize image preloading
document.addEventListener('DOMContentLoaded', preloadImages);