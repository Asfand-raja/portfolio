// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Initialize Swiper
const swiper = new Swiper('.projects-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        }
    }
});

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Loader Animation
window.addEventListener('load', () => {
    const tl = gsap.timeline();

    tl.to('.loader-bar', {
        width: '100%',
        duration: 1.5,
        ease: 'power4.inOut'
    })
    .to('.loader-text', {
        y: -50,
        opacity: 0,
        duration: 0.5
    })
    .to('.loader', {
        y: '-100%',
        duration: 0.8,
        ease: 'power4.inOut'
    })
    .from('.reveal', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out'
    }, '-=0.5')
    .from('.nav-bar', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
    }, '-=0.8')
    .add(() => {
        ScrollTrigger.refresh();
    });

    // Animate background spheres
    gsap.to('.sphere-1', {
        x: 'random(-100, 100)',
        y: 'random(-100, 100)',
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
    gsap.to('.sphere-2', {
        x: 'random(-100, 100)',
        y: 'random(-100, 100)',
        duration: 25,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
});

// Sticky Navigation
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav-bar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Section Reveal Animations
const sections = document.querySelectorAll('.section');
sections.forEach(section => {
    const title = section.querySelector('.section-title');
    const content = section.querySelectorAll('p, .project-card, .skills-category, .timeline-item, .achievement-card, .certificate-card, .section-subtitle, .contact-form, .about-image');

    if (title) {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power4.out'
        });
    }

    if (content.length > 0) {
        gsap.from(content, {
            scrollTrigger: {
                trigger: section,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            y: 30,
            duration: 1,
            stagger: 0.05,
            ease: 'power4.out'
        });
    }
});

// Project Card Hover Paralax (Subtle)
const cards = document.querySelectorAll('.project-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = card.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;

        gsap.to(card.querySelector('img'), {
            x: x * 20,
            y: y * 20,
            rotateX: y * 10,
            rotateY: -x * 10,
            duration: 0.5,
            ease: 'power2.out'
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card.querySelector('img'), {
            x: 0,
            y: 0,
            rotateX: 0,
            rotateY: 0,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
});

// Smooth scroll to anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            lenis.scrollTo(target);
        }
    });
});

// Mobile Nav Toggle (Basic implementation)
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// File Upload Trigger
const uploadTrigger = document.getElementById('upload-trigger');
const fileInput = document.getElementById('image-upload');

if (uploadTrigger && fileInput) {
    uploadTrigger.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        const files = e.target.files;
        if (files.length > 0) {
            uploadTrigger.innerHTML = `<span class="plus-icon" style="color: var(--accent-lavender)">${files.length}</span>`;
            uploadTrigger.style.borderColor = 'var(--accent-lavender)';
        }
    });
}

// Project Gallery Logic
const projectAssets = {
    weather: {
        title: 'Atmospheric Lens - UI Screens',
        images: [
            'UI/WeatherApp/Home Dashboard.png',
            'UI/WeatherApp/14-Day Forecast.png',
            'UI/WeatherApp/Disaster Alerts Hub.png'
        ]
    },
    scentsphere: {
        title: 'ScentSphere - UI Screens',
        images: [
            'UI/ScentSphere/Scent Sphere Homepage.png',
            'UI/ScentSphere/Scent Sphere Catalog.png',
            'UI/ScentSphere/Scent Sphere Product Detail.png',
            'UI/ScentSphere/Scent Sphere Checkout.png'
        ]
    }
};

const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalGallery = document.getElementById('modal-gallery');
const closeModal = document.querySelector('.close-modal');

document.querySelectorAll('.ui-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const projectKey = btn.getAttribute('data-project');
        const project = projectAssets[projectKey];
        
        if (project) {
            modalTitle.innerText = project.title;
            modalGallery.innerHTML = '';
            
            project.images.forEach(imgSrc => {
                const item = document.createElement('div');
                item.className = 'gallery-item';
                item.innerHTML = `<img src="${imgSrc}" alt="Project Screen">`;
                
                // Clicking an image in the gallery opens it in a new tab for full size
                item.addEventListener('click', () => {
                    window.open(imgSrc, '_blank');
                });
                
                modalGallery.appendChild(item);
            });
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Disable background scroll
            lenis.stop(); // Stop smooth scroll for modal
            
            gsap.from('.modal-content', {
                y: 50,
                opacity: 0,
                duration: 0.6,
                ease: 'power3.out'
            });
        }
    });
});

if (closeModal) {
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Re-enable scroll
        lenis.start(); // Restart smooth scroll
    });
}

// Close on outside click
window.addEventListener('click', (e) => {
    if (e.target == modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        lenis.start();
    }
});

// Premium Form Submission Notification
function showNotification(message, isSuccess = true) {
    const notification = document.createElement('div');
    notification.className = `form-notification ${isSuccess ? 'success' : 'error'}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${isSuccess ? '✓' : '✗'}</span>
            <span class="notification-text">${message}</span>
        </div>
    `;
    document.body.appendChild(notification);

    // Animate notification
    gsap.fromTo(notification, {
        y: 100,
        opacity: 0
    }, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power3.out'
    });

    setTimeout(() => {
        gsap.to(notification, {
            y: 100,
            opacity: 0,
            duration: 0.5,
            ease: 'power3.in',
            onComplete: () => notification.remove()
        });
    }, 4000);
}

// Contact Form AJAX Integration with Formspree
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);

        fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                showNotification('Thank you! Your message has been sent successfully.', true);
                contactForm.reset();
                // Reset file upload trigger visually
                const uploadTrigger = document.getElementById('upload-trigger');
                if (uploadTrigger) {
                    uploadTrigger.innerHTML = '<span class="plus-icon">+</span>';
                    uploadTrigger.style.borderColor = 'var(--glass-border)';
                }
            } else {
                response.json().then(data => {
                    if (data && data.errors) {
                        showNotification(data.errors.map(error => error.message).join(", "), false);
                    } else {
                        showNotification('Could not send message. Please try again.', false);
                    }
                });
            }
        })
        .catch(err => {
            console.error(err);
            showNotification('An error occurred. Please try again later.', false);
        })
        .finally(() => {
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        });
    });
}
