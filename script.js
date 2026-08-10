const music = document.getElementById("bgMusic");
const button = document.querySelector(".music-btn");
const intro = document.getElementById("intro");
const hero = document.getElementById("hero");
const envelopeSection = document.getElementById("envelopeSection");
const letterSection = document.getElementById("letterSection");
const heading = document.getElementById("typewriter");
function unlockWebsite() {
    const input = document.getElementById("sitePassword");
    const lock = document.getElementById("siteLock");
    const error = document.getElementById("passwordError");

    if (input.value.trim() === "chikku1108") {
        websiteUnlocked = true;

        error.innerText = "Unlocked ❤️";

        lock.classList.add("hide");

        setTimeout(() => {
            lock.style.display = "none";
        }, 700);

    } else {
        error.innerText = "Wrong password 🤭";
        input.value = "";
        input.focus();
    }
}
let websiteUnlocked = false;
let isPlaying = false;
let text = "Hey Chikku...";
let i = 0;

function typeWriter() {
  if (i < text.length) {
    heading.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 150);
  }
}

window.addEventListener("load", typeWriter);

intro.addEventListener("click", function () {

    if (!websiteUnlocked) return;

    music.play().catch(() => {});

    isPlaying = true;

    intro.classList.add("hidden");
    hero.classList.remove("hidden");
});

function toggleMusic() {
  if (music.paused) {
    music.play();
    isPlaying = true;
    button.innerHTML = "⏸";
  } else {
    music.pause();
    isPlaying = false;
    button.innerHTML = "🎵";
  }
}

function showEnvelope() {
  hero.classList.add("hidden");
  envelopeSection.classList.remove("hidden");
}

function showLetter() {
  const envelope = document.querySelector(".envelope");

  envelope.classList.add("open-envelope");

  setTimeout(function () {
    envelopeSection.classList.add("hidden");
    letterSection.classList.remove("hidden");

    typeLetter();
  }, 900);
}

let letterMessage =
  "Before I wish you Happy Birthday, I just want to say that you are really special to me. This little website is made with so much love, just to make you smile. Every moment with you feels like a tiny memory I want to keep forever.";

let letterIndex = 0;

function typeLetter() {
  const letterText = document.getElementById("letterText");
  letterText.innerHTML = "";
  letterIndex = 0;

  function write() {
    if (letterIndex < letterMessage.length) {
      letterText.innerHTML += letterMessage.charAt(letterIndex);
      letterIndex++;
      setTimeout(write, 45);
    }
  }

  write();
}
let moonClicks = 0;

function checkMoonClick(){

    moonClicks++;

    if(moonClicks==5){

        alert("🌙 Secret page coming soon... ❤️");

        moonClicks=0;

    }

}
const memorySection = document.getElementById("memorySection");

function showMemory(){

    letterSection.classList.add("hidden");

    memorySection.classList.remove("hidden");

}
const popup = document.getElementById("photoPopup");
const popupImg = document.getElementById("popupImg");
const popupText = document.getElementById("popupText");

document.querySelectorAll(".polaroid").forEach(function(card){
  card.addEventListener("click", function(){
    let img = card.querySelector("img").src;
    let text = card.querySelector("p").innerText;

    popupImg.src = img;
    typeCaption(text);
    popup.classList.remove("hidden");
  });
});

function closePhoto(){
  popup.classList.add("hidden");
}
function typeCaption(text){
  popupText.innerHTML = "";

  let i = 0;

  function write(){
    if(i < text.length){
      popupText.innerHTML += text.charAt(i);
      i++;
      setTimeout(write, 55);
    }
  }

  write();
}
const starrySection = document.getElementById("starrySection");

function showStarry(){
  memorySection.classList.add("hidden");
  starrySection.classList.remove("hidden");
}

function showStarMessage(message){
  const box = document.getElementById("starMessage");
  box.innerText = message;
}
const scratchSection = document.getElementById("scratchSection");
const scratchCanvas = document.getElementById("scratchCanvas");
const scratchNextBtn = document.getElementById("scratchNextBtn");

function showScratch(){
  starrySection.classList.add("hidden");
  scratchSection.classList.remove("hidden");

  setTimeout(initScratchCard, 100);
}

function initScratchCard(){
  const ctx = scratchCanvas.getContext("2d");
  const rect = scratchCanvas.getBoundingClientRect();

  scratchCanvas.width = rect.width;
  scratchCanvas.height = rect.height;

  const gradient = ctx.createLinearGradient(0, 0, scratchCanvas.width, scratchCanvas.height);
gradient.addColorStop(0, "#f7d8ff");
gradient.addColorStop(0.45, "#c9b6ff");
gradient.addColorStop(1, "#ff9fd8");

ctx.fillStyle = gradient;
ctx.fillRect(0, 0, scratchCanvas.width, scratchCanvas.height);

ctx.fillStyle = "rgba(255,255,255,0.25)";
for(let j = 0; j < 45; j++){
  let x = Math.random() * scratchCanvas.width;
  let y = Math.random() * scratchCanvas.height;
  ctx.beginPath();
  ctx.arc(x, y, Math.random() * 2 + 1, 0, Math.PI * 2);
  ctx.fill();
}

ctx.fillStyle = "#ffffff";
ctx.font = "bold 34px Poppins";
ctx.textAlign = "center";
ctx.fillText("A Little Secret 💌", scratchCanvas.width / 2, scratchCanvas.height / 2 - 25);

ctx.font = "600 24px Poppins";
ctx.fillText("Scratch Me ✨", scratchCanvas.width / 2, scratchCanvas.height / 2 + 25);

  let isDrawing = false;

  function scratch(x, y){
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();
  }

  scratchCanvas.onmousedown = function(e){
    isDrawing = true;
    scratch(e.offsetX, e.offsetY);
  };

  scratchCanvas.onmousemove = function(e){
    if(isDrawing){
      scratch(e.offsetX, e.offsetY);
    }
  };

 scratchCanvas.onmouseup = function(){

    isDrawing = false;

    document.querySelector(".scratch-message").style.opacity = "1";

    scratchNextBtn.classList.remove("hidden");

}

  scratchCanvas.onmouseleave = function(){
    isDrawing = false;
  };
}
const reasonsSection = document.getElementById("reasonsSection");
const reasonText = document.getElementById("reasonText");
const pageCount = document.getElementById("pageCount");
const notePage = document.getElementById("notePage");

const reasons = [
  {
    text: "You always make me feel safe, even when I act childish. ❤️",
    img: "images/memory4.jpg",
    caption: "My comfort person ❤️"
  },
  {
    text: "You never gave up on me, even after my mood swings and silly arguments. 🥺",
    img: "images/memory5.jpg",
    caption: "You stayed. Always. ✨"
  },
  {
    text: "You listen to me with patience, even when I don’t make sense. 🌙",
    img: "images/memory6.jpg",
    caption: "My safe place 🌙"
  },
  {
    text: "You treat my crazy demands like they matter, and that means a lot to me. 💖",
    img: "images/memory7.jpg",
    caption: "My favourite human 📸"
  },
  {
    text: "You never made me feel like I was too much. You simply stayed. ❤️",
    img: "images/memory8.jpg",
    caption: "Thank you for staying ❤️"
  },
  {
    text: "Because it’s you… and somehow that is enough reason for everything. ✨",
    img: "images/memory9.jpg",
    caption: "It will always be you ✨"
  }
];

let reasonIndex = 0;

function showReasons(){
  scratchSection.classList.add("hidden");
  reasonsSection.classList.remove("hidden");

  reasonIndex = 0;

  reasonText.innerText = reasons[0].text;
  document.getElementById("reasonImg").src = reasons[0].img;
  document.getElementById("reasonCaption").innerText = reasons[0].caption;
  pageCount.innerText = `Page 1 / ${reasons.length}`;
}
function nextReason(){

    reasonIndex++;

    if(reasonIndex >= reasons.length){

    reasonsSection.classList.add("hidden");
    notesSection.classList.remove("hidden");

    reasonIndex = 0;
    return;
}

    notePage.style.animation = "none";
    void notePage.offsetWidth;
    notePage.style.animation = "pageTurn .6s ease";

    reasonText.innerText = reasons[reasonIndex].text;

    document.getElementById("reasonImg").src = reasons[reasonIndex].img;

    document.getElementById("reasonCaption").innerText = reasons[reasonIndex].caption;

    pageCount.innerText = `Page ${reasonIndex + 1} / ${reasons.length}`;

}
  const notesSection = document.getElementById("notesSection");

function flipNote(card){
  card.classList.toggle("flipped");
}
/* =========================================
   SECRET MESSAGE PUZZLE
========================================= */

function showPuzzlePage() {

    // Hide Five Little Notes page
    const notesSection =
        document.getElementById("notesSection");

    if (notesSection) {

        notesSection.classList.add("hidden");

    }


    // Show Secret Message page
    const puzzlePage =
        document.getElementById("puzzlePage");

    if (puzzlePage) {

        puzzlePage.classList.remove("hidden");

    }

}


/* DECODE MESSAGE */

function decodeMessage() {

    const input =
        document.getElementById("secretAnswer");

    const answer =
        input.value
        .trim()
        .toLowerCase();


    const wrongMessage =
        document.getElementById("wrongMessage");

    const successMessage =
        document.getElementById("successMessage");

    const fortuneBtn =
        document.getElementById("fortuneBtn");


    // Correct answer
    const correctAnswer =
        "i am always proud of you";


    if (answer === correctAnswer) {

        // Remove wrong message
        wrongMessage.innerText = "";


        // Show success
        successMessage.classList.remove("hidden");


        // Show next button
        fortuneBtn.classList.remove("hidden");


        // Disable input
        input.disabled = true;


        // Change button
        document.querySelector(".decode-btn").innerText =
            "Message Unlocked 🔓";


        // Scroll to message
        successMessage.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });


    } else {

        wrongMessage.innerText =
            "Not quite... try decoding the numbers again. 🔐";

    }

}
function showPuzzlePage() {
    const notesSection = document.getElementById("notesSection");
    const puzzlePage = document.getElementById("puzzlePage");

    if (notesSection) {
        notesSection.classList.add("hidden");
    }

    if (puzzlePage) {
        puzzlePage.classList.remove("hidden");
    }
}
/* =========================================================
   🌙 WISH PAGE
========================================================= */

function showWishPage() {

    const puzzlePage =
        document.getElementById("puzzlePage");

    const wishPage =
        document.getElementById("wishPage");


    /* Hide puzzle */

    if (puzzlePage) {
        puzzlePage.classList.add("hidden");
    }


    /* Show wish page */

    if (wishPage) {
        wishPage.classList.remove("hidden");
    }


    /* Reset page */

    const inputContent =
        document.getElementById("wishInputContent");

    const smoke =
        document.getElementById("wishSmoke");

    const messages =
        document.getElementById("wishMessages");

    const cakeButton =
        document.getElementById("wishCakeBtn");


    if (inputContent) {
        inputContent.classList.remove("hide-wish");
    }

    if (smoke) {
        smoke.classList.remove("active");
    }

    if (messages) {
        messages.classList.remove("show");
    }

    if (cakeButton) {
        cakeButton.classList.add("hidden");
    }


    window.scrollTo(0, 0);
}


/* =========================================================
   ✨ SEND WISH
========================================================= */

function sendWish() {

    const wishInput =
        document.getElementById("wishInput");

    const inputContent =
        document.getElementById("wishInputContent");

    const smoke =
        document.getElementById("wishSmoke");

    const messages =
        document.getElementById("wishMessages");

    const cakeButton =
        document.getElementById("wishCakeBtn");


    if (!wishInput) {
        return;
    }


    const wish =
        wishInput.value.trim();


    /* Don't allow empty wish */

    if (wish === "") {

        wishInput.focus();

        wishInput.style.boxShadow =
            "0 0 30px rgba(220,160,255,.7)";

        setTimeout(function () {

            wishInput.style.boxShadow = "";

        }, 800);

        return;
    }


    /* Save wish */

    localStorage.setItem(
        "birthdayWish",
        wish
    );


    /* Hide input */

    if (inputContent) {

        inputContent.classList.add(
            "hide-wish"
        );

    }


    /* Start smoke */

    setTimeout(function () {

        if (smoke) {
            smoke.classList.add("active");
        }

    }, 600);


    /* Show messages */

    setTimeout(function () {

        if (messages) {
            messages.classList.add("show");
        }

    }, 4200);


    /* Show cake button */

    setTimeout(function () {

        if (cakeButton) {

            cakeButton.classList.remove(
                "hidden"
            );

        }

    }, 8500);

}

/* =====================================================
   🎂 FINAL PINTEREST CAKE PAGE
   ===================================================== */

function showCakePage() {

    const wishPage =
        document.getElementById("wishPage");

    const cakePage =
        document.getElementById("cakePage");

    if (!cakePage) {
        console.log("❌ cakePage not found");
        return;
    }

    // Hide wish page
    if (wishPage) {
        wishPage.classList.add("hidden");
    }

    // Show cake page
    cakePage.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Reset everything
    resetCake();

    // Start countdown
    setTimeout(() => {
        startCakeCountdown();
    }, 700);
}


/* =====================================================
   RESET
   ===================================================== */

function resetCake() {

    const cakePage =
        document.getElementById("cakePage");

    const countdown =
        document.getElementById("cakeCountdown");

    const finalMessage =
        document.getElementById("cakeFinalMessage");

    const starBurst =
        document.getElementById("starBurst");

    const blowMessage =
        document.getElementById("blowMessage");


    if (cakePage) {
        cakePage.classList.remove("candles-off");
    }

    if (countdown) {

        countdown.style.display = "flex";

        countdown.textContent = "3";
    }

    if (finalMessage) {

        finalMessage.classList.add("hidden");

        finalMessage.classList.remove("show");
    }

    if (starBurst) {

        starBurst.classList.remove("active");
    }

    if (blowMessage) {

        blowMessage.style.opacity = "0";
    }
}


/* =====================================================
   ⏳ COUNTDOWN
   ===================================================== */

function startCakeCountdown() {

    const countdown =
        document.getElementById("cakeCountdown");

    const cakePage =
        document.getElementById("cakePage");

    const blowMessage =
        document.getElementById("blowMessage");


    if (!countdown || !cakePage) {

        console.log("❌ Cake elements missing");

        return;
    }


    let number = 3;

    countdown.textContent = number;


    const timer = setInterval(() => {

        number--;


        if (number > 0) {

            countdown.textContent = number;

        }

        else {

            clearInterval(timer);


            // 💨 Blow
            countdown.textContent = "💨";


            // Candles disappear
            cakePage.classList.add(
                "candles-off"
            );


            // Show blow message
            if (blowMessage) {

                blowMessage.style.opacity = "1";
            }


            // Hide countdown
            setTimeout(() => {

                countdown.style.display = "none";

            }, 700);


            // Start stars
            setTimeout(() => {

                showStarBurst();

            }, 900);


            // Open final letter
            setTimeout(() => {

                showFinalNewsletter();

            }, 2200);

        }

    }, 1200);
}


/* =====================================================
   ✨ STAR BURST
   ===================================================== */

function showStarBurst() {

    const starBurst =
        document.getElementById("starBurst");

    if (!starBurst) return;

    starBurst.classList.add("active");
}


/* =====================================================
   📰 FINAL NEWSLETTER
   ===================================================== */

function showFinalNewsletter() {

    const finalMessage =
        document.getElementById(
            "cakeFinalMessage"
        );

    const blowMessage =
        document.getElementById(
            "blowMessage"
        );


    if (!finalMessage) {

        console.log(
            "❌ cakeFinalMessage not found"
        );

        return;
    }


    // Hide blow text
    if (blowMessage) {

        blowMessage.style.opacity = "0";
    }


    // Show newsletter
    finalMessage.classList.remove(
        "hidden"
    );

    setTimeout(() => {

        finalMessage.classList.add(
            "show"
        );

        finalMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 100);
}