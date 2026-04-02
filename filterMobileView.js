
const filter = document.querySelector(".filters");
const overlay = document.getElementById("overlay");
const openBtn = document.getElementById("mobile-filter-trigger");
const closeBtn = document.getElementById("close-filter");

// Open filter
openBtn.addEventListener("click", () => {
    filter.classList.add("active");
    overlay.classList.add("active");
});

// Close filter (click X)
closeBtn.addEventListener("click", () => {
    filter.classList.remove("active");
    overlay.classList.remove("active");
});

// Close when clicking outside
overlay.addEventListener("click", () => {
    filter.classList.remove("active");
    overlay.classList.remove("active");
});


document.addEventListener('DOMContentLoaded', () => {

    // 1. Handle Color Selection
    const colorCircles = document.querySelectorAll('.color-circle');
    colorCircles.forEach(circle => {
        circle.addEventListener('click', () => {
            // Remove active class from all others
            colorCircles.forEach(c => c.classList.remove('active'));
            // Add to the clicked one
            circle.classList.add('active');

            // Ensure the <i> tag exists inside
            if (!circle.querySelector('i')) {
                circle.innerHTML = '<i class="fa-solid fa-check"></i>';
            }
        });
    });

    // 2. Handle Size Selection
    const sizeChips = document.querySelectorAll('.size-chips span');
    sizeChips.forEach(chip => {
        chip.addEventListener('click', () => {
            sizeChips.forEach(s => s.classList.remove('active'));
            chip.classList.add('active');
        });
    });

    // Use a named function to avoid conflicts
function initDressStyle() {
    const styleItems = document.querySelectorAll('.style-item');
    console.log("Found style items:", styleItems.length); // Should say 4

    styleItems.forEach(item => {
        const trigger = item.querySelector('.style-trigger');
        
        if (trigger) {
            trigger.onclick = function(e) {
                console.log("Clicked:", item.getAttribute('data-type'));
                
                // 1. Close others
                styleItems.forEach(otherItem => {
                    if (otherItem !== item) otherItem.classList.remove('open');
                });

                // 2. Toggle current
                item.classList.toggle('open');
            };
        }
    });
}

// Run immediately if DOM is already ready, otherwise wait
if (document.readyState === "complete" || document.readyState === "interactive") {
    initDressStyle();
} else {
    document.addEventListener("DOMContentLoaded", initDressStyle);
}
});

document.querySelectorAll('.sort-dropdown li').forEach(item => {
    item.addEventListener('click', function() {
        const selectedText = this.textContent;
        // Update the text in the trigger
        document.querySelector('.current-sort').innerHTML = 
            `${selectedText} <i class="fa-solid fa-angle-down"></i>`;
        
        // You can also trigger your filtering/sorting logic here
        console.log("Sorting by:", selectedText);
    });
});