
/* =====================================
   LITTLE MOMENTS
   APP.JS - ROMANTIC EFFECTS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

  createFloatingHearts();

  console.log("Little Moments website initialized ❤️");

});


// FLOATING HEARTS
function createFloatingHearts() {

  const container = document.getElementById("heartsBackground");

  if (!container) return;

  const heartSymbols = ["♥", "♡", "❤", "💕"];

  function createHeart() {

    const heart = document.createElement("span");

    heart.textContent =
      heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    heart.style.position = "absolute";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.bottom = "-30px";

    heart.style.fontSize =
      (Math.random() * 18 + 12) + "px";

    heart.style.color = "rgba(255, 150, 190, 0.65)";
    heart.style.pointerEvents = "none";

    const duration = Math.random() * 5 + 6;

    heart.style.animation =
      `floatHeart ${duration}s linear forwards`;

    container.appendChild(heart);

    setTimeout(function () {
      heart.remove();
    }, duration * 1000);

  }

  // Create hearts continuously
  setInterval(createHeart, 650);

}


// BACKGROUND MUSIC CONTROL
let backgroundMusic = null;

function playBackgroundMusic(musicUrl) {

  if (!musicUrl) return;

  if (backgroundMusic) {
    backgroundMusic.pause();
    backgroundMusic = null;
  }

  backgroundMusic = new Audio(musicUrl);
  backgroundMusic.loop = true;
  backgroundMusic.volume = 0.4;

  backgroundMusic.play().catch(function (error) {
    console.log("Music requires user interaction:", error);
  });

}


// STOP BACKGROUND MUSIC
function stopBackgroundMusic() {

  if (backgroundMusic) {
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
  }

}


// SMOOTH SCROLL
function scrollToTop() {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}
