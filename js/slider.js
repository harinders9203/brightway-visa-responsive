const slides = document.querySelectorAll('.slide');
let current = 0;

function showSlide(idx) {
    slides.forEach((el, i) => {
        el.classList.toggle('active', i === idx);
    });
}

setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
}, 3500);
