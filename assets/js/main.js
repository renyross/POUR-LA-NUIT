document.addEventListener('DOMContentLoaded', () => {
    // Age Verification Logic
    const modal = document.getElementById('age-modal');
    const btnEnter = document.getElementById('btn-enter');
    const btnLeave = document.getElementById('btn-leave');

    // Check if user has already verified
    const isVerified = localStorage.getItem('age-verified');

    if (isVerified === 'true') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scroll
    } else {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Prevent scroll
    }

    btnEnter.addEventListener('click', () => {
        localStorage.setItem('age-verified', 'true');
        modal.style.opacity = '0';
        modal.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 500);
    });

    btnLeave.addEventListener('click', () => {
        window.location.href = "https://www.google.com";
    });

    // Scroll Effect for Header
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Carousel Logic
    const carousel = document.getElementById('category-carousel');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');

    if (carousel && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            // Scroll exactly one item width (280px + gap)
            // Gap is 2rem = 32px approx, item is 280px
            // Let's scroll by 320 for good measure or dynamic check
            carousel.scrollBy({ left: -320, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: 320, behavior: 'smooth' });
        });
    }
});



