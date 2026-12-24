
// ==============================
// MOBILE MENU
// ==============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// ==============================
// CONTINUOUS SNOW
// ==============================

const snowContainer = document.getElementById("snow-container");

function createSnowflake() {

    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");
    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";

    snowflake.style.fontSize =
        (Math.random() * 10 + 8) + "px";

    snowflake.style.animationDuration =
        (Math.random() * 8 + 7) + "s";

    snowflake.style.opacity =
        Math.random() * 0.6 + 0.3;

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 16000);
}

setInterval(createSnowflake, 300);


// ==============================
// GIFT BOX ANIMATION
// ==============================

const giftBox = document.getElementById("giftBox");
const openGift = document.getElementById("openGift");
const giftMessage = document.getElementById("giftMessage");

openGift.addEventListener("click", () => {

    giftBox.classList.toggle("open");
    giftMessage.classList.toggle("show");

    if (giftBox.classList.contains("open")) {
        openGift.textContent = "✨ Sürpriz açıldı!";
    } else {
        openGift.textContent = "🎁 Qutunu aç";
    }

});


// ==============================
// NEW YEAR COUNTDOWN
// ==============================

const countdownDate = new Date("January 1, 2027 00:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = countdownDate - now;

    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.getElementById("countdownEnd").textContent =
            "🎄 Yeni iliniz mübarək!";

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

musicToggle.addEventListener("click", async () => {

    if (bgMusic.paused) {
        try {
            await bgMusic.play();
            musicToggle.textContent = "🔇 Musiqini dayandır";
        } catch {
            musicToggle.textContent = "Yenidən cəhd et";
        }
    } else {
        bgMusic.pause();
        musicToggle.textContent = "🎵 Musiqini başlat";
    }

});

