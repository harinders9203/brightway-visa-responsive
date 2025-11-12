// Get modal elements
const modal = document.getElementById('contactModal');
const btn = document.getElementById('contactBtn');
const span = document.getElementsByClassName('close')[0];
const form = document.getElementById('contactForm');

// Open modal when button is clicked
btn.onclick = function() {
  modal.style.display = 'block';
}

// Close modal when X is clicked
span.onclick = function() {
  modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = 'none';
  }
}

// Handle form submission
form.onsubmit = function(e) {
  e.preventDefault();
  
  // Get form values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;
  
  // Here you can add AJAX call to send data to server
  alert('Thank you! Your message has been sent.');
  
  // Reset form and close modal
  form.reset();
  modal.style.display = 'none';
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape' && modal.style.display === 'block') {
    modal.style.display = 'none';
  }
});

