const hambtn = document.getElementById('hambtn');
const nav = document.getElementById('mainNav');

hambtn.addEventListener('click', () => {
  const open = nav.classList.toggle('show');
  hambtn.classList.toggle('active');
  hambtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// close menu when clicking outside (mobile)
document.addEventListener('click', (e) => {
  if (window.innerWidth <= 480) {
    if (!e.target.closest('.header-inner')) { // click outside header
      nav.classList.remove('show');
      hambtn.classList.remove('active');
      hambtn.setAttribute('aria-expanded', 'false');
    }
  }
});
