function initNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const rootNav = document.querySelector('.navbar'); // in case you want per-navbar control

  if (!hamburger || !navLinks) return; // safety

  function toggleMenu() {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

    if (isOpen) {
      // menu open: allow page to behave normally (if you previously forced hidden)
      document.body.style.overflowX = '';  
      document.body.style.overflowY = '';        // restore default
      if (rootNav){
        rootNav.style.overflowX = '';
        rootNav.style.overflowY = '';
      }   // remove per-navbar restriction
    } else {
      // menu closed: prevent any horizontal scroll caused by off-screen elements
      document.body.style.overflowX = 'hidden';
      
      if (rootNav){
         rootNav.style.overflowX = 'hidden';
         rootNav.style.overflowY = 'hidden';
    }

    }
  }

  // ensure closed state on load
  document.body.style.overflowX = 'hidden';
  if (rootNav) {
    rootNav.style.overflowX = 'hidden';
    rootNav.style.overflowY = 'hidden';
  }

  hamburger.addEventListener('click', toggleMenu);

  // close menu on navigation links (optional)
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      // re-apply closed overflow behavior
      document.body.style.overflowX = 'hidden';
      if (rootNav) rootNav.style.overflowX = 'hidden';
    })
  );
}

window.initNav = initNav;
