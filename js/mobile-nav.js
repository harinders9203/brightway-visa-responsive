// Hamburger menu toggle
const hamburger = document.getElementById('hamburgerBtn');
const navigation = document.getElementById('mobileNav');

if (hamburger && navigation) {
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        hamburger.classList.toggle('active');
        navigation.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (navigation.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
}

// Handle dropdown clicks on mobile
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
    const dropbtn = dropdown.querySelector('.dropbtn');
    const dropdownContent = dropdown.querySelector('.dropdown-content');
    
    if (dropbtn && dropdownContent) {
        dropbtn.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                e.stopPropagation();
                
                // Close other dropdowns
                document.querySelectorAll('.dropdown').forEach(d => {
                    if (d !== dropdown) {
                        d.classList.remove('open');
                        d.querySelector('.dropdown-content')?.classList.remove('show');
                    }
                });
                
                // Toggle current dropdown
                dropdown.classList.toggle('open');
                dropdownContent.classList.toggle('show');
            }
        });
    }
});

// Close menu when clicking on a link (not dropdown)
navigation.querySelectorAll('a').forEach(link => {
    if (!link.classList.contains('dropbtn')) {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navigation.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navigation.classList.remove('active');
        document.body.style.overflow = '';
        
        document.querySelectorAll('.dropdown').forEach(d => {
            d.classList.remove('open');
            d.querySelector('.dropdown-content')?.classList.remove('show');
        });
    }
});