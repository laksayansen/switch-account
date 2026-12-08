let devices = [
  { id: "linkedin",  w: 1220, h: 860,  x: -0.55, y: 0.06, size: 0.40, tilt: -3, depth: 0.8, z: 2, mx: 0.0,  my: -0.48, msize: 0.17 },
  { id: "instagram", w: 417,  h: 876,  x: 0.02,  y: 0.1,  size: 0.60, tilt: 0,  depth: 1.2, z: 3, mx: -0.3, my: 0.2,   msize: 0.44 },
  { id: "x",         w: 860,  h: 1220, x: 0.57,  y: 0.1,  size: 0.62, tilt: 4,  depth: 0.6, z: 1, mx: 0.48, my: 0.42,  msize: 0.34 }
];

let themes = [
  { id: "space",     wave: "rgb(20 20 20 / 45%)",    rgb: 1, titleBg: "#1f8a3c", titleInk: "#ffe14d" },
  { id: "linkedin",  wave: "rgb(255 255 255 / 40%)", rgb: 1, titleBg: "#057642", titleInk: "#ffffff" },
  { id: "instagram", wave: "rgb(255 255 255 / 45%)", rgb: 1, titleBg: "#ffffff", titleInk: "#d62976" },
  { id: "x",         wave: "rgb(29 155 240 / 55%)",  rgb: 1, titleBg: "#1d9bf0", titleInk: "#ffffff" }
];

let stage = document.getElementById("stage");
let hint = document.getElementById("hint");
let siteTitle = document.getElementById("siteTitle");
let banner = document.getElementById("banner");
let alertBox = document.getElementById("alert");

let focused = "";   
let mouseX = 0;     
let mouseY = 0;     

function layout() {
  let W = window.innerWidth;
  let H = window.innerHeight;
  let small = W < 760;

  for (let i = 0; i < devices.length; i++) {
    let d = devices[i];
    let el = document.getElementById("dev-" + d.id);

    let x = d.x;
    let y = d.y;
    let size = d.size;
    if (small) {
      x = d.mx;
      y = d.my;
      size = d.msize;
    }

    let scale = size * H / d.h;
    if (scale * d.w > W * 0.9) scale = W * 0.9 / d.w;

    let px, py, rx, ry, rz, blur, split, opacity;

    if (focused === d.id) {
      let roomTop = 116;
      let roomBottom = 82;
      if (small) {
        roomTop = 78;
        roomBottom = 70;
      }
      scale = Math.min((H - roomTop - roomBottom) / d.h, 0.94 * W / d.w);
      px = 0;
      py = (roomTop - roomBottom) / 2;
      rx = 0; ry = 0; rz = 0;
      blur = 0; split = 0; opacity = 1;
      el.style.zIndex = 30;
    } else {
      if (focused !== "") {
        x = x * 1.45;
        y = y * 1.35;
        scale = scale * 0.75;
      }
      let r2 = x * x + y * y;               
      px = x * W / 2 + mouseX * 28 * d.depth;
      py = y * H / 2 + mouseY * 20 * d.depth;
      rx = -y * 14 - mouseY * 5;            
      ry = x * 22 + mouseX * 7;
      rz = d.tilt;
      scale = scale * (1 - 0.12 * r2);      
      blur = r2 * 1.3;
      split = 1.5 + r2 * 4;                 
      opacity = 1;
      if (focused !== "") {
        blur = blur + 3;
        opacity = 0.45;
      }
      el.style.zIndex = d.z;
    }

    el.style.transform = "translate(" + px + "px, " + py + "px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) rotate(" + rz + "deg) scale(" + scale + ")";
    el.style.opacity = opacity;
    if (split === 0) {
      el.style.filter = "none";
    } else {
      el.style.filter = "drop-shadow(" + (-split / scale) + "px 0 0 rgba(255, 0, 70, 0.55)) " +
                        "drop-shadow(" + (split / scale) + "px 0 0 rgba(0, 220, 255, 0.55)) " +
                        "blur(" + (blur / scale) + "px)";
    }

    let kind = "iphone";
    if (d.w === 1220) kind = "ipad-land";
    if (d.w === 860) kind = "ipad-port";
    if (focused === d.id) {
      el.className = "device " + kind + " focused";
    } else {
      el.className = "device " + kind;
    }
  }
}

function focusDevice(id) {
  if (focused === id) return;
  if (focused !== "") leaveApp(focused);
  focused = id;
  glitch();
  setTheme(id);
  layout();
  enterApp(id);
  banner.className = "ios-banner";
  if (window.innerWidth < 760) {
    hint.innerHTML = "Tap the home bar to go back";
  } else {
    hint.innerHTML = "Tap the home bar at the bottom of the screen (or press Esc) to go back";
  }
}

function goHome() {
  if (focused === "") return;
  leaveApp(focused);
  focused = "";
  glitch();
  setTheme("space");
  layout();
  hint.innerHTML = "Tap a screen to open it";
}

function enterApp(id) {
  if (id === "linkedin") linkedinEnter();
}

function leaveApp(id) {
  if (id === "linkedin") linkedinLeave();
  if (id === "instagram") igLeave();
}

function glitch() {
  stage.className = "glitch";
  setTimeout(function () {
    stage.className = "";
  }, 500);
}

function setTheme(id) {
  for (let i = 0; i < themes.length; i++) {
    let t = themes[i];
    if (t.id === id) {
      document.getElementById("bg-" + t.id).style.opacity = 1;
      waveColor = t.wave;
      rgbAmount = t.rgb;
      siteTitle.style.background = t.titleBg;
      siteTitle.style.color = t.titleInk;
    } else {
      document.getElementById("bg-" + t.id).style.opacity = 0;
    }
  }
  drawWaves();
  siteTitle.className = "site-title pop";
  setTimeout(function () {
    siteTitle.className = "site-title";
  }, 500);
}

let canvas = document.getElementById("tiles");
let ctx = canvas.getContext("2d");
let waveColor = themes[0].wave;
let rgbAmount = 1;
let lensX = 0;       
let lensY = 0;
let lensReach = 1;   

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function bend(x, y) {
  let dx = x - lensX;
  let dy = y - lensY;
  let dist = Math.sqrt(dx * dx + dy * dy) + 0.001;
  let u = dist / lensReach;
  if (u > 1) u = 1;
  let k = Math.sin(u * Math.PI / 2) / u;
  return { x: lensX + dx * k, y: lensY + dy * k, u: u };
}

function traceWave(tx, ty, sx, sy) {
  ctx.beginPath();
  for (let i = 0; i <= 12; i++) {
    let x = tx - 14 + i * 28 / 12;
    let y = ty + Math.sin(i / 12 * Math.PI * 2) * 4;
    let p = bend(x, y);
    if (i === 0) {
      ctx.moveTo(p.x + sx, p.y + sy);
    } else {
      ctx.lineTo(p.x + sx, p.y + sy);
    }
  }
}

function drawWave(tx, ty) {
  let centre = bend(tx, ty);
  if (centre.u >= 1) return;

  ctx.lineWidth = 1 + 2.2 * Math.cos(centre.u * Math.PI / 2);  
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let shift = centre.u * centre.u * 6 * rgbAmount;
  if (shift > 0.8) {
    let dx = centre.x - lensX;
    let dy = centre.y - lensY;
    let dist = Math.sqrt(dx * dx + dy * dy) + 0.001;
    let sx = shift * dx / dist;
    let sy = shift * dy / dist;
    traceWave(tx, ty, -sx, -sy);
    ctx.strokeStyle = "rgb(255 0 70 / 55%)";
    ctx.stroke();
    traceWave(tx, ty, sx, sy);
    ctx.strokeStyle = "rgb(0 215 255 / 55%)";
    ctx.stroke();
  }
  traceWave(tx, ty, 0, 0);
  ctx.strokeStyle = waveColor;
  ctx.stroke();
}

function drawWaves() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  lensX = canvas.width / 2;
  lensY = canvas.height / 2;
  lensReach = Math.sqrt(canvas.width * canvas.width + canvas.height * canvas.height) * 0.62;

  let gapX = 46;
  let gapY = 30;
  let row = 0;
  for (let gy = -gapY; gy < canvas.height + gapY; gy += gapY) {
    let offset = 0;
    if (row % 2 === 1) offset = gapX / 2;
    for (let gx = -gapX; gx < canvas.width + gapX; gx += gapX) {
      drawWave(gx + offset, gy);
    }
    row++;
  }
}

let friendNames = ["Nadia", "Rafi", "Ayu"];
let notes = [
  { app: "instagram", title: "Instagram", icon: "f-camera", text: " liked your photo." },
  { app: "linkedin",  title: "LinkedIn",  icon: "f-case",   text: " viewed your profile." },
  { app: "x",         title: "X",         icon: "i-lock",   text: " requested to follow you." }
];
let noteCount = 0;
let noteApp = "";

function showNote() {
  if (focused !== "" || alertBox.className === "ios-alert-wrap show") return;
  let n = notes[noteCount % notes.length];
  let friend = friendNames[parseInt(noteCount / notes.length) % friendNames.length];
  document.getElementById("bannerIcon").className = "nb-icon nb-" + n.app;
  document.getElementById("bannerIcon").innerHTML = '<svg><use href="#' + n.icon + '"/></svg>';
  document.getElementById("bannerTitle").innerHTML = n.title;
  document.getElementById("bannerMsg").innerHTML = friend + n.text;
  noteApp = n.app;
  noteCount++;
  banner.className = "ios-banner show";
  setTimeout(function () {
    banner.className = "ios-banner";
  }, 3600);
}

banner.addEventListener("click", function () {
  banner.className = "ios-banner";
  focusDevice(noteApp);
});

for (let i = 0; i < devices.length; i++) {
  let id = devices[i].id;
  document.getElementById("hit-" + id).addEventListener("click", function () {
    focusDevice(id);
  });
  document.getElementById("home-" + id).addEventListener("click", goHome);
}

stage.addEventListener("click", function (e) {
  if (e.target === stage) goHome();
});

window.addEventListener("mousemove", function (e) {
  mouseX = e.clientX / window.innerWidth * 2 - 1;
  mouseY = e.clientY / window.innerHeight * 2 - 1;
  layout();
});

window.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    if (alertBox.className === "ios-alert-wrap show") {
      alertBox.className = "ios-alert-wrap";
    } else {
      goHome();
    }
  }
});

document.getElementById("helpBtn").addEventListener("click", function () {
  alertBox.className = "ios-alert-wrap show";
});
document.getElementById("alertOk").addEventListener("click", function () {
  alertBox.className = "ios-alert-wrap";
});

window.onresize = function () {
  resizeCanvas();
  drawWaves();
  layout();
};

linkedinInit();
instagramInit();
xInit();
resizeCanvas();
setTheme("space");   
setTimeout(layout, 250);
setTimeout(showNote, 8000);
setInterval(showNote, 25000);
