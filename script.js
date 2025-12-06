// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartModal = document.getElementById('cart-modal');
const loginModal = document.getElementById('login-modal');
const registerModal = document.getElementById('register-modal');
const cartLink = document.getElementById('cart-link');
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const closeButtons = document.querySelectorAll('.close');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');

// Sample product data with placeholder images from Unsplash
const products = [
    {
        id: 1,
        name: 'Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
        price: 99.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
        category: 'Electronics'
    },
    {
        id: 2,
        name: 'Smartphone',
        description: 'Latest smartphone with advanced camera and long battery life.',
        price: 699.99,
        image: 'https://images.unsplash.com/photo-1511707171639-5f57f7a8e2a3?w=500&auto=format&fit=crop&q=60',
        category: 'Electronics'
    },
    {
        id: 3,
        name: 'Laptop Backpack',
        description: 'Durable backpack with laptop compartment and USB charging port.',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60',
        category: 'Accessories'
    },
    {
        id: 4,
        name: 'Smart Watch',
        description: 'Feature-rich smartwatch with fitness tracking and notifications.',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
        category: 'Wearables'
    },
    {
        id: 5,
        name: 'Bluetooth Speaker',
        description: 'Portable Bluetooth speaker with 20W sound and waterproof design.',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500&auto=format&fit=crop&q=60',
        category: 'Audio'
    },
    {
        id: 6,
        name: 'Gaming Mouse',
        description: 'High-precision gaming mouse with customizable RGB lighting.',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&auto=format&fit=crop&q=60',
        category: 'Gaming'
    }
];

// Cart state
let cart = [];

// Initialize the app
function init() {
    displayProducts();
    loadCart();
    setupEventListeners();
}

// Display products in the grid
function displayProducts() {
    productGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        // Add loading state to images
        productCard.innerHTML = `
            <div class="image-container" style="height: 200px; position: relative; background: #f5f5f5;">
                <img 
                    src="${product.image}" 
                    alt="${product.name}" 
                    class="product-image" 
                    loading="lazy"
                    style="width: 100%; height: 100%; object-fit: cover;"
                    onload="this.style.opacity = 1"
                >
                <div class="category-tag" style="position: absolute; top: 10px; right: 10px; background: #4a90e2; color: white; padding: 3px 8px; border-radius: 12px; font-size: 0.7rem; font-weight: 500;">
                    ${product.category}
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Cart link
    cartLink.addEventListener('click', (e) => {
        e.preventDefault();
        showModal(cartModal);
        updateCartDisplay();
    });

    // Login button
    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showModal(loginModal);
    });

    // Register button
    registerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showModal(registerModal);
    });

    // Close buttons
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            hideModal(button.closest('.modal'));
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            hideModal(e.target);
        }
    });

    // Add to cart buttons (delegated event)
    productGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        }
    });

    // Cart item quantity and remove buttons (delegated events)
    cartItems.addEventListener('click', (e) => {
        const cartItem = e.target.closest('.cart-item');
        if (!cartItem) return;
        
        const productId = parseInt(cartItem.getAttribute('data-id'));
        
        if (e.target.classList.contains('quantity-increase')) {
            updateCartItemQuantity(productId, 1);
        } else if (e.target.classList.contains('quantity-decrease')) {
            updateCartItemQuantity(productId, -1);
        } else if (e.target.classList.contains('remove-item')) {
            removeFromCart(productId);
        }
    });

    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!', 'error');
            return;
        }
        // In a real app, this would redirect to a checkout page
        showNotification('Proceeding to checkout!', 'success');
        // Simulate checkout
        setTimeout(() => {
            cart = [];
            saveCart();
            updateCartDisplay();
            hideModal(cartModal);
            showNotification('Order placed successfully!', 'success');
        }, 1000);
    });

    // Login form submission
    document.getElementById('login-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        // In a real app, this would send a request to the server
        showNotification('Login successful!', 'success');
        hideModal(loginModal);
        // Update UI to show logged-in state
        loginBtn.textContent = 'My Account';
    });

    // Register form submission
    document.getElementById('register-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        // In a real app, this would send a request to the server
        showNotification('Registration successful!', 'success');
        hideModal(registerModal);
        // Update UI to show logged-in state
        loginBtn.textContent = 'My Account';
        registerBtn.style.display = 'none';
    });
}

// Cart functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }
    
    saveCart();
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`, 'success');
}

function updateCartItemQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartDisplay();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
}

function updateCartDisplay() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        cartCount.textContent = '0';
        cartTotal.textContent = '0.00';
        checkoutBtn.disabled = true;
        return;
    }
    
    checkoutBtn.disabled = false;
    
    // Update cart items
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.setAttribute('data-id', item.id);
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn quantity-decrease">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn quantity-increase">+</button>
            </div>
            <span class="remove-item">&times;</span>
        `;
        cartItems.appendChild(cartItem);
    });
    
    // Update total and count
    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Helper functions
function showModal(modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function hideModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type} show`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Local storage functions
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
}

// Initialize the app when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);
