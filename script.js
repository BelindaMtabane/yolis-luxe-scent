
// ==========================================
// YOLI'S LUXE SCENT
// HOMEPAGE INTERACTIONS
// Developed by SITEWEB SPARKS
// ==========================================


// ==========================================
// 1. PROMOTIONS
// ==========================================

// To change a promotion:
// - Change the title.
// - Change the description.
// - Replace the image URL.
// - Change the link if needed.
//
// To add another promotion, copy one complete
// object and add it to this array.
//
// To remove a promotion, delete its object.

const promotions = [

    {
        title: "Your Signature Scent Starts Here",
        description: "Discover beautiful fragrances that express your personality and leave a lasting impression. Find a scent that feels like YOU.",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85",
        label: "FIND YOUR SIGNATURE SCENT",
        link: "shop.html"
    },

    {
        title: "A Little Love for Your Beauty Routine",
        description: "From everyday essentials to special little treats, explore beauty favourites that help you look good and feel even better.",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
        label: "BEAUTY MADE FOR YOU",
        link: "shop.html"
    },

    {
        title: "Because You Deserve a Little Luxury",
        description: "You don't need a special occasion to treat yourself. Celebrate the little moments and find something beautiful just for you.",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
        label: "TREAT YOURSELF",
        link: "shop.html"
    },

    {
        title: "Beauty Is Your Own Kind of Magic",
        description: "Every person has their own style, personality and sparkle. Explore our collection and discover little things that make you feel special.",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85",
        label: "CELEBRATE YOUR BEAUTY",
        link: "gallery.html"
    }

];


// ==========================================
// 2. GENERATE PROMOTION CARDS
// ==========================================

const promotionTrack = document.getElementById("promotionTrack");
const promotionDots = document.getElementById("promotionDots");

let currentPromotion = 0;

if (promotionTrack && promotionDots) {

    promotionTrack.innerHTML = promotions.map((promotion, index) => `
        <article class="promotion-card">

            <a href="${promotion.link}" class="promotion-image">

                <img
                    src="${promotion.image}"
                    alt="${promotion.title}"
                    loading="${index === 0 ? "eager" : "lazy"}"
                >

                <span class="promotion-label">
                    ${promotion.label}
                </span>

                <span class="promotion-image-arrow">
                    →
                </span>

            </a>

            <div class="promotion-info">

                <h3>${promotion.title}</h3>

                <p>${promotion.description}</p>

                <a href="${promotion.link}" class="text-link">
                    Discover More →
                </a>

            </div>

        </article>
    `).join("");


    // Create one navigation dot per promotion.

    promotionDots.innerHTML = promotions.map((_, index) => `
        <button
            class="carousel-dot ${index === 0 ? "active" : ""}"
            aria-label="View promotion ${index + 1}"
            data-index="${index}">
        </button>
    `).join("");


    const dots = promotionDots.querySelectorAll(".carousel-dot");

    const previousButton = document.getElementById("promotionPrev");
    const nextButton = document.getElementById("promotionNext");


    // Calculate the position of a promotion card.

    function getPromotionStep() {

        const firstCard = promotionTrack.querySelector(".promotion-card");

        if (!firstCard) return 0;

        const styles = window.getComputedStyle(promotionTrack);

        const gap = parseFloat(styles.columnGap) || 0;

        return firstCard.getBoundingClientRect().width + gap;
    }


    // Move to a selected promotion.

    function goToPromotion(index) {

        if (promotions.length === 0) return;

        currentPromotion =
            (index + promotions.length) % promotions.length;

        promotionTrack.scrollTo({
            left: currentPromotion * getPromotionStep(),
            behavior: "smooth"
        });

        updatePromotionDots();
    }


    // Update the active navigation dot.

    function updatePromotionDots() {

        dots.forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === currentPromotion
            );

        });

    }


    // Previous promotion.

    if (previousButton) {

        previousButton.addEventListener("click", () => {
            goToPromotion(currentPromotion - 1);
        });

    }


    // Next promotion.

    if (nextButton) {

        nextButton.addEventListener("click", () => {
            goToPromotion(currentPromotion + 1);
        });

    }


    // Allow users to click the dots.

    dots.forEach(dot => {

        dot.addEventListener("click", () => {

            goToPromotion(Number(dot.dataset.index));

        });

    });


    // Keep the active dot in sync when scrolling.

    promotionTrack.addEventListener("scroll", () => {

        const step = getPromotionStep();

        if (step === 0) return;

        const newIndex = Math.round(
            promotionTrack.scrollLeft / step
        );

        if (newIndex !== currentPromotion) {

            currentPromotion = Math.min(
                Math.max(newIndex, 0),
                promotions.length - 1
            );

            updatePromotionDots();

        }

    });

}


// ==========================================
// 3. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const mainNavigation = document.getElementById("mainNavigation");

if (menuToggle && mainNavigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNavigation.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // Close the menu after selecting a page.

    mainNavigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNavigation.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}


// ==========================================
// 4. RESPONSIVE PROMOTION POSITION
// ==========================================

window.addEventListener("resize", () => {

    if (promotionTrack) {

        promotionTrack.scrollTo({
            left: currentPromotion *
                getPromotionStepSafe(),
            behavior: "auto"
        });

    }

});


function getPromotionStepSafe() {

    if (!promotionTrack) return 0;

    const card = promotionTrack.querySelector(".promotion-card");

    if (!card) return 0;

    const styles = window.getComputedStyle(promotionTrack);

    const gap = parseFloat(styles.columnGap) || 0;

    return card.getBoundingClientRect().width + gap;

}


// ==========================================
// END OF YOLI'S LUXE SCENT HOMEPAGE SCRIPT
// Developed by SITEWEB SPARKS
// ==========================================

