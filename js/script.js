// ========== MAIN JAVASCRIPT (js/script.js) ==========
document.addEventListener("DOMContentLoaded", () => {
    // ---- INDEX.HERO SLIDESHOW ----
    const slides = document.querySelectorAll("#heroSlideshow .slide");
    let currentSlide = 0;
    if(slides.length) {
        function showSlide(index) {
            slides.forEach((s, i) => s.classList.toggle("active", i === index));
        }
        function nextSlide() { currentSlide = (currentSlide + 1) % slides.length; showSlide(currentSlide); }
        const prevBtn = document.getElementById("slidePrev");
        const nextBtn = document.getElementById("slideNext");
        if(prevBtn) prevBtn.onclick = () => { currentSlide = (currentSlide - 1 + slides.length) % slides.length; showSlide(currentSlide); };
        if(nextBtn) nextBtn.onclick = nextSlide;
        setInterval(nextSlide, 5000);
        showSlide(0);
    }

    // ---- MENU FILTER ----
    const filterBtns = document.querySelectorAll(".filter-btn");
    const menuItems = document.querySelectorAll(".menu-item");
    if(filterBtns.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                const category = btn.dataset.category;
                menuItems.forEach(item => {
                    if(category === "all" || item.dataset.category === category) item.style.display = "block";
                    else item.style.display = "none";
                });
            });
        });
    }

    // ---- SPECIALS CAROUSEL (menu page) ----
    const track = document.querySelector(".carousel-track");
    const prevCarousel = document.querySelector(".carousel-prev");
    const nextCarousel = document.querySelector(".carousel-next");
    if(track && prevCarousel && nextCarousel) {
        let position = 0;
        const cardWidth = 310;
        const maxMove = (track.children.length - 1) * cardWidth;
        nextCarousel.onclick = () => { if(position > -maxMove) { position -= cardWidth; track.style.transform = `translateX(${position}px)`; } };
        prevCarousel.onclick = () => { if(position < 0) { position += cardWidth; track.style.transform = `translateX(${position}px)`; } };
    }

    // ---- GALLERY LIGHTBOX & FILTER ----
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    let currentImgIndex = 0;
    if(galleryItems.length && lightbox) {
        const openLightbox = (index) => {
            const img = galleryItems[index].querySelector("img");
            const title = galleryItems[index].querySelector(".gallery-caption h3")?.innerText || "";
            const price = galleryItems[index].querySelector(".gallery-price")?.innerText || "";
            lightboxImg.src = img.src;
            lightboxCaption.innerText = `${title} - ${price}`;
            lightbox.style.display = "flex";
            currentImgIndex = index;
        };
        galleryItems.forEach((item, i) => item.addEventListener("click", () => openLightbox(i)));
        document.querySelector(".close-lightbox")?.addEventListener("click", () => lightbox.style.display = "none");
        document.querySelector(".lightbox-prev")?.addEventListener("click", () => {
            currentImgIndex = (currentImgIndex - 1 + galleryItems.length) % galleryItems.length;
            openLightbox(currentImgIndex);
        });
        document.querySelector(".lightbox-next")?.addEventListener("click", () => {
            currentImgIndex = (currentImgIndex + 1) % galleryItems.length;
            openLightbox(currentImgIndex);
        });
        // Gallery filter
        const galleryFilterBtns = document.querySelectorAll(".gallery-filter-btn");
        galleryFilterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                galleryFilterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                const filter = btn.dataset.filter;
                galleryItems.forEach(item => {
                    if(filter === "all" || item.dataset.category === filter) item.style.display = "block";
                    else item.style.display = "none";
                });
            });
        });
    }

    // ---- STATS COUNTER (about) ----
    const statNumbers = document.querySelectorAll(".stat-number");
    if(statNumbers.length) {
        const animateStats = () => {
            statNumbers.forEach(stat => {
                const target = parseInt(stat.dataset.target);
                let current = 0;
                const increment = target / 60;
                const update = setInterval(() => {
                    current += increment;
                    if(current >= target) { stat.innerText = target; clearInterval(update); }
                    else stat.innerText = Math.floor(current);
                }, 20);
            });
        };
        const observer = new IntersectionObserver((entries) => { if(entries[0].isIntersecting) animateStats(); }, { threshold: 0.5 });
        const statsBanner = document.querySelector(".stats-banner");
        if(statsBanner) observer.observe(statsBanner);
    }

    // ---- FEEDBACK CAROUSEL (contact page) ----
    const feedbackSlides = document.querySelectorAll(".feedback-slide");
    let activeFeedback = 0;
    if(feedbackSlides.length) {
        const showFeedback = (idx) => {
            feedbackSlides.forEach((s, i) => s.classList.toggle("active-feedback", i === idx));
        };
        document.getElementById("prevFeedback")?.addEventListener("click", () => {
            activeFeedback = (activeFeedback - 1 + feedbackSlides.length) % feedbackSlides.length;
            showFeedback(activeFeedback);
        });
        document.getElementById("nextFeedback")?.addEventListener("click", () => {
            activeFeedback = (activeFeedback + 1) % feedbackSlides.length;
            showFeedback(activeFeedback);
        });
        showFeedback(0);
    }

    // ---- CONTACT FORM SUBMIT ----
    const contactForm = document.getElementById("contactForm");
    if(contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const msgDiv = document.getElementById("formMessage");
            msgDiv.innerHTML = "<i class='fas fa-check-circle'></i> Thanks! We'll bake a reply soon 🧁";
            msgDiv.style.color = "green";
            contactForm.reset();
            setTimeout(() => msgDiv.innerHTML = "", 3000);
        });
    }

    // ---- ORDER BUTTON ALERT ----
    document.querySelectorAll(".order-btn").forEach(btn => {
        btn.addEventListener("click", () => alert("✨ Added to your order! Visit us to pick up ✨"));
    });
});