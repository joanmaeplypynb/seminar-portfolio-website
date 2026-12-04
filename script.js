
// NAVIGATION ACTIVE LINK
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveLink() {
    let currentSection = "home";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${currentSection}`;
        link.classList.toggle("active", isActive);
    });

// Update browser tab title (homepage only)
if (document.body.classList.contains("home-page")) {
    const pageTitles = {
        home: "Home",
        seminars: "Seminars",
        about: "About me"
    };

    const sectionTitle = pageTitles[currentSection] || "Home";

    document.title = `${sectionTitle} | My Portfolio`;
}
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);


// IMAGE LIGHTBOX
const lightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("lightboxClose");

// Check if this page has a lightbox
if (lightbox && lightboxImage && closeLightbox) {

    // Open image when its link is clicked
    document.querySelectorAll(".record-page a").forEach((link) => {
        const img = link.querySelector("img");

        if (img) {
            link.addEventListener("click", (event) => {
                event.preventDefault();

                lightboxImage.src = img.src;
                lightboxImage.alt = img.alt;

                lightbox.classList.add("active");
                document.body.style.overflow = "hidden";
            });
        }
    });

    // Close lightbox
    function closeImageLightbox() {
        lightbox.classList.remove("active");
        lightboxImage.src = "";
        document.body.style.overflow = "";
    }

    // X button
    closeLightbox.addEventListener("click", closeImageLightbox);

    // Click outside the image
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeImageLightbox();
        }
    });

    // Escape key
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && lightbox.classList.contains("active")) {
            closeImageLightbox();
        }
    });
}
