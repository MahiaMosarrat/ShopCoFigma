const menuIcon = document.querySelector('.mobile-menu-icon');
const mobileNav = document.getElementById('mobileNav');
const menuBackdrop = document.getElementById('menuBackdrop');
const closeMenu = document.getElementById('closeMenu');

// Function to open menu
menuIcon.addEventListener('click', () => {
    mobileNav.classList.add('active');
    menuBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling while menu is open
});

// Function to close menu
const hideMenu = () => {
    mobileNav.classList.remove('active');
    menuBackdrop.classList.remove('active');
    document.body.style.overflow = 'auto'; // Re-enable scrolling
};

closeMenu.addEventListener('click', hideMenu);
menuBackdrop.addEventListener('click', hideMenu);

const megaToggle = document.querySelector('.mobile-nav-overlay .mobile-mega-toggle');
const mobileMegaMenu = document.querySelector('.mobile-nav-overlay .mega-menu');

if (megaToggle) {
    megaToggle.addEventListener('click', (e) => {
        // This prevents the browser from following the link
        e.preventDefault(); 
        
        // Toggle the 'open' class
        mobileMegaMenu.classList.toggle('open');
        
        // Rotate the arrow icon
        const icon = megaToggle.querySelector('i');
        if (icon) {
            if (mobileMegaMenu.classList.contains('open')) {
                icon.style.transform = 'rotate(180deg)';
            } else {
                icon.style.transform = 'rotate(0deg)';
            }
            icon.style.transition = 'transform 0.3s ease';
        }
    });
}