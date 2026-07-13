const images = document.querySelectorAll(".gallery img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let current = 0;

// Open image
images.forEach((img, index) => {

    img.addEventListener("click", () => {

        current = index;

        lightbox.style.display = "flex";

        lightboxImg.src = images[current].src;

    });

});

// Close
closeBtn.onclick = () => {

    lightbox.style.display = "none";

};

// Next
nextBtn.onclick = () => {

    current++;

    if (current >= images.length) current = 0;

    lightboxImg.src = images[current].src;

};

// Previous
prevBtn.onclick = () => {

    current--;

    if (current < 0) current = images.length - 1;

    lightboxImg.src = images[current].src;

};

// Close when clicking outside image
lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

});

// Keyboard support
document.addEventListener("keydown", (e) => {

    if (lightbox.style.display !== "flex") return;

    if (e.key === "ArrowRight") nextBtn.click();

    if (e.key === "ArrowLeft") prevBtn.click();

    if (e.key === "Escape") closeBtn.click();

});

// Filter Images
function filterSelection(category, button) {

    document.querySelectorAll(".buttons button").forEach(btn => {

        btn.classList.remove("active");

    });

    button.classList.add("active");

    document.querySelectorAll(".image").forEach(item => {

        if (category === "all") {

            item.style.display = "block";

        } else {

            item.style.display = item.classList.contains(category) ? "block" : "none";

        }

    });

}