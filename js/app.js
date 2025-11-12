document.addEventListener('DOMContentLoaded', function() {
    // Select all links within your sidebar that are meant to control content visibility
    const sidebarLinks = document.querySelectorAll('.sidebar-menu a.nav-link');

    // Select all content sections that will be shown or hidden
    const contentSections = document.querySelectorAll('.content-section');

    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); // Stop the browser from following the link's href

            // Get the target section's ID from the link's 'data-target' attribute
            const targetId = this.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);

            // Hide all content sections
            contentSections.forEach(section => {
                section.style.display = 'none';
            });

            // Show the targeted content section
            if (targetSection) {
                targetSection.style.display = 'block';
            }

            // Optional: Add an 'active' class to the clicked link for styling
            sidebarLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Optional: Initially, show the first section by default
    if (contentSections.length > 0) {
        contentSections[0].style.display = 'block';
    }
    if (sidebarLinks.length > 0) {
        sidebarLinks[0].classList.add('active');
    }
});
