// ==========================
// DAILY QUOTE SYSTEM
// ==========================

const quotes = [
  "Kumusta ka today? Kahit pagod ka, valid yan 😺",
  "Hindi mo kailangang maging okay palagi 💙",
  "One step at a time lang, kaya mo yan 😿✨",
  "Magpahinga ka rin, hindi ka robot 🤖",
  "Proud ako sayo kahit di mo pa feel 😺",
  "Okay lang umiyak, healing yan 🌧️",
  "Bukas ulit, laban ulit 💪😺"
];

const today = new Date().toDateString();
let saved = JSON.parse(localStorage.getItem("dailyQuote"));

let quote = saved && saved.date === today
  ? saved.quote
  : quotes[Math.floor(Math.random() * quotes.length)];

localStorage.setItem("dailyQuote", JSON.stringify({
  date: today,
  quote
}));

// ==========================
// TYPEWRITER EFFECT
// ==========================

function typeWriter(text, i = 0) {
  if (i < text.length) {
    document.getElementById("message").innerHTML += text.charAt(i);
    setTimeout(() => typeWriter(text, i + 1), 40);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  typeWriter(quote);
});

// ==========================
// CAT RESPONSES
// ==========================

function reply(type) {
  const cat = document.getElementById("cat");
  const message = document.getElementById("message");

  message.innerHTML = "";

  if (type === "ok") {
    cat.src = "https://media.giphy.com/media/mlvseq9yvZhba/giphy.gif";
    typeWriter("Yay! Stay happy 😺✨");
  }

  if (type === "sad") {
    cat.src = "https://media.giphy.com/media/9J7tdYltWyXIY/giphy.gif";
    typeWriter("Okay lang yan... pahinga ka muna 😿💙");
  }

  if (type === "confused") {
    cat.src = "https://media.giphy.com/media/13borq7Zo2kulO/giphy.gif";
    typeWriter("Hala ano yan 🤡 basta kaya mo yan!");
  }
}

// ==========================
// AUTO PLAY MUSIC FIX
// ==========================

window.addEventListener("click", () => {
  document.getElementById("bgmusic").play();
});