let polishRules = [
  ["i have no idea what i'm doing", "I'm embracing ambiguity"],
  ["no idea what i'm doing", "embracing ambiguity"],
  ["miss home", "stay connected to my roots"],
  ["burnt out", "deeply invested"],
  ["burned out", "deeply invested"],
  ["no sleep", "maximized hours"],
  ["exhausted", "running at full capacity"],
  ["tired", "energized by a full plate"],
  ["failed", "pivoted on"],
  ["midterm", "mid-cycle evaluation"],
  ["exam", "assessment milestone"],
  ["stressed", "highly engaged"],
  ["anxious", "eager"],
  ["scared", "excited"],
  ["i'm sad", "I'm reflective"],
  ["so sad", "so reflective"],
  ["lonely", "independent"],
  ["homesick", "globally minded"],
  ["behind", "strategically prioritizing"],
  ["procrastinating", "incubating ideas"],
  ["confused", "curious"],
  ["i'm broke", "I'm resource-conscious"],
  ["cried", "processed"],
  ["rejected", "redirected"],
  ["bored", "ready for the next challenge"],
  ["coffee", "fuel"],
  ["everything", "every opportunity"]
];

let liModal = document.getElementById("liModal");
let liText = document.getElementById("liText");
let liPolished = document.getElementById("liPolished");
let liFeed = document.getElementById("liFeed");
let liTypeTimer = null;

function polish(raw) {
  let text = raw.toLowerCase();
  if (text.trim() === "") return "";

  text = text.replaceAll("&", "&amp;");
  text = text.replaceAll("<", "&lt;");
  text = text.replaceAll(">", "&gt;");
  text = text.replaceAll("’", "'");

  for (let i = 0; i < polishRules.length; i++) {
    text = text.replaceAll(polishRules[i][0], "<mark>" + polishRules[i][1] + "</mark>");
  }
  text = text.replaceAll("i'm ", "I'm ");
  text = text.replaceAll(" i ", " I ");
  if (text.slice(0, 2) === "i ") text = "I " + text.slice(2);

  let last = text.charAt(text.length - 1);
  if (last !== "." && last !== "!" && last !== "?") text = text + ".";

  return "Thrilled to share: " + text + " Grateful for the journey. 🚀<br><span class=\"li-tags\">#GrowthMindset #Resilience #OpenToWork</span>";
}

function updatePolish() {
  let result = polish(liText.value);
  if (result === "") {
    liPolished.innerHTML = '<span class="empty">Start typing. AI will make it sound professional.</span>';
  } else {
    liPolished.innerHTML = result;
  }
}

function typeInto(sentence) {
  clearInterval(liTypeTimer);
  liText.value = "";
  let i = 0;
  liTypeTimer = setInterval(function () {
    i++;
    liText.value = sentence.slice(0, i);
    updatePolish();
    if (i >= sentence.length) clearInterval(liTypeTimer);
  }, 38);
}

function openLiModal() {
  liModal.className = "li-modal open";
  updatePolish();
  liText.focus();
}

function closeLiModal() {
  clearInterval(liTypeTimer);
  liModal.className = "li-modal";
}

function postToFeed() {
  let result = polish(liText.value);
  if (result === "") return;
  let post = `<article class="li-card li-post new">
      <div class="li-post-head"><img src="images/avatar.jpg" alt=""><div><b>Laksa Fadhil Yansen</b> <span class="li-you">• You</span><p>CS, Statistics &amp; CCIT</p><p>Now • <svg class="li-globe"><use href="#i-globe"/></svg></p></div></div>
      <p class="li-post-body">${result}</p>
      <div class="li-reacts"><span class="li-rx"><i class="a"></i><i class="b"></i><i class="c"></i></span>Nadia Rahma, Rafi Pratama and 3 recruiters<span class="li-rx-right">Celebrated</span></div>
      <div class="li-actions"><span><svg><use href="#i-thumb"/></svg>Like</span><span><svg><use href="#i-comment"/></svg>Comment</span><span><svg><use href="#i-repost"/></svg>Repost</span><span><svg><use href="#i-send"/></svg>Send</span></div>
    </article>`;
  liFeed.innerHTML = post + liFeed.innerHTML;
  document.getElementById("liCenter").scrollTop = 0;
  liText.value = "";
  closeLiModal();
}

function linkedinInit() {
  document.getElementById("liStart").addEventListener("click", openLiModal);
  document.getElementById("liClose").addEventListener("click", closeLiModal);
  document.getElementById("liPost").addEventListener("click", postToFeed);
  liText.addEventListener("keyup", updatePolish);

  let chips = document.getElementsByClassName("li-chip");
  for (let i = 0; i < chips.length; i++) {
    chips[i].addEventListener("click", function () {
      typeInto(chips[i].innerHTML);
    });
  }
}

function linkedinEnter() {
  setTimeout(function () {
    if (focused === "linkedin") openLiModal();
  }, 900);
}

function linkedinLeave() {
  closeLiModal();
}
