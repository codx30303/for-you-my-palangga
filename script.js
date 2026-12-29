const $ = (id) => document.getElementById(id);
const scenes = ["kissScene", "complimentScene", "poemScene", "blueScene", "endScene"];
function showScene(id) {
  scenes.forEach(name => $(name).classList.toggle("active", name === id));
}

const poem = `I don't need a perfect world,\nI don't need a perfect day.\nI just need you by my side,\nAnd I'll be happy anyway.\n\nI love your smile, I love your eyes,\nI love the way you make me smile.\nEven when we're miles apart,\nYou're always close inside my heart.\n\nAnd if someday things get hard,\nI'll still choose you, near or far.\nThrough every laugh and every tear,\nI'll be happy as long as you're here.\n\nBecause love isn't about being perfect,\nOr having everything go right.\nIt's about choosing one another,\nAnd staying through the darkest nights.`;

const explanation = `I chose these words because I wanted something simple, something that doesn't need complicated words just to explain how I feel about you.\n\nFor me, love isn't about having a perfect relationship or always having happy days. It's about having someone you genuinely want to share your life with. Someone whose smile can make your day better, someone you think about even when they're not around and someone you still choose even when things aren't always easy.\n\nAnd that's what I want you to understand, palangga. I don't need everything to be perfect between us. I know we have our own differences, our own responsibilities and sometimes there will be days when things don't go exactly as we want. Malayo man tayo sa isa't isa and I know that distance isn't always easy, but it doesn't change how much you mean to me.\n\nI want to be someone who makes you feel loved, appreciated and understood. Someone you can laugh with, be silly with and even share your bad days with. You don't always have to be happy around me and you don't have to pretend to be okay when you're not. I want to know every version of you, not just the happy and pretty ones.\n\nAnd if there's one thing I hope you remember from this poem, it's that you don't have to be perfect to be loved. You are already more than enough, exactly as you are.\n\nI love you. Always My Palangga ♡`;

const compliments = [
  "You're beautiful, baby.", "You are so loved.", "My favorite person ♡", "You're precious.",
  "Ang ganda-ganda mo!", "You make my days better.", "You're one of a kind.", "I'm proud of you.",
  "You deserve the softest love.", "You're my sunshine.", "Your smile is everything.", "You're amazing.",
  "Palangga kaayo tika.", "You're worth every effort.", "You are more than enough.", "Stay pretty, my girl.",
  "You're a blessing.", "I adore your kulit side.", "Bantot mo, baby. HAHAHA!", "Mahal na mahal kita.",
  "Gwapa kaayo ka, uy!", "You make my heart happy.", "You're someone's favorite girl. Mine.",
  "You are magic in human form.", "Ayaw kalimot nga love kaayo tika.","Palangga ko","lablab","I love you"
];

function addCompliment() {
  const field = $("complimentField");
  const item = document.createElement("span");
  const fromLeft = Math.random() > .5;
  item.className = `compliment ${fromLeft ? "from-left" : "from-right"}`;
  item.textContent = compliments[Math.floor(Math.random() * compliments.length)];
  const top = 7 + Math.random() * 82;
  const duration = 13 + Math.random() * 6;
  item.style.top = `${top}%`;
  item.style.fontSize = `${1.05 + Math.random() * 1.35}rem`;
  item.style.setProperty("--duration", `${duration}s`);
  field.appendChild(item);
  window.setTimeout(() => item.remove(), duration * 1000 + 300);
}

function startCompliments() {
  showScene("complimentScene");
  for (let i = 0; i < 7; i++) window.setTimeout(addCompliment, i * 450);
  const interval = window.setInterval(addCompliment, 1250);
  window.setTimeout(() => {
    window.clearInterval(interval);
    $("penButton").classList.add("ready");
  }, 17000);
}

// Blank opening, then the kiss approaches the viewer before the next scene.
window.setTimeout(() => {
  $("bigKiss").classList.add("kissing");
}, 100);
window.setTimeout(startCompliments, 5400);

$("penButton").addEventListener("click", () => {
  $("penButton").disabled = true;
  const scare = $("jumpscare");
  scare.classList.add("show");
  scare.setAttribute("aria-hidden", "false");
  window.setTimeout(() => {
    scare.classList.remove("show");
    scare.setAttribute("aria-hidden", "true");
    showScene("poemScene");
    let completed = 0;
    const finishedOne = () => {
      completed++;
      if (completed === 2) $("toBlueButton").classList.remove("hidden");
    };
    typeText($("poemText"), poem, 24, finishedOne);
    typeText($("explanationText"), explanation, 19, finishedOne);
  }, 1900);
});

function typeText(element, text, speed, done) {
  element.textContent = "";
  let i = 0;
  const timer = window.setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      window.clearInterval(timer);
      if (done) done();
    }
  }, speed);
}

$("toBlueButton").addEventListener("click", () => {
  showScene("blueScene");
  launchCelebration();
});

function launchCelebration() {
  const layer = $("celebrationLayer");
  const party = ["🎈", "🎈", "🎊", "✨", "💙", "♡", "You're beautiful", "I love you", "Palangga", "Bantot mo!", "You're loved", "Gwapa ka!"];
  function floatOne() {
    const el = document.createElement("span");
    el.className = "float-party";
    el.textContent = party[Math.floor(Math.random() * party.length)];
    el.style.left = `${Math.random() * 96}%`;
    el.style.fontSize = `${.9 + Math.random() * 1.5}rem`;
    const duration = 10 + Math.random() * 9;
    el.style.setProperty("--float-time", `${duration}s`);
    el.style.setProperty("--sway", `${-90 + Math.random() * 180}px`);
    layer.appendChild(el);
    window.setTimeout(() => el.remove(), duration * 1000 + 200);
  }
  for (let i = 0; i < 24; i++) window.setTimeout(floatOne, i * 180);
  window.setInterval(floatOne, 520);
}

function openNote(which) {
  const isPoem = which === "poem";
  $("modalTitle").textContent = isPoem ? "A Simple Poem About Love" : "What This Poem Means to Me";
  $("modalContent").textContent = isPoem ? poem : explanation;
  $("noteModal").classList.add("show");
  $("noteModal").setAttribute("aria-hidden", "false");
}
document.querySelectorAll("[data-note]").forEach(button => button.addEventListener("click", () => openNote(button.dataset.note)));
function closeNote() {
  $("noteModal").classList.remove("show");
  $("noteModal").setAttribute("aria-hidden", "true");
}
$("closeModal").addEventListener("click", closeNote);
$("noteModal").addEventListener("click", event => { if (event.target === $("noteModal")) closeNote(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeNote(); });

let endStarted = false;
function startEnd() {
  if (endStarted) return;
  endStarted = true;
  showScene("endScene");
  const field = $("loveFlood");
  const messages = ["I LOVE YOU", "I love you, palangga", "Mahal na mahal kita", "I LOVE YOU ♡", "Love you always", "Palangga kaayo tika","love you"];
  function floodWord() {
    const word = document.createElement("span");
    word.className = "love-word";
    word.textContent = messages[Math.floor(Math.random() * messages.length)];
    word.style.left = `${Math.random() * 88}%`;
    word.style.top = `${Math.random() * 88}%`;
    word.style.fontSize = `${1 + Math.random() * 2.3}rem`;
    if (Math.random() > .72) word.classList.add("big");
    field.appendChild(word);
    window.setTimeout(() => word.remove(), 9300);
  }
  for (let i = 0; i < 35; i++) window.setTimeout(floodWord, i * 120);
  window.setInterval(floodWord, 220);
}

$("bouquetLink").addEventListener("click", () => {
  // The bouquet opens in a new tab; the original birthday page becomes the final scene.
  window.setTimeout(startEnd, 900);
});
$("stayButton").addEventListener("click", startEnd);

// If she returns to this tab after viewing the bouquet, keep the final surprise going.
window.addEventListener("pageshow", () => {
  if (sessionStorage.getItem("birthdayBouquetVisited") === "yes") startEnd();
});
$("bouquetLink").addEventListener("click", () => sessionStorage.setItem("birthdayBouquetVisited", "yes"));
