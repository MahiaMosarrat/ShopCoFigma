
// Select all quantity-selector containers
const selectors = document.querySelectorAll('.quantity-selector');

selectors.forEach(selector => {
    // Find the elements INSIDE this specific selector
    const decrementBtn = selector.querySelector('.btn-decrement');
    const incrementBtn = selector.querySelector('.btn-increment');
    const quantityDisplay = selector.querySelector('.quantity-value');

    // Each item needs its own count
    let count = parseInt(quantityDisplay.innerText);

    incrementBtn.addEventListener('click', () => {
        count++;
        quantityDisplay.innerText = count;
        // You can add a function here later to update the Order Summary!
    });

    decrementBtn.addEventListener('click', () => {
        if (count > 1) {
            count--;
            quantityDisplay.innerText = count;
            // You can add a function here later to update the Order Summary!
        }
    });
});

// Select the container that holds all the cart items
const cartItemsContainer = document.querySelector('.cart-items');

cartItemsContainer.addEventListener('click', (e) => {
    // Check if the clicked element is the delete button or the icon inside it
    const deleteBtn = e.target.closest('.delete-btn');
    
    if (deleteBtn) {
        // 1. Find the item card associated with this button
        const itemCard = deleteBtn.closest('.item-card');
        
        // 2. Find the divider (hr) immediately after this card
        const divider = itemCard.nextElementSibling;

        // 3. Optional: Add a simple fade-out effect before removing
        itemCard.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        itemCard.style.opacity = '0';
        itemCard.style.transform = 'translateX(20px)';

        setTimeout(() => {
            // Remove the card
            itemCard.remove();
            
            // Remove the divider if it exists
            if (divider && divider.tagName === 'HR') {
                divider.remove();
            }

            // 4. Update calculations (Placeholder for your update function)
            // updateOrderSummary(); 
            
            // Check if cart is empty
            if (document.querySelectorAll('.item-card').length === 0) {
                cartItemsContainer.innerHTML = '<p style="text-align:center; padding: 20px;">Your cart is empty.</p>';
            }
        }, 300);
    }
});