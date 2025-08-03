document.addEventListener('DOMContentLoaded', function() {
    const portfolioImages = [
        { src: 'img/photo_2025-08-03_10-37-02.jpg', caption: 'Суворот' },
        { src: 'img/photo_2025-08-03_10-37-10.jpg', caption: 'Тестовое' },
        { src: 'img/photo_2025-08-03_10-37-14.jpg', caption: 'FromBoxer' },
        { src: 'img/photo_2025-08-03_10-37-17.jpg', caption: 'Лягуна I' },
        { src: 'img/photo_2025-08-03_10-37-20.jpg', caption: 'SPECEX' },
        { src: 'img/photo_2025-08-03_10-37-02.jpg', caption: 'Design_C' },
    ];

    const carouselTrack = document.querySelector('.carousel-track');
    const prevButton = document.querySelector('.carousel-button.prev');
    const nextButton = document.querySelector('.carousel-button.next');
    const modal = document.querySelector('.modal');
    const modalImg = document.getElementById('modal-image');
    const modalCaption = document.querySelector('.modal-caption');
    const closeModal = document.querySelector('.close-modal');

    let currentIndex = 0;
    const slideWidth = 315; // 300px ширина + 15px отступ

    // Создаем слайды
    portfolioImages.forEach((image, index) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.dataset.index = index;

        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.caption;

        slide.appendChild(img);
        carouselTrack.appendChild(slide);
    });

    function updateCarousel() {
        carouselTrack.style.transform = "translateX(" + (-currentIndex * slideWidth) + "px)";
    }

    prevButton.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    nextButton.addEventListener('click', () => {
        if (currentIndex < portfolioImages.length - 1) {
            currentIndex++;
            updateCarousel();
        }
    });

    carouselTrack.addEventListener('click', function(e) {
        const slide = e.target.closest('.carousel-slide');
        if (!slide) return;
        const index = parseInt(slide.dataset.index);
        modalImg.src = portfolioImages[index].src;
        modalCaption.textContent = portfolioImages[index].caption;
        modal.style.display = 'flex';
    });

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    updateCarousel();
});

