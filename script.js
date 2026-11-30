const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// On smaller screens, the activity arrows scroll the gallery horizontally.
const gallery = document.querySelector('.activity-grid');
document.querySelector('.prev').addEventListener('click', () => {
  gallery.scrollBy({ left: -260, behavior: 'smooth' });
});
document.querySelector('.next').addEventListener('click', () => {
  gallery.scrollBy({ left: 260, behavior: 'smooth' });
});

document.querySelector('.contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const note = document.querySelector('.form-note');
  note.textContent = 'Thank you. Your message has been recorded in this demo.';
  event.target.reset();
});
