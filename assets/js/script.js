
/* ==========================================
   LAXMAN INVISIBLE GRILLS
   COMPLETE WEBSITE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       1. COMMON SETTINGS
    ====================================== */

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ======================================
       2. WEBSITE PRELOADER
    ====================================== */

    const preloader = document.getElementById("preloader");

    if (preloader) {

        const minimumDisplayTime = prefersReducedMotion ? 0 : 1600;
        const startTime = performance.now();

        let loaderHidden = false;

        function hidePreloader() {

            if (loaderHidden) return;

            loaderHidden = true;

            const elapsed = performance.now() - startTime;

            const remaining = Math.max(
                0,
                minimumDisplayTime - elapsed
            );

            window.setTimeout(() => {

                preloader.classList.add("hide");
                preloader.setAttribute("aria-hidden", "true");

                window.setTimeout(() => {
                    preloader.remove();
                }, 750);

            }, remaining);
        }

        if (document.readyState === "complete") {
            hidePreloader();
        } else {
            window.addEventListener("load", hidePreloader, {
                once: true
            });
        }

        window.setTimeout(hidePreloader, 8000);
    }


    /* ======================================
       3. FLOATING HEADER SCROLL EFFECT
    ====================================== */

    const header = document.getElementById("header");

    function handleHeaderScroll() {

        if (!header) return;

        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleHeaderScroll, {
        passive: true
    });

    handleHeaderScroll();


    /* ======================================
       4. MOBILE NAVIGATION
    ====================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    function closeMobileMenu() {

        if (!menuToggle || !navMenu) return;

        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        document.body.classList.remove("menu-open");
    }

    function openMobileMenu() {

        if (!menuToggle || !navMenu) return;

        menuToggle.classList.add("active");
        navMenu.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

        document.body.classList.add("menu-open");
    }

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                menuToggle.getAttribute("aria-expanded") === "true";

            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        navMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMobileMenu);

        });

        document.addEventListener("click", event => {

            const clickedInsideMenu = navMenu.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMobileMenu();
            }
        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMobileMenu();
            }
        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMobileMenu();
            }
        });
    }


    /* ======================================
       5. ACTIVE NAVIGATION LINK
    ====================================== */

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });


    /* ======================================
       6. AUTOMATIC HERO SLIDER
    ====================================== */

    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".slider-dot");

    const nextButton = document.querySelector(".next-slide");
    const prevButton = document.querySelector(".prev-slide");

    let currentSlide = 0;
    let sliderInterval = null;

    function showSlide(index) {

        if (!slides.length) return;

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function previousSlide() {
        showSlide(currentSlide - 1);
    }

    function startSlider() {

        clearInterval(sliderInterval);

        if (!prefersReducedMotion && slides.length > 1) {
            sliderInterval = window.setInterval(nextSlide, 5000);
        }
    }

    if (slides.length) {

        showSlide(0);
        startSlider();

        nextButton?.addEventListener("click", () => {
            nextSlide();
            startSlider();
        });

        prevButton?.addEventListener("click", () => {
            previousSlide();
            startSlider();
        });

        dots.forEach((dot, index) => {

            dot.addEventListener("click", () => {
                showSlide(index);
                startSlider();
            });
        });

        document.addEventListener("visibilitychange", () => {

            if (document.hidden) {
                clearInterval(sliderInterval);
            } else {
                startSlider();
            }
        });
    }


    /* ======================================
       7. SCROLL REVEAL ANIMATION SYSTEM
    ====================================== */

    const animationSelectors = [
        ".benefits-heading",
        ".benefit-card",
        ".editorial-content",
        ".editorial-visual",
        ".installation-heading",
        ".safety-heading",
        ".installation-card",
        ".safety-card",
        ".installation-cta-inner"
    ];

    const animatedElements = document.querySelectorAll(
        animationSelectors.join(", ")
    );

    if (
        prefersReducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        animatedElements.forEach(element => {
            element.classList.add("is-visible");
            element.classList.add("show");
        });

    } else {

        const animationObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");
                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);
                    }
                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -45px 0px"
            }
        );

        animatedElements.forEach(element => {
            animationObserver.observe(element);
        });
    }


    /* ======================================
       8. CURRENT FOOTER YEAR
    ====================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

});


/* ==========================================
   9. PREMIUM PROJECT GALLERY
========================================== */

const galleryGrid = document.getElementById("galleryGrid");
const galleryItems = document.querySelectorAll(".gallery-item");
const galleryFilters = document.querySelectorAll(".gallery-filter");
const galleryEmpty = document.getElementById("galleryEmpty");
const galleryButtons = document.querySelectorAll(".gallery-image-button");

const galleryReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* ==========================================
   9A. SCROLL REVEAL
========================================== */

if (galleryGrid && !galleryReducedMotion) {

    galleryGrid.classList.add("gallery-animation-ready");

    if ("IntersectionObserver" in window) {

        const galleryObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("gallery-visible");

                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        galleryItems.forEach(item => {
            galleryObserver.observe(item);
        });

    } else {

        galleryGrid.classList.remove("gallery-animation-ready");

    }
}


/* ==========================================
   9B. CATEGORY FILTERS
========================================== */

galleryFilters.forEach(filterButton => {

    filterButton.addEventListener("click", () => {

        const selectedCategory = filterButton.dataset.filter;

        galleryFilters.forEach(button => {

            const active = button === filterButton;

            button.classList.toggle(
                "gallery-filter-active",
                active
            );

            button.setAttribute("aria-pressed", String(active));

        });

        let visibleCount = 0;

        galleryItems.forEach(item => {

            const matches =
                selectedCategory === "all" ||
                item.dataset.category === selectedCategory;

            item.classList.toggle(
                "gallery-filter-hidden",
                !matches
            );

            if (matches) {

                visibleCount++;

                if (!galleryReducedMotion) {

                    item.classList.remove("gallery-visible");

                    requestAnimationFrame(() => {
                        item.classList.add("gallery-visible");
                    });

                } else {

                    item.classList.add("gallery-visible");

                }
            }
        });

        if (galleryEmpty) {
            galleryEmpty.hidden = visibleCount > 0;
        }

    });

});


/* ==========================================
   9C. LIGHTBOX
========================================== */

const galleryLightbox = document.getElementById("galleryLightbox");
const galleryLightboxImage = document.getElementById("galleryLightboxImage");
const galleryLightboxCategory = document.getElementById("galleryLightboxCategory");
const galleryLightboxCounter = document.getElementById("galleryLightboxCounter");

const galleryLightboxClose = document.getElementById("galleryLightboxClose");
const galleryLightboxPrev = document.getElementById("galleryLightboxPrev");
const galleryLightboxNext = document.getElementById("galleryLightboxNext");

let galleryVisibleButtons = [];
let galleryCurrentIndex = 0;
let galleryPreviousFocus = null;
let galleryImageRequest = 0;
let galleryCloseTimer = null;


function getGalleryVisibleButtons() {

    return Array.from(galleryButtons).filter(button => {

        const item = button.closest(".gallery-item");

        return item &&
            !item.classList.contains("gallery-filter-hidden");

    });

}


/* ==========================================
   9D. UPDATE LIGHTBOX IMAGE
========================================== */

function updateGalleryLightbox(index) {

    if (!galleryVisibleButtons.length) return;

    galleryCurrentIndex =
        (index + galleryVisibleButtons.length) %
        galleryVisibleButtons.length;

    const button = galleryVisibleButtons[galleryCurrentIndex];

    const imagePath = button.dataset.image;
    const category = button.dataset.categoryLabel;

    const thumbnail = button.querySelector("img");

    const imageAlt = thumbnail ? thumbnail.alt : category;

    galleryLightboxImage.classList.add(
        "gallery-image-changing"
    );

    const request = ++galleryImageRequest;

    const imageLoader = new Image();

    imageLoader.onload = () => {

        if (request !== galleryImageRequest) return;

        galleryLightboxImage.src = imagePath;
        galleryLightboxImage.alt = imageAlt;

        galleryLightboxImage.classList.remove(
            "gallery-image-changing"
        );
    };

    imageLoader.onerror = () => {

        if (request !== galleryImageRequest) return;

        galleryLightboxImage.classList.remove(
            "gallery-image-changing"
        );

        galleryLightboxImage.alt = "Image could not be loaded";

    };

    imageLoader.src = imagePath;

    galleryLightboxCategory.textContent = category;

    galleryLightboxCounter.textContent =
        String(galleryCurrentIndex + 1).padStart(2, "0") +
        " / " +
        String(galleryVisibleButtons.length).padStart(2, "0");

}


/* ==========================================
   9E. OPEN LIGHTBOX
========================================== */

function openGalleryLightbox(button) {

    if (!galleryLightbox) return;

    clearTimeout(galleryCloseTimer);

    galleryVisibleButtons = getGalleryVisibleButtons();

    galleryCurrentIndex = galleryVisibleButtons.indexOf(button);

    if (galleryCurrentIndex < 0) return;

    galleryPreviousFocus = button;

    galleryLightbox.hidden = false;

    galleryLightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    updateGalleryLightbox(galleryCurrentIndex);

    requestAnimationFrame(() => {

        galleryLightbox.classList.add("gallery-lightbox-open");

        galleryLightboxClose?.focus();

    });

}


/* ==========================================
   9F. CLOSE LIGHTBOX
========================================== */

function closeGalleryLightbox() {

    if (!galleryLightbox || galleryLightbox.hidden) return;

    galleryLightbox.classList.remove("gallery-lightbox-open");

    galleryLightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    galleryCloseTimer = window.setTimeout(() => {

        galleryLightbox.hidden = true;

        galleryLightboxImage.removeAttribute("src");
        galleryLightboxImage.alt = "";

        galleryPreviousFocus?.focus();

    }, galleryReducedMotion ? 0 : 300);

}


/* ==========================================
   9G. NAVIGATION
========================================== */

function previousGalleryImage() {
    updateGalleryLightbox(galleryCurrentIndex - 1);
}

function nextGalleryImage() {
    updateGalleryLightbox(galleryCurrentIndex + 1);
}


/* ==========================================
   9H. CLICK EVENTS
========================================== */

galleryButtons.forEach(button => {

    button.addEventListener("click", () => {
        openGalleryLightbox(button);
    });

});

galleryLightboxClose?.addEventListener(
    "click",
    closeGalleryLightbox
);

galleryLightboxPrev?.addEventListener(
    "click",
    previousGalleryImage
);

galleryLightboxNext?.addEventListener(
    "click",
    nextGalleryImage
);


/* ==========================================
   9I. KEYBOARD CONTROLS
========================================== */

document.addEventListener("keydown", event => {

    if (!galleryLightbox || galleryLightbox.hidden) return;

    if (event.key === "Escape") {

        event.preventDefault();
        closeGalleryLightbox();

    }

    if (event.key === "ArrowLeft") {

        event.preventDefault();
        previousGalleryImage();

    }

    if (event.key === "ArrowRight") {

        event.preventDefault();
        nextGalleryImage();

    }

    if (event.key === "Tab") {

        const focusable = [
            galleryLightboxClose,
            galleryLightboxPrev,
            galleryLightboxNext
        ].filter(Boolean);

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {

            event.preventDefault();
            last.focus();

        } else if (!event.shiftKey && document.activeElement === last) {

            event.preventDefault();
            first.focus();

        }
    }

});


/* ==========================================
   9J. BACKGROUND CLICK
========================================== */

galleryLightbox?.addEventListener("click", event => {

    if (event.target === galleryLightbox) {
        closeGalleryLightbox();
    }

});

/* ==========================================
   10. PREMIUM FAQ SECTION
========================================== */


/* ==========================================
   10A. FAQ ACCORDION
========================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    if (!question || !answer) return;

    question.addEventListener("click", () => {

        const isCurrentlyOpen =
            question.getAttribute("aria-expanded") === "true";

        // Close all other FAQ items
        faqItems.forEach(otherItem => {

            const otherQuestion =
                otherItem.querySelector(".faq-question");

            const otherAnswer =
                otherItem.querySelector(".faq-answer");

            if (!otherQuestion || !otherAnswer) return;

            otherQuestion.setAttribute("aria-expanded", "false");

            otherAnswer.setAttribute("aria-hidden", "true");

            otherItem.classList.remove("faq-active");

        });

        // Open selected question if it was previously closed
        if (!isCurrentlyOpen) {

            question.setAttribute("aria-expanded", "true");

            answer.setAttribute("aria-hidden", "false");

            item.classList.add("faq-active");

        }

    });

});


/* ==========================================
   10B. FAQ SCROLL ANIMATIONS
========================================== */

const faqRevealElements = document.querySelectorAll(".faq-reveal");

const faqMotionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (
    faqMotionPreference.matches ||
    !("IntersectionObserver" in window)
) {

    faqRevealElements.forEach(element => {
        element.classList.add("faq-visible");
    });

} else {

    const faqObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("faq-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    faqRevealElements.forEach(element => {

        element.classList.add("faq-animation-ready");

        faqObserver.observe(element);

    });

}

/* ==========================================
   11. PREMIUM CONTACT SECTION
========================================== */


/* ==========================================
   11A. CONTACT FORM VALIDATION
========================================== */

const contactForm = document.getElementById(
    "contactEnquiryForm"
);

if (contactForm) {

    const contactFields = {
        name: document.getElementById("contactName"),
        phone: document.getElementById("contactPhone"),
        location: document.getElementById("contactLocation"),
        service: document.getElementById("contactService"),
        area: document.getElementById("contactArea"),
        message: document.getElementById("contactMessage")
    };

    const contactStatus = document.getElementById(
        "contactFormStatus"
    );


    // Display field error
    function showContactError(field, message) {

        const fieldContainer = field.closest(".contact-field");

        const errorElement = fieldContainer.querySelector(
            ".contact-error"
        );

        fieldContainer.classList.add("contact-invalid");

        if (errorElement) {
            errorElement.textContent = message;
        }

        field.setAttribute("aria-invalid", "true");
    }


    // Clear field error
    function clearContactError(field) {

        const fieldContainer = field.closest(".contact-field");

        const errorElement = fieldContainer.querySelector(
            ".contact-error"
        );

        fieldContainer.classList.remove("contact-invalid");

        if (errorElement) {
            errorElement.textContent = "";
        }

        field.removeAttribute("aria-invalid");
    }


    // Validate a single field
    function validateContactField(field) {

        const value = field.value.trim();

        clearContactError(field);

        if (field.required && !value) {

            showContactError(
                field,
                "This field is required."
            );

            return false;
        }


        if (field.id === "contactName" && value) {

            if (value.length < 2) {

                showContactError(
                    field,
                    "Please enter your full name."
                );

                return false;
            }

            if (!/^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u.test(value)) {

                showContactError(
                    field,
                    "Please enter a valid name."
                );

                return false;
            }

        }


        if (field.id === "contactPhone" && value) {

            if (!/^[6-9]\d{9}$/.test(value)) {

                showContactError(
                    field,
                    "Enter a valid 10-digit Indian mobile number."
                );

                return false;
            }

        }


        if (field.id === "contactLocation" && value) {

            if (value.length < 2) {

                showContactError(
                    field,
                    "Please enter your location."
                );

                return false;
            }

        }


        if (field.id === "contactArea" && value) {

            const area = Number(value);

            if (!Number.isFinite(area) || area <= 0 || area > 1000000) {

                showContactError(
                    field,
                    "Enter a valid area greater than zero."
                );

                return false;
            }

        }

        return true;
    }


    // Clear errors while the customer edits
    Object.values(contactFields).forEach(field => {

        if (!field) return;

        field.addEventListener("input", () => {

            if (field.classList.contains("contact-phone-placeholder")) {
                return;
            }

            if (field.closest(".contact-field").classList.contains("contact-invalid")) {
                validateContactField(field);
            }

        });

        field.addEventListener("change", () => {

            if (field.closest(".contact-field").classList.contains("contact-invalid")) {
                validateContactField(field);
            }

        });

    });


    // Submit enquiry to WhatsApp
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        contactStatus.textContent = "";

        let formIsValid = true;

        const requiredFields = [
            contactFields.name,
            contactFields.phone,
            contactFields.location,
            contactFields.service
        ];

        requiredFields.forEach(field => {

            if (!validateContactField(field)) {
                formIsValid = false;
            }

        });


        if (contactFields.area.value.trim()) {

            if (!validateContactField(contactFields.area)) {
                formIsValid = false;
            }

        }


        if (!formIsValid) {

            contactStatus.textContent =
                "Please correct the highlighted fields before continuing.";

            const firstInvalidField = contactForm.querySelector(
                ".contact-invalid input, " +
                ".contact-invalid select, " +
                ".contact-invalid textarea"
            );

            if (firstInvalidField) {
                firstInvalidField.focus();
            }

            return;
        }


        // Collect customer information
        const customerName = contactFields.name.value.trim();

        const customerPhone = contactFields.phone.value.trim();

        const customerLocation = contactFields.location.value.trim();

        const customerService = contactFields.service.value;

        const customerArea =
            contactFields.area.value.trim() || "Not provided";

        const customerMessage =
            contactFields.message.value.trim() || "Not provided";


        // Construct WhatsApp enquiry
        const whatsappMessage = [
            "Hello LAXMAN INVISIBLE GRILLS,",
            "",
            "I would like to request a quotation for an invisible grill installation.",
            "",
            "CUSTOMER DETAILS",
            "-------------------------",
            "Name: " + customerName,
            "Phone: +91 " + customerPhone,
            "Location: " + customerLocation,
            "Service Required: " + customerService,
            "Approximate Area: " + customerArea + " Sq. Ft.",
            "Message: " + customerMessage,
            "",
            "Please contact me regarding this enquiry.",
            "",
            "Thank you."
        ].join("\n");


        const whatsappURL =
            "https://wa.me/9180880090670?text=" +
            encodeURIComponent(whatsappMessage);


        // Open WhatsApp only after a valid user submission
        const whatsappWindow = window.open(
            whatsappURL,
            "_blank"
        );

        if (whatsappWindow) {
            whatsappWindow.opener = null;
        } else {
            contactStatus.textContent =
                "WhatsApp could not open. Please allow pop-ups or use the WhatsApp contact link.";
        }

    });

}


/* ==========================================
   11B. CONTACT SCROLL ANIMATIONS
========================================== */

const contactRevealElements = document.querySelectorAll(
    ".contact-reveal"
);

const contactReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (
    contactReducedMotion.matches ||
    !("IntersectionObserver" in window)
) {

    contactRevealElements.forEach(element => {
        element.classList.add("contact-visible");
    });

} else {

    const contactObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("contact-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    contactRevealElements.forEach(element => {

        element.classList.add("contact-animation-ready");

        contactObserver.observe(element);

    });

}

// =========================================
// FLOATING BACK TO TOP BUTTON
// =========================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// =========================================
// MOBILE BOTTOM NAVIGATION ACTIVE LINK
// =========================================

const mobileDockLinks = document.querySelectorAll(
    ".mobile-bottom-dock a"
);

const currentPage = window.location.pathname.split("/").pop() || "index.html";

mobileDockLinks.forEach(link => {
    const linkPage = link.getAttribute("href").split("/").pop();

    if (linkPage === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});
