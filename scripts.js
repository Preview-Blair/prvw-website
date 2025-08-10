// Get elements for flipping logo and flipping section
const logo = document.getElementById("logo");
const competenciesIndustriesSection = document.getElementById("competencies-industries");

// Function to detect scroll and trigger logo flip and section change
window.onscroll = () => {
    if (window.scrollY > 100) {
        competenciesIndustriesSection.classList.add('flipped');
    } else {
        competenciesIndustriesSection.classList.remove('flipped');
    }
};
