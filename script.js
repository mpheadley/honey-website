// script.js

/* ============================================
   SHOPPING CART FUNCTIONALITY
   ============================================ */

// Initialize cart array to store cart items
let cart = [];

// Wait for DOM to fully load before executing
document.addEventListener('DOMContentLoaded', function() {
    
    // Get all "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    
    // Add click event listener to each "Add to Cart" button
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get product information from button's data attributes
            const productName = this.getAttribute('data-name');
            const productPrice = parseFloat(this.getAttribute('data-price'));
            
            // Add item to cart
            addToCart(productName, productPrice);
        });
    });
    
    // Add click event to checkout button
    document.querySelector('.checkout-btn').addEventListener('click', checkout);
});

/* ============================================
   ADD TO CART FUNCTION
   Adds product to cart or increases quantity if already exists
   ============================================ */
function addToCart(name, price) {
    // Check if item already exists in cart
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        // If item exists, increase quantity
        existingItem.quantity += 1;
    } else {
        // If new item, add to cart with quantity of 1
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    // Update the cart display
    updateCartDisplay();
    
    // Visual feedback: briefly highlight the button
    const button = event.target;
    button.textContent = 'Added!';
    button.style.background = 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)';
    
    setTimeout(() => {
        button.textContent = 'Add to Cart';
        button.style.background = 'linear-gradient(135deg, #FFB300 0%, #FF8F00 100%)';
    }, 800);
}

/* ============================================
   UPDATE CART DISPLAY
   Refreshes the cart panel with current items
   ============================================ */
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    // Clear current cart display
    cartItemsContainer.innerHTML = '';
    
    // If cart is empty, show empty message
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotalElement.textContent = '0.00';
        return;
    }
    
    // Calculate total price
    let total = 0;
    
    // Create HTML for each cart item
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItemHTML = `
            <div class="cart-item">
                <div class="cart-item-header">
                    <span class="cart-item-name">${item.name}</span>
                    <button class="remove-btn" onclick="removeFromCart(${index})">×</button>
                </div>
                <div class="cart-item-details">
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="decreaseQuantity(${index})">-</button>
                        <span>Qty: ${item.quantity}</span>
                        <button class="qty-btn" onclick="increaseQuantity(${index})">+</button>
                    </div>
                    <span class="cart-item-price">$${itemTotal.toFixed(2)}</span>
                </div>
            </div>
        `;
        
        cartItemsContainer.innerHTML += cartItemHTML;
    });
    
    // Update total price display
    cartTotalElement.textContent = total.toFixed(2);
}

/* ============================================
   REMOVE FROM CART
   Removes item completely from cart
   ============================================ */
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
}

/* ============================================
   INCREASE QUANTITY
   Adds one more of the same item
   ============================================ */
function increaseQuantity(index) {
    cart[index].quantity += 1;
    updateCartDisplay();
}

/* ============================================
   DECREASE QUANTITY
   Removes one item or removes from cart if quantity is 1
   ============================================ */
function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        // If quantity is 1, remove item from cart
        cart.splice(index, 1);
    }
    updateCartDisplay();
}

/* ============================================
   CHECKOUT FUNCTION
   Simulates checkout process (no real payment)
   ============================================ */
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty! Please add some items before checking out.');
        return;
    }
    
    // Calculate total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Create order summary message
    let orderSummary = 'Order Summary:\n\n';
    cart.forEach(item => {
        orderSummary += `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}\n`;
    });
    orderSummary += `\nTotal: $${total.toFixed(2)}`;
    orderSummary += '\n\nThis is a practice website. No real payment is processed.';
    
    // Show order summary
    alert(orderSummary);
    
    // Clear cart after "checkout"
    cart = [];
    updateCartDisplay();
    
    // Show success message
    setTimeout(() => {
        alert('Thank you for your order! (Practice mode - no actual order placed)');
    }, 300);
}

/* ============================================
   SMOOTH SCROLLING FOR NAVIGATION LINKS
   Enhances user experience with smooth scroll
   ============================================ */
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
