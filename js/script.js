document.addEventListener('DOMContentLoaded', function () {
    
   
    const imageSources = [
        'images/image1.jpg',
        'images/image2.jpg',
        'images/image3.jpg',
        'images/image4.jpg',
        'images/image5.jpg',
        'images/image6.jpg', 
        'images/image7.jpg',
        'images/image8.jpg',
        'images/image9.jpg',
        'images/image10.jpg',
        'images/image11.jpg',
        'images/image12.jpg',
        'images/image13.jpg',
        'images/image14.jpg',
        'images/image15.jpg',
        'images/image16.jpg',
        'images/image17.jpg',
        'images/image18.jpg',
        'images/image19.jpg',
        'images/image20.jpg',
        "images/image21.jpg",
        "images/image22.jpg",
    ];


    const mainSlides = document.querySelectorAll('.main-swiper .swiper-slide');
    const thumbSlides = document.querySelectorAll('.thumbnail-swiper .swiper-slide');

    imageSources.forEach((src, index) => {
        if (mainSlides[index]) {
            mainSlides[index].style.backgroundImage = `url(${src})`;
        }
        if (thumbSlides[index]) {
            thumbSlides[index].style.backgroundImage = `url(${src})`;
        }
    });

    const thumbsSwiper = new Swiper(".thumbnail-swiper", {
        spaceBetween: 10,
        slidesPerView: 'auto', 
        freeMode: true,
        watchSlidesProgress: true,
    });


    const mainSwiper = new Swiper(".main-swiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",
        coverflowEffect: { rotate: 50, stretch: 0, depth: 100, modifier: 1, slideShadows: true },
        loop: true,
        autoplay: { delay: 4000, disableOnInteraction: false },
        
   
        thumbs: {
            swiper: thumbsSwiper,
        },
    });

    const video = document.getElementById('bg-video');
    const soundButton = document.getElementById('sound-toggle');
    if (video && soundButton) {
        soundButton.addEventListener('click', function() {
            video.muted = !video.muted;
            soundButton.innerHTML = video.muted ? '🔇 Sound Off' : '🔊 Sound On';
        });
    }

    const heartsContainer = document.getElementById('hearts-container');
    if (heartsContainer) {
        setInterval(createHeart, 300);
    }
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 5 + 5 + 's';
        const heartSize = Math.random() * 20 + 10;
        heart.style.width = heartSize + 'px'; heart.style.height = heartSize + 'px';
        heartsContainer.appendChild(heart);
        setTimeout(() => { heart.remove(); }, 10000);
    }
});