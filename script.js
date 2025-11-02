// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 56; // 56px is navbar height
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Form submission handler
const contactForm = document.querySelector('#contact form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Simple validation
        if (name && email && message) {
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(62, 39, 35, 0.95)';
    } else {
        navbar.style.backgroundColor = 'rgba(62, 39, 35, 1)';
    }
});

// Add fade-in animation on scroll for cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.card, .ingredient-card').forEach(card => {
    observer.observe(card);
});

// Gallery image modal (simple lightbox effect)
document.querySelectorAll('.gallery-img').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', function () {
        // Create modal overlay
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            cursor: pointer;
        `;

        // Create enlarged image
        const enlargedImg = document.createElement('img');
        enlargedImg.src = this.src;
        enlargedImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            object-fit: contain;
            border-radius: 10px;
        `;

        overlay.appendChild(enlargedImg);
        document.body.appendChild(overlay);

        // Close on click
        overlay.addEventListener('click', () => {
            document.body.removeChild(overlay);
        });
    });
});

// Coffee detail data
const coffeeDetails = {
    'latte': {
        image: 'Final Web/gallery/latte.jpg',
        price: '$4.50',
        titleKey: 'detail.latte.title',
        descriptionKey: 'detail.latte.description',
        ingredientsKey: 'detail.latte.ingredients',
        nutritionKey: 'detail.latte.nutrition',
        caffeineKey: 'detail.latte.caffeine',
        icon: 'bi-cup-hot'
    },
    'espresso': {
        image: 'Final Web/gallery/espresso.jpg',
        price: '$3.50',
        titleKey: 'detail.espresso.title',
        descriptionKey: 'detail.espresso.description',
        ingredientsKey: 'detail.espresso.ingredients',
        nutritionKey: 'detail.espresso.nutrition',
        caffeineKey: 'detail.espresso.caffeine',
        icon: 'bi-cup-straw'
    },
    'iced-coffee': {
        image: 'Final Web/gallery/ice_coffee.jpg',
        price: '$4.00',
        titleKey: 'detail.iced.title',
        descriptionKey: 'detail.iced.description',
        ingredientsKey: 'detail.iced.ingredients',
        nutritionKey: 'detail.iced.nutrition',
        caffeineKey: 'detail.iced.caffeine',
        icon: 'bi-snow'
    },
    'americano': {
        image: 'Final Web/gallery/americano.jpg',
        price: '$3.50',
        titleKey: 'detail.americano.title',
        descriptionKey: 'detail.americano.description',
        ingredientsKey: 'detail.americano.ingredients',
        nutritionKey: 'detail.americano.nutrition',
        caffeineKey: 'detail.americano.caffeine',
        icon: 'bi-cup'
    },
    'frappuccino': {
        image: 'Final Web/gallery/frappucino.jpg',
        price: '$5.50',
        titleKey: 'detail.frappuccino.title',
        descriptionKey: 'detail.frappuccino.description',
        ingredientsKey: 'detail.frappuccino.ingredients',
        nutritionKey: 'detail.frappuccino.nutrition',
        caffeineKey: 'detail.frappuccino.caffeine',
        icon: 'bi-star-fill'
    },
    'affogato': {
        image: 'Final Web/gallery/affogato.jpg',
        price: '$5.00',
        titleKey: 'detail.affogato.title',
        descriptionKey: 'detail.affogato.description',
        ingredientsKey: 'detail.affogato.ingredients',
        nutritionKey: 'detail.affogato.nutrition',
        caffeineKey: 'detail.affogato.caffeine',
        icon: 'bi-heart-fill'
    }
};

// Function to show coffee details in modal
function showCoffeeDetail(coffeeId) {
    const coffee = coffeeDetails[coffeeId];
    if (!coffee) return;

    // Get translated title and description
    const translatedTitle = translations[currentLanguage][coffee.titleKey];
    const translatedDescription = translations[currentLanguage][coffee.descriptionKey];

    // Update modal content
    document.getElementById('detailTitle').innerHTML = `<i class="bi ${coffee.icon}"></i> ${translatedTitle}`;
    document.getElementById('detailDescription').textContent = translatedDescription;
    document.getElementById('detailImage').src = coffee.image;
    document.getElementById('detailPrice').textContent = coffee.price;

    // Update ingredients, nutrition, and caffeine using translation keys
    document.getElementById('detailNutrition').textContent = translations[currentLanguage][coffee.nutritionKey];
    document.getElementById('detailCaffeine').textContent = translations[currentLanguage][coffee.caffeineKey];

    // Update ingredients list - split the translated ingredients string
    const ingredientsList = document.getElementById('detailIngredients');
    ingredientsList.innerHTML = '';
    const ingredientsText = translations[currentLanguage][coffee.ingredientsKey];
    const ingredientsArray = ingredientsText.split(', ');
    ingredientsArray.forEach(ingredient => {
        const li = document.createElement('li');
        li.textContent = ingredient.trim();
        ingredientsList.appendChild(li);
    });

    // Update modal title using translated title
    document.getElementById('coffeeDetailModalLabel').textContent = `${translatedTitle} ${translations[currentLanguage]['modal.coffeeDetails']}`;

    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('coffeeDetailModal'));
    modal.show();
}

// Global variable to store current coffee order
let currentCoffeeOrder = null;

// Language system
let currentLanguage = 'en'; // Default to English

// Note: Translation data is now stored in translations.js file

// Function to toggle language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'km' : 'en';
    translatePage();
    updateLanguageButton();
}

// Function to translate the page
function translatePage() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });

    // Handle placeholders
    const placeholderElements = document.querySelectorAll('[data-placeholder]');
    placeholderElements.forEach(element => {
        const key = element.getAttribute('data-placeholder');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.placeholder = translations[currentLanguage][key];
        }
    });

    // Handle option elements
    const optionElements = document.querySelectorAll('option[data-translate]');
    optionElements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
}

// Function to update language button text
function updateLanguageButton() {
    const languageBtn = document.getElementById('languageBtn');
    if (languageBtn) {
        const span = languageBtn.querySelector('span');
        if (span) {
            span.textContent = translations[currentLanguage]['nav.language'];
        }
    }
}

// Function to open order modal
function openOrderModal() {
    // Get current coffee details from the detail modal
    const title = document.getElementById('detailTitle').textContent.replace(/^\w+\s/, ''); // Remove icon
    const description = document.getElementById('detailDescription').textContent;
    const image = document.getElementById('detailImage').src;
    const price = document.getElementById('detailPrice').textContent;

    // Store current order info
    currentCoffeeOrder = {
        title: title,
        description: description,
        image: image,
        price: price
    };

    // Update order modal with coffee details
    document.getElementById('orderTitle').textContent = title;
    document.getElementById('orderDescription').textContent = description;
    document.getElementById('orderImage').src = image;
    document.getElementById('orderPrice').textContent = price;

    // Close coffee detail modal
    const coffeeDetailModal = bootstrap.Modal.getInstance(document.getElementById('coffeeDetailModal'));
    coffeeDetailModal.hide();

    // Show order modal
    const orderModal = new bootstrap.Modal(document.getElementById('orderModal'));
    orderModal.show();
}

// Order form submission handler
document.addEventListener('DOMContentLoaded', function () {
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const quantity = parseInt(document.getElementById('quantity').value);
            const customerName = document.getElementById('customerName').value;
            const customerPhone = document.getElementById('customerPhone').value;
            const orderNotes = document.getElementById('orderNotes').value;
            const pickupDate = document.getElementById('pickupDate').value;
            const pickupTime = document.getElementById('pickupTime').value;

            // Calculate total
            const pricePerItem = parseFloat(currentCoffeeOrder.price.replace('$', ''));
            const total = pricePerItem * quantity;

            // Generate order number
            const orderNumber = 'CH' + Date.now().toString().slice(-6);

            // Update success modal
            document.getElementById('orderNumber').textContent = orderNumber;
            const pickupDateText = pickupDate === 'today' ? translations[currentLanguage]['order.pickupToday'] : translations[currentLanguage]['order.pickupTomorrow'];
            document.getElementById('successOrderDetails').innerHTML =
                `${quantity}x ${currentCoffeeOrder.title}<br>
                ${translations[currentLanguage]['order.pickup']} ${pickupDateText} at ${pickupTime}<br>
                ${translations[currentLanguage]['order.customerLabel']} ${customerName} (${customerPhone})`;
            document.getElementById('successOrderTotal').textContent = `$${total.toFixed(2)}`;

            // Close order modal
            const orderModal = bootstrap.Modal.getInstance(document.getElementById('orderModal'));
            orderModal.hide();

            // Show success modal
            const successModal = new bootstrap.Modal(document.getElementById('orderSuccessModal'));
            successModal.show();

            // Reset form
            orderForm.reset();

            // Log order (in real app, this would be sent to server)
            console.log('Order placed:', {
                orderNumber: orderNumber,
                coffee: currentCoffeeOrder.title,
                quantity: quantity,
                total: total,
                customer: {
                    name: customerName,
                    phone: customerPhone
                },
                pickup: {
                    date: pickupDate,
                    time: pickupTime
                },
                notes: orderNotes
            });
        });
    }
});

console.log('Coffee House website loaded successfully!');

