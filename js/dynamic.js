
/* ========================================
   1. Grab elements
   ======================================== */
const sections = {
    1: document.getElementById('content-1'),
    2: document.getElementById('content-2'),
    3: document.getElementById('content-3')
};

const buttons = document.querySelectorAll('.sidebar-menu .menu-item');

/* ========================================
   2. Show section + highlight button + update URL
   ======================================== */
function showSection(num) {
    // Hide all
    Object.values(sections).forEach(s => s.style.display = 'none');
    buttons.forEach(b => b.classList.remove('active'));

    // Show selected
    sections[num].style.display = 'block';
    buttons[num - 1].classList.add('active');

    // Update URL without reload
    const newUrl = new URL(window.location);
    newUrl.searchParams.set('section', `content-${num}`);
    history.replaceState(null, '', newUrl);
}

/* ========================================
   3. Sidebar click handlers
   ======================================== */
buttons[0].onclick = () => showSection(1);
buttons[1].onclick = () => showSection(2);
buttons[2].onclick = () => showSection(3);

/* ========================================
   4. On page load: read ?section= from URL
   ======================================== */
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(location.search);
    const sec = params.get('section');

    if (sec === 'content-2')      showSection(2);
    else if (sec === 'content-3') showSection(3);
    else                          showSection(1); // default
});
