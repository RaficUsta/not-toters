// main.js (include this in your main page <script src="main.js"></script>)

// create a reusable initializer that accepts the root element of the carousel
window.initCarousel = function initCarousel(root /* HTMLElement */) {
  if (!root) return;
  const track = root.querySelector('.carousel-track');
  const containers = root.querySelectorAll('.slide-container');
  const nextBtn = root.querySelector('.right');
  const prevBtn = root.querySelector('.left');
  if (!track || containers.length === 0) return;

  let index = 0;
  // Save interval id on root so we can clear later if needed
  if (root._carouselInterval) clearInterval(root._carouselInterval);

  function showSlide(i) {
    index = (i + containers.length) % containers.length;
    track.style.transform = `translateX(${-index * 100}%)`;
  }

  nextBtn.addEventListener('click', () => {
    showSlide(index + 1);
  });
  prevBtn.addEventListener('click', () => {
    showSlide(index - 1);
  });

  // Pause on hover
  root.addEventListener('mouseenter', () => {
    if (root._carouselInterval) clearInterval(root._carouselInterval);
  });
  root.addEventListener('mouseleave', () => {
    root._carouselInterval = setInterval(() => showSlide(index + 1), 4000);
  });

  // start auto sliding
  root._carouselInterval = setInterval(() => showSlide(index + 1), 4000);

  // initial layout
  showSlide(0);
};
