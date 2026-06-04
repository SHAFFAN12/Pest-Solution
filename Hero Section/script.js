// Mobile hamburger toggle
const hamburger = document.getElementById('hamburger-btn');
const navLinks  = document.getElementById('nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.style.display === 'flex';
    navLinks.style.display = isOpen ? 'none' : 'flex';

    if (!isOpen) {
      // Style for mobile dropdown
      navLinks.style.flexDirection = 'column';
      navLinks.style.position      = 'absolute';
      navLinks.style.top           = '70px';
      navLinks.style.left          = '0';
      navLinks.style.right         = '0';
      navLinks.style.background    = 'rgba(10,10,14,0.97)';
      navLinks.style.padding       = '16px 24px 20px';
      navLinks.style.borderRadius  = '0 0 16px 16px';
      navLinks.style.borderTop     = '1px solid rgba(255,255,255,0.07)';
      navLinks.style.maxWidth      = '100%';
    } else {
      navLinks.removeAttribute('style');
    }
  });
}

// Navbar scroll: add semi-transparent bg when scrolled
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 30) {
    navbar.style.background = 'rgba(5,5,8,0.88)';
    navbar.style.backdropFilter = 'blur(16px)';
    navbar.style.boxShadow = '0 2px 24px rgba(0,0,0,0.4)';
    navbar.style.transition = 'all 0.4s ease';
  } else {
    navbar.style.background = 'transparent';
    navbar.style.backdropFilter = 'none';
    navbar.style.boxShadow = 'none';
  }
});
