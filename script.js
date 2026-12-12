// =========================================
// HAPPY 12|12 - ALI × TOTA
// JAVASCRIPT
// =========================================

// =========================================
// 01 - ELEMENTS
// =========================================

const loginScreen = document.getElementById("loginScreen");
const mainWebsite = document.getElementById("mainWebsite");

const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");
const loginError = document.getElementById("loginError");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");

const particlesContainer = document.getElementById("particles");
const heartsContainer = document.getElementById("floatingHearts");
const petalsContainer = document.getElementById("rosePetals");

const backToTop = document.getElementById("backToTop");

// =========================================
// 02 - PASSWORD
// =========================================

// غير كلمة المرور من هنا

const correctPassword = "♡•𝑙𝑜𝑣𝑒•♡";

// =========================================
// 03 - SHOW / HIDE PASSWORD
// =========================================

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";

  togglePassword.innerHTML = isPassword
    ? '<i class="fa-solid fa-eye-slash"></i>'
    : '<i class="fa-solid fa-eye"></i>';
});

// =========================================
// 04 - LOGIN SYSTEM
// =========================================

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const enteredPassword = passwordInput.value.trim();

  if (enteredPassword === correctPassword) {
    loginError.textContent = "";

    loginScreen.style.display = "none";

    mainWebsite.hidden = false;

    document.body.style.overflow = "auto";

    playMusic();

    createParticles();
    createHearts();
    createPetals();

    startTyping();
    createCelebration();
  } else {
    loginError.textContent = "كلمة المرور غير صحيحة، حاولي مرة أخرى ❤️";

    passwordInput.value = "";

    passwordInput.focus();
  }
});

// =========================================
// 05 - MUSIC
// =========================================

function playMusic() {
  backgroundMusic.volume = 0.4;

  backgroundMusic
    .play()
    .then(() => {
      updateMusicIcon(true);
    })
    .catch(() => {
      updateMusicIcon(false);
    });
}

// تحديث الأيقونة

function updateMusicIcon(isPlaying) {
  musicBtn.innerHTML = isPlaying
    ? '<i class="fa-solid fa-volume-high"></i>'
    : '<i class="fa-solid fa-volume-xmark"></i>';
}

// تشغيل وإيقاف الموسيقى

musicBtn.addEventListener("click", () => {
  if (backgroundMusic.paused) {
    playMusic();
  } else {
    backgroundMusic.pause();

    updateMusicIcon(false);
  }
});

// =========================================
// 06 - CREATE PARTICLES
// =========================================

function createParticles() {
  particlesContainer.innerHTML = "";

  for (let i = 0; i < 65; i++) {
    const particle = document.createElement("span");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration = Math.random() * 10 + 7 + "s";

    particle.style.animationDelay = Math.random() * 10 + "s";

    particle.style.opacity = Math.random();

    particlesContainer.appendChild(particle);
  }
}

// =========================================
// 07 - CREATE FLOATING HEARTS
// =========================================

function createHearts() {
  heartsContainer.innerHTML = "";

  const hearts = ["♥", "♡", "❤"];

  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = Math.random() * 18 + 12 + "px";

    heart.style.animationDuration = Math.random() * 12 + 8 + "s";

    heart.style.animationDelay = Math.random() * 10 + "s";

    heartsContainer.appendChild(heart);
  }
}

// =========================================
// 08 - CREATE ROSE PETALS
// =========================================

function createPetals() {
  petalsContainer.innerHTML = "";

  for (let i = 0; i < 18; i++) {
    const petal = document.createElement("span");

    petal.classList.add("petal");

    petal.style.left = Math.random() * 100 + "%";

    petal.style.animationDuration = Math.random() * 10 + 8 + "s";

    petal.style.animationDelay = Math.random() * 10 + "s";

    petal.style.opacity = Math.random() * 0.5 + 0.2;

    petalsContainer.appendChild(petal);
  }
}

// =========================================
// 09 - BACK TO TOP
// =========================================

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
});

// =========================================
// 10 - INITIAL SETTINGS
// =========================================

document.body.style.overflow = "hidden";

mainWebsite.hidden = true;

loginScreen.style.display = "flex";

// =========================================
// END
// =========================================

// =========================================
// 11 - COUNTDOWN TIMER
// =========================================

const countdown = document.getElementById("countdown");

const countDays = document.getElementById("countDays");
const countHours = document.getElementById("countHours");
const countMinutes = document.getElementById("countMinutes");
const countSeconds = document.getElementById("countSeconds");

// نهاية يوم 12 ديسمبر 2026
const targetDate = new Date(2026, 11, 13, 0, 0, 0).getTime();

function updateCountdown() {
  if (
    !countdown ||
    !countDays ||
    !countHours ||
    !countMinutes ||
    !countSeconds
  ) {
    return;
  }

  const difference = targetDate - Date.now();

  // إخفاء العداد عند انتهاء الوقت
  if (difference <= 0) {
    countdown.style.display = "none";
    clearInterval(countdownInterval);
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  countDays.textContent = String(days).padStart(2, "0");
  countHours.textContent = String(hours).padStart(2, "0");
  countMinutes.textContent = String(minutes).padStart(2, "0");
  countSeconds.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();

const countdownInterval = setInterval(updateCountdown, 1000);

// =========================================
// 12 - TYPING EFFECT
// =========================================

const typingText = document.getElementById("typingText");

const message = `في يوم زي النهارده 12|12，
حبيت أعملك حاجة مختلفة تفضل ذكرى جميلة بينا.
أتمنى كل أيامك تكون مليانة فرحة وراحة بال，
وتفضلي دايمًا عندك أسباب كتير تبتسمي.
كل سنة وإنتِ بخير يا توتا ❀`;

let typingIndex = 0;

let typingStarted = false;

function startTyping() {
  if (typingStarted) return;

  typingStarted = true;

  function type() {
    if (typingIndex < message.length) {
      typingText.textContent += message.charAt(typingIndex);

      typingIndex++;

      setTimeout(type, 65);
    }
  }

  type();
}

// =========================================
// 13 - SURPRISE BUTTON
// =========================================

const surpriseBtn = document.getElementById("surpriseBtn");

const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", () => {
  surpriseMessage.classList.toggle("show");

  const isOpen = surpriseMessage.classList.contains("show");

  surpriseBtn.querySelector("span").textContent = isOpen
    ? "إخفاء المفاجأة"
    : "اكتشفي المفاجأة";

  if (isOpen) {
    createCelebration();
  }
});

// =========================================
// 14 - CELEBRATION EFFECT
// =========================================

function createCelebration() {
  const celebration = document.getElementById("celebration");

  celebration.innerHTML = "";

  const symbols = ["♥", "❤", "♡", "✦", "✧"];

  for (let i = 0; i < 35; i++) {
    const item = document.createElement("span");

    item.className = "celebration-heart";

    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    item.style.setProperty("--x", (Math.random() - 0.5) * 600 + "px");

    item.style.setProperty("--y", (Math.random() - 0.5) * 600 + "px");

    item.style.animationDelay = Math.random() * 0.5 + "s";

    celebration.appendChild(item);
  }

  setTimeout(() => {
    celebration.innerHTML = "";
  }, 2500);
}

// =========================================
// 15 - START EFFECTS AFTER LOGIN
// =========================================
