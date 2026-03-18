function chatNow() {
    window.open("https://wa.me/919938560097", "_blank");
}

function sendMail() {
    window.location.href = "mailto:frontflare668@gmail.com";
}

// Smooth scroll (extra modern feel)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});