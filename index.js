const track = document.getElementById('sliderTrack');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const products = document.querySelectorAll('.product');

let currentIndex = 0;

function getVisibleCards() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 992) return 2;
    return 3;
}

function updateSlider() {
    const visibleCards = getVisibleCards();
    const maxIndex = products.length - visibleCards;
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const cardWidth = products[0].offsetWidth + 30;
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

nextBtn.addEventListener('click', () => {
    const visibleCards = getVisibleCards();
    if (currentIndex < products.length - visibleCards) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }
    updateSlider();
});

prevBtn.addEventListener('click', () => {
    const visibleCards = getVisibleCards();
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = products.length - visibleCards;
    }
    updateSlider();
});

window.addEventListener('resize', updateSlider);
