const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  themeToggle.textContent = document.body.classList.contains('dark-theme') ? 'Light Theme' : 'Switch Theme';
});

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get('name');
  alert(`Thanks, ${name}! Your message has been sent.`);
  contactForm.reset();
});
