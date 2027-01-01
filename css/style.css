
/* =====================================
   PROJECT AURORA
   Main Website Styling
===================================== */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --pink: #ff5c9a;
  --light-pink: #ffb6d0;
  --purple: #9b5de5;
  --dark: #160d24;
  --white: #ffffff;
}

body {
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(
    135deg,
    #160d24,
    #32133f,
    #641b50,
    #1b1235
  );
  color: var(--white);
  min-height: 100vh;
  overflow-x: hidden;
}

.screen {
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 25px;
  position: relative;
}

.hidden {
  display: none !important;
}

/* LOGIN DESIGN */

.login-card {
  width: 100%;
  max-width: 420px;
  padding: 45px 35px;
  text-align: center;
  border: 1px solid rgba(255,255,255,.2);
  border-radius: 25px;
  background: rgba(255,255,255,.09);
  backdrop-filter: blur(18px);
  box-shadow: 0 20px 70px rgba(0,0,0,.3);
  animation: cardAppear 1s ease;
}

.heart-icon {
  font-size: 65px;
  color: #ff5c9a;
  margin-bottom: 15px;
  animation: heartbeat 1.5s infinite;
}

.login-card h1 {
  font-size: 30px;
  margin-bottom: 12px;
}

.subtitle {
  color: #e9cce0;
  font-size: 14px;
  margin-bottom: 30px;
}

.login-card input {
  width: 100%;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,.2);
  background: rgba(255,255,255,.1);
  color: white;
  outline: none;
  font-size: 15px;
}

.login-card input::placeholder {
  color: #d7bdd0;
}

button {
  border: none;
  cursor: pointer;
  border-radius: 12px;
  padding: 14px 22px;
  color: white;
  font-weight: 600;
  font-size: 15px;
  background: linear-gradient(135deg,#ff5c9a,#9b5de5);
  transition: .3s ease;
}

button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(255,92,154,.3);
}

.login-card button {
  width: 100%;
  margin-top: 8px;
}

.message {
  margin-top: 15px;
  color: #ffd0df;
  font-size: 14px;
}

.footer-text {
  margin-top: 30px;
  font-size: 13px;
  color: #d7bdd0;
}

/* ENVELOPE DESIGN */

.envelope-card {
  text-align: center;
  max-width: 550px;
  padding: 40px 25px;
}

.envelope {
  font-size: 120px;
  margin-bottom: 25px;
  animation: envelopeFloat 2s infinite ease-in-out;
}

.envelope-card h1 {
  font-size: 30px;
  margin-bottom: 15px;
}

.envelope-card p {
  color: #e9cce0;
  margin-bottom: 25px;
}

/* NEW YEAR CELEBRATION */

.surprise-content {
  text-align: center;
  max-width: 850px;
  width: 100%;
  padding: 45px 20px;
}

.small-heading {
  color: #ffb6d0;
  letter-spacing: 5px;
  font-size: 12px;
  margin-bottom: 25px;
}

.new-year-title {
  font-size: clamp(35px, 7vw, 75px);
  line-height: 1.2;
  margin-bottom: 15px;
}

.new-year-title span {
  display: block;
  font-size: 1.5em;
  background: linear-gradient(90deg,#ffb6d0,#fff,#ffd166);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.fireworks-area {
  font-size: 65px;
  margin: 30px 0;
  animation: fireworksGlow 2s infinite alternate;
}

.surprise-content h2 {
  font-size: 30px;
  margin-bottom: 25px;
}

.love-message-card {
  max-width: 650px;
  margin: 25px auto;
  padding: 30px;
  background: rgba(255,255,255,.1);
  border: 1px solid rgba(255,255,255,.2);
  border-radius: 20px;
  backdrop-filter: blur(15px);
}

.love-message-card p {
  font-size: 17px;
  line-height: 1.9;
  color: #ffe4ef;
}

/* GALLERY */

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(180px,1fr));
  gap: 20px;
  margin: 35px 0;
}

.gallery img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 18px;
  border: 2px solid rgba(255,255,255,.2);
  transition: .4s;
}

.gallery img:hover {
  transform: scale(1.04);
}

/* ADMIN DASHBOARD */

.admin-card {
  width: 100%;
  max-width: 650px;
  text-align: center;
  padding: 40px;
  border-radius: 25px;
  background: rgba(255,255,255,.1);
  backdrop-filter: blur(18px);
}

.admin-card h1 {
  margin-bottom: 15px;
}

.admin-card p {
  color: #e9cce0;
  margin-bottom: 25px;
}

.admin-menu {
  display: grid;
  gap: 15px;
  margin: 25px 0;
}

.admin-menu button {
  width: 100%;
}

/* FLOATING BACKGROUND */

.hearts-background {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

/* ANIMATIONS */

@keyframes heartbeat {
  0%,100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

@keyframes envelopeFloat {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

@keyframes fireworksGlow {
  from { filter: drop-shadow(0 0 5px #ff5c9a); }
  to { filter: drop-shadow(0 0 25px #ffd166); }
}

@keyframes cardAppear {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* MOBILE RESPONSIVE */

@media(max-width:600px) {

  .screen {
    padding: 15px;
  }

  .login-card {
    padding: 35px 22px;
  }

  .login-card h1 {
    font-size: 25px;
  }

  .envelope-card h1 {
    font-size: 24px;
  }

  .love-message-card {
    padding: 22px;
  }

  .love-message-card p {
    font-size: 15px;
  }

  .admin-card {
    padding: 25px 18px;
  }

}
