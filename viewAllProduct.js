document.querySelectorAll('.btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Find the container for the products in this specific section
        const section = this.closest('section');
        const hiddenProducts = section.querySelectorAll('.product-card.hidden');
        
        // Define how many to show (e.g., 4 products = 1 row)
        const productsToShow = 4;
        
        for (let i = 0; i < productsToShow; i++) {
            if (hiddenProducts[i]) {
                hiddenProducts[i].classList.remove('hidden');
                hiddenProducts[i].classList.add('show');
            }
        }

        // If no more products are hidden, hide the "View All" button
        if (section.querySelectorAll('.product-card.hidden').length === 0) {
            this.parentElement.style.display = 'none';
        }
    });
});

document.querySelectorAll('.load-more').forEach(button => {
  button.addEventListener('click', function(e){
    e.preventDefault();

    const section = this.closest('section');
    const hiddenReviews = section.querySelectorAll('.review-card.hidden');

    const reviewsToShow = 2;

    for(let i = 0; i< reviewsToShow; i++) {
      if(hiddenReviews[i]){
        hiddenReviews[i].classList.remove('hidden');
        hiddenReviews[i].classList.add('show');
      }
    }

    if(section.querySelectorAll('.review-card.hidden').length === 0){
      this.parentElement.style.display = 'none';
    }
  });
});

// Product detail counter
const decrementBtn = document.getElementById('decrement');
const incrementBtn = document.getElementById('increment');
const quantityValue = document.getElementById('quantity-value');

// Start with the initial value
let count = 1;

// Function for the Plus button
incrementBtn.addEventListener('click', () => {
    count++; // Add 1
    quantityValue.innerText = count; // Update the display
});

// Function for the Minus button
decrementBtn.addEventListener('click', () => {
    if (count > 1) { // Prevents the number from going below 1
        count--; // Subtract 1
        quantityValue.innerText = count; // Update the display
    }
});

