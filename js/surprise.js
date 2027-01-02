
/* =====================================
   LITTLE MOMENTS
   SURPRISE.JS
===================================== */

let fireworksAnimation = null;
let fireworksCanvas = null;
let fireworksContext = null;
let fireworksParticles = [];


// LOAD SURPRISE DATA FROM GOOGLE SHEETS
function loadSurpriseContent() {

  const nameElement = document.getElementById("recipientName");
  const messageElement = document.getElementById("loveMessage");

  nameElement.textContent = "My Special Person ❤️";
  messageElement.textContent = "Loading your special surprise...";

  google.script.run
    .withSuccessHandler(function (response) {

      if (!response || !response.success) {
        messageElement.textContent =
          "A beautiful surprise is waiting for you. ❤️";
        return;
      }

      const data = response.data || {};

      // Personal name
      nameElement.textContent =
        data.recipientName || "My Special Person ❤️";

      // Personal message
      messageElement.textContent =
        data.message ||
        "May this year bring you endless happiness and beautiful memories. ❤️";

      // Photo gallery
      renderGallery(data.gallery || []);
      renderVideos(data.videos || []);

      // Optional background music
      if (data.musicUrl && typeof playBackgroundMusic === "function") {
        playBackgroundMusic(data.musicUrl);
      }

    })
    .withFailureHandler(function (error) {

      console.error("Surprise loading error:", error);

      messageElement.textContent =
        "You are special, today and always. Happy New Year 2027! ❤️";

    })
    .getSurpriseData(currentToken);

}


// CREATE PHOTO GALLERY
function renderGallery(photos) {

  const gallery = document.getElementById("galleryContainer");

  gallery.replaceChildren();

  if (!Array.isArray(photos) || photos.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "Our beautiful memories will appear here. ❤️";
    gallery.appendChild(emptyMessage);
    return;
  }

  photos.forEach(function (photo) {

    if (!photo || !photo.imageUrl) return;

    // Only allow secure web image URLs.
    let imageUrl;

    try {
      imageUrl = new URL(photo.imageUrl);

      if (imageUrl.protocol !== "https:") return;

    } catch (error) {
      return;
    }

    const item = document.createElement("div");
    item.className = "gallery-item";

    const image = document.createElement("img");
    image.src = imageUrl.href;
    image.alt = photo.caption || "Special memory";
    image.loading = "lazy";

    const caption = document.createElement("p");
    caption.textContent = photo.caption || "";

    item.appendChild(image);
    item.appendChild(caption);

    gallery.appendChild(item);

  });

}


// FIREWORKS CANVAS
function startFireworks() {

  if (fireworksAnimation) return;

  const area = document.getElementById("fireworksArea");

  if (!area) return;

  fireworksCanvas = document.createElement("canvas");
  fireworksCanvas.id = "fireworksCanvas";

  fireworksCanvas.style.width = "100%";
  fireworksCanvas.style.height = "230px";
  fireworksCanvas.style.display = "block";

  area.replaceChildren(fireworksCanvas);

  fireworksContext = fireworksCanvas.getContext("2d");

  if (!fireworksContext) return;

  resizeFireworksCanvas();

  window.addEventListener("resize", resizeFireworksCanvas);

  animateFireworks();

}


function resizeFireworksCanvas() {

  if (!fireworksCanvas) return;

  const rect = fireworksCanvas.getBoundingClientRect();

  const ratio = window.devicePixelRatio || 1;

  fireworksCanvas.width = rect.width * ratio;
  fireworksCanvas.height = rect.height * ratio;

  fireworksContext.setTransform(ratio, 0, 0, ratio, 0, 0);

}


// CREATE FIREWORK PARTICLES
function createFirework(x, y) {

  const colors = [
    "#ff5c9a",
    "#ffd166",
    "#ffffff",
    "#9b5de5",
    "#ff8fab"
  ];

  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 55; i++) {

    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 1;

    fireworksParticles.push({

      x: x,
      y: y,

      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,

      alpha: 1,
      color: color,
      size: Math.random() * 3 + 1

    });

  }

}


// FIREWORK ANIMATION
function animateFireworks() {

  if (!fireworksContext || !fireworksCanvas) return;

  const width = fireworksCanvas.clientWidth;
  const height = fireworksCanvas.clientHeight;

  fireworksContext.clearRect(0, 0, width, height);

  if (Math.random() < 0.055) {

    createFirework(
      Math.random() * width,
      Math.random() * height * 0.65 + 10
    );

  }

  fireworksParticles.forEach(function (particle) {

    particle.x += particle.vx;
    particle.y += particle.vy;

    particle.vy += 0.025;
    particle.alpha -= 0.012;

    fireworksContext.globalAlpha = Math.max(0, particle.alpha);

    fireworksContext.fillStyle = particle.color;

    fireworksContext.beginPath();

    fireworksContext.arc(
      particle.x,
      particle.y,
      particle.size,
      0,
      Math.PI * 2
    );

    fireworksContext.fill();

  });

  fireworksContext.globalAlpha = 1;

  fireworksParticles = fireworksParticles.filter(function (particle) {
    return particle.alpha > 0;
  });

  fireworksAnimation = requestAnimationFrame(animateFireworks);

}


// STOP FIREWORKS
function stopFireworks() {

  if (fireworksAnimation) {
    cancelAnimationFrame(fireworksAnimation);
    fireworksAnimation = null;
  }

  fireworksParticles = [];

  if (fireworksContext && fireworksCanvas) {
    fireworksContext.clearRect(
      0,
      0,
      fireworksCanvas.width,
      fireworksCanvas.height
    );
  }

}


/*************** VIDEO GALLERY ****************/

function renderVideos(videos) {

  const container = document.getElementById("videoContainer");

  if (!container) return;

  container.replaceChildren();

  if (!Array.isArray(videos) || videos.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Our special videos will appear here. ❤️";
    container.appendChild(message);
    return;
  }

  videos.forEach(function(video) {

    if (!video || !video.videoUrl) return;

    let url;

    try {
      url = new URL(video.videoUrl);

      if (url.protocol !== "https:") return;

    } catch (error) {
      return;
    }

    const card = document.createElement("div");
    card.className = "gallery-item";

    const heading = document.createElement("h3");
    heading.textContent = video.title || "Our Memory ❤️";

    card.appendChild(heading);

    // YouTube video support
    let youtubeId = "";

    if (
      url.hostname === "youtube.com" ||
      url.hostname === "www.youtube.com"
    ) {
      if (url.pathname === "/watch") {
        youtubeId = url.searchParams.get("v") || "";
      } else if (url.pathname.startsWith("/embed/")) {
        youtubeId = url.pathname.split("/")[2] || "";
      }
    }

    if (url.hostname === "youtu.be") {
      youtubeId = url.pathname.slice(1);
    }

    if (/^[a-zA-Z0-9_-]{11}$/.test(youtubeId)) {

      const iframe = document.createElement("iframe");

      iframe.src = "https://www.youtube-nocookie.com/embed/" + youtubeId;
      iframe.title = video.title || "Special Video";
      iframe.width = "100%";
      iframe.height = "220";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";

      card.appendChild(iframe);

    } else if (/\.(mp4|webm|ogg)$/i.test(url.pathname)) {

      const player = document.createElement("video");

      player.src = url.href;
      player.controls = true;
      player.preload = "metadata";
      player.playsInline = true;
      player.style.width = "100%";

      card.appendChild(player);

    } else {

      const link = document.createElement("a");

      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open Video ❤️";

      card.appendChild(link);

    }

    container.appendChild(card);

  });

}
