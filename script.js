// Menu Data
const menuItems = [
    // Starters
    {
        id: 's1',
        name: "Seared Scallops",
        description: "Pan-seared Atlantic scallops, cauliflower purée, truffle oil, and crispy pancetta.",
        price: 2500,
        category: 'starter',
        image: "https://picsum.photos/id/1060/600/400",
        tags: ['gluten-free', 'signature']
    },
    {
        id: 's2',
        name: "Heirloom Beet Salad",
        description: "Roasted beets, goat cheese mousse, candied walnuts, and balsamic reduction.",
        price: 1800,
        category: 'starter',
        image: "https://italianfoodforever.com/wp-content/uploads/2019/08/beettomatosaladtop.jpg",
        tags: ['vegetarian', 'gluten-free']
    },
    {
        id: 's3',
        name: "Wagyu Beef Carpaccio",
        description: "Thinly sliced A5 Wagyu, capers, parmesan shavings, and truffle aioli.",
        price: 3200,
        category: 'starter',
        image: "https://nadialim.com/wp-content/uploads/2020/09/Beef-carpaccio2c-Japanese-style-820x820.jpg",
        tags: []
    },
    // Mains
    {
        id: 'm1',
        name: "Herb-Crusted Lamb Rack",
        description: "Served pink with dauphinoise potatoes, seasonal greens, and a red wine jus.",
        price: 4800,
        category: 'main',
        image: "https://picsum.photos/id/22/600/400",
        tags: ['signature', 'gluten-free']
    },
    {
        id: 'm2',
        name: "Wild Mushroom Risotto",
        description: "Arborio rice, porcini mushrooms, truffle butter, and aged parmesan crisp.",
        price: 3000,
        category: 'main',
        image: "https://picsum.photos/id/674/600/400",
        tags: ['vegetarian', 'gluten-free']
    },
    {
        id: 'm3',
        name: "Pan-Roasted Sea Bass",
        description: "Sustainable sea bass fillet, saffron risotto cake, asparagus, and lemon butter sauce.",
        price: 4200,
        category: 'main',
        image: "https://picsum.photos/id/429/600/400",
        tags: ['gluten-free']
    },
    {
        id: 'm4',
        name: "Smoked Eggplant Tagine",
        description: "Slow-cooked eggplant, chickpeas, apricots, almonds, served with fluffy couscous.",
        price: 2800,
        category: 'main',
        image: "https://picsum.photos/id/493/600/400",
        tags: ['vegan', 'spicy']
    },
    // Desserts
    {
        id: 'd1',
        name: "Dark Chocolate Fondant",
        description: "Molten center, served with Madagascar vanilla bean ice cream.",
        price: 1500,
        category: 'dessert',
        image: "https://picsum.photos/id/108/600/400",
        tags: ['vegetarian', 'signature']
    },
    {
        id: 'd2',
        name: "Lemon Basil Tart",
        description: "Zesty lemon curd, basil infused pastry, Italian meringue.",
        price: 1200,
        category: 'dessert',
        image: "https://picsum.photos/id/305/600/400",
        tags: ['vegetarian']
    }
];

// Navigation scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = mobileToggle.querySelector('.menu-icon');
const closeIcon = mobileToggle.querySelector('.close-icon');

mobileToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
});

// Close mobile menu when clicking a link
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    });
});

// Menu filtering
let currentCategory = 'starter';

function renderMenu(category) {
    const menuGrid = document.getElementById('menuGrid');
    const filteredItems = menuItems.filter(item => item.category === category);
    
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-item">
            <div class="menu-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h4 class="menu-item-name">${item.name}</h4>
                    <span class="menu-item-price">৳ ${item.price.toLocaleString()}</span>
                </div>
                <p class="menu-item-description">${item.description}</p>
                <div class="menu-item-tags">
                    ${item.tags.map(tag => `<span class="menu-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// Category tabs
const categoryTabs = document.querySelectorAll('.category-tab');
categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        categoryTabs.forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');
        // Render menu for selected category
        const category = tab.dataset.category;
        currentCategory = category;
        renderMenu(category);
    });
});

// Initial menu render
renderMenu(currentCategory);

// Reservation form
const reservationForm = document.getElementById('reservationForm');
const successMessage = document.getElementById('successMessage');

reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(reservationForm);
    const name = formData.get('name');
    
    // Show loading state
    const submitBtn = reservationForm.querySelector('.btn-submit');
    submitBtn.disabled = true;
    submitBtn.querySelector('.submit-text').classList.add('hidden');
    submitBtn.querySelector('.submit-loading').classList.remove('hidden');
    
    // Simulate API call
    setTimeout(() => {
        // Hide form and show success message
        reservationForm.style.display = 'none';
        successMessage.classList.remove('hidden');
        document.getElementById('guestName').textContent = name;
    }, 1500);
});

// Reset form function
function resetForm() {
    reservationForm.reset();
    reservationForm.style.display = 'flex';
    successMessage.classList.add('hidden');
    
    const submitBtn = reservationForm.querySelector('.btn-submit');
    submitBtn.disabled = false;
    submitBtn.querySelector('.submit-text').classList.remove('hidden');
    submitBtn.querySelector('.submit-loading').classList.add('hidden');
}

// Smooth scrolling for anchor links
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
    });
});
