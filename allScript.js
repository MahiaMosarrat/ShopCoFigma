document.addEventListener('DOMContentLoaded', () => {

    // --- 1. MOBILE FILTER LOGIC ---
    const filter = document.querySelector(".filters");
    const overlay = document.getElementById("overlay");
    const openBtn = document.getElementById("mobile-filter-trigger");
    const closeBtn = document.getElementById("close-filter");

    if (openBtn && filter) {
        openBtn.addEventListener("click", () => {
            filter.classList.add("active");
            overlay.classList.add("active");
        });
    }

    const hideFilter = () => {
        if (filter) filter.classList.remove("active");
        if (overlay) overlay.classList.remove("active");
    };

    if (closeBtn) closeBtn.addEventListener("click", hideFilter);
    if (overlay) overlay.addEventListener("click", hideFilter);


    // --- 2. COLOR SELECTION ---
    const colorCircles = document.querySelectorAll('.color-circle');
    colorCircles.forEach(circle => {
        circle.addEventListener('click', (e) => {
            colorCircles.forEach(c => c.classList.remove('active'));
            // currentTarget ensures we select the circle even if clicking the icon
            e.currentTarget.classList.add('active');
        });
    });

    // --- 3. Image Thumb ---
    const imgThumbnail = document.querySelectorAll('.thumb');
    imgThumbnail.forEach(thumb => {
        thumb.addEventListener('click', (e) => {
            imgThumbnail.forEach(c => c.classList.remove('active'));
            // currentTarget ensures we select the circle even if clicking the icon
            e.currentTarget.classList.add('active');
        });
    });

    const reviewTab = document.querySelectorAll('.tabs button');
    reviewTab.forEach(tab => {
        tab.addEventListener('click', (e) => {
            reviewTab.forEach(c => c.classList.remove('active'));
            // currentTarget ensures we select the circle even if clicking the icon
            e.currentTarget.classList.add('active');
        });
    });

    // --- 3. SIZE SELECTION ---
    const sizeChips = document.querySelectorAll('.size-chips span');
    sizeChips.forEach(chip => {
        chip.addEventListener('click', () => {
            sizeChips.forEach(s => s.classList.remove('active'));
            chip.classList.add('active');
        });
    });


    // --- 4. PRODUCT COUNTER ---
    const decBtn = document.getElementById('decrement');
    const incBtn = document.getElementById('increment');
    const qtyVal = document.getElementById('quantity-value');

    if (incBtn && decBtn && qtyVal) {
        let count = parseInt(qtyVal.innerText) || 1;
        incBtn.onclick = () => {
            count++;
            qtyVal.innerText = count;
        };
        decBtn.onclick = () => {
            if (count > 1) {
                count--;
                qtyVal.innerText = count;
            }
        };
    }

    // --- 5. MOBILE NAV MENU ---
    const menuIcon = document.querySelector('.mobile-menu-icon');
    const mobileNav = document.getElementById('mobileNav');
    const menuBackdrop = document.getElementById('menuBackdrop');

    if (menuIcon && mobileNav) {
        menuIcon.addEventListener('click', () => {
            mobileNav.classList.add('active');
            if (menuBackdrop) menuBackdrop.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Run your style initialization
    initDressStyle();
});

// Keep this outside but call it inside DOMContentLoaded
function initDressStyle() {
    const styleItems = document.querySelectorAll('.style-item');
    styleItems.forEach(item => {
        const trigger = item.querySelector('.style-trigger');
        if (trigger) {
            trigger.onclick = function () {
                styleItems.forEach(other => {
                    if (other !== item) other.classList.remove('open');
                });
                item.classList.toggle('open');
            };
        }
    });

    
}



