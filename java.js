const carousel = document.getElementById('carousel');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const cards = document.querySelectorAll('.card');

let index = 0;

function updateCarousel() {
  const cardWidth = cards[0].offsetWidth + 20; // 20 = gap
  carousel.style.transform = `translateX(-${index * cardWidth}px)`;
}

next.addEventListener('click', () => {
  index = (index + 1) % cards.length;
  updateCarousel();
});

prev.addEventListener('click', () => {
  index = (index - 1 + cards.length) % cards.length;
  updateCarousel();
});


let startX = 0;
carousel.addEventListener('touchstart', e => startX = e.touches[0].clientX);
carousel.addEventListener('touchend', e => {
  const endX = e.changedTouches[0].clientX;
  if (endX < startX - 40) next.click();
  if (endX > startX + 40) prev.click();
});
