let ig = {
  handle: "laksa",
  name: "Laksa",
  avatar: "images/avatar.jpg",
  posts: "36", followers: "412", following: "380",
  bio: "cs + stats + ccit @ uoft 📊<br>coffee, climbing and the occasional p-value<br>🇮🇩 bengkulu → toronto",
  followedBy: "Followed by <b>nadia.r</b>, <b>rafi_</b> and 3 others",
  highlights: [
    { label: "Coffee", img: "images/ig/main-1.jpg" },
    { label: "Climbing", img: "images/ig/main-2.jpg" },
    { label: "Bengkulu", img: "images/ig/main-4.jpg" },
    { label: "Badminton", img: "images/ig/main-3.jpg" },
    { label: "Club", img: "images/ig/main-8.jpg" }
  ],
  photos: [
    { src: "images/ig/main-1.jpg", raw: "images/ig/raw-1.jpg", caption: "slow sunday. the heart finally looks like a heart ☕", likes: 214, comments: 12, when: "2 days ago" },
    { src: "images/ig/main-2.jpg", raw: "images/ig/raw-2.jpg", caption: "sent it 🧗", likes: 187, comments: 9, when: "5 days ago" },
    { src: "images/ig/main-3.jpg", raw: "images/ig/raw-3.jpg", caption: "pagi-pagi di bengkulu 🏸", likes: 241, comments: 18, when: "1 week ago" },
    { src: "images/ig/main-4.jpg", raw: "images/ig/raw-4.jpg", caption: "pantai panjang, always home 🌅", likes: 302, comments: 24, when: "2 weeks ago" },
    { src: "images/ig/main-5.jpg", raw: "images/ig/raw-5.jpg", caption: "finals season, locked in 📚", likes: 236, comments: 15, when: "3 weeks ago" },
    { src: "images/ig/main-6.jpg", raw: "images/ig/raw-6.jpg", caption: "comfort rewatch. ten years is short.", likes: 159, comments: 7, when: "1 month ago" }
  ]
};

function renderIg() {
  let html = "";

  html += `<div class="ig-top">
      <div class="ig-handle">${ig.handle}<svg class="chev"><use href="#i-chevron-down"/></svg></div>
      <div class="ig-top-icons"><svg><use href="#i-plus-square"/></svg><svg><use href="#i-menu"/></svg></div>
    </div>`;

  html += '<div class="ig-scroll">';
  html += `<div class="ig-head">
      <div class="ig-avatar"><img src="${ig.avatar}" alt=""><span class="add">+</span></div>
      <div class="ig-stats">
        <div><b>${ig.posts}</b><span>posts</span></div>
        <div><b>${ig.followers}</b><span>followers</span></div>
        <div><b>${ig.following}</b><span>following</span></div>
      </div>
    </div>`;
  html += `<div class="ig-bio"><b>${ig.name}</b><p>${ig.bio}</p><p class="ig-followed">${ig.followedBy}</p></div>`;
  html += `<div class="ig-buttons"><span>Edit profile</span><span>Share profile</span><span class="sq"><svg><use href="#i-person-add"/></svg></span></div>`;

  html += '<div class="ig-highlights">';
  for (let i = 0; i < ig.highlights.length; i++) {
    html += `<div class="ig-hl"><i><img src="${ig.highlights[i].img}" alt=""></i>${ig.highlights[i].label}</div>`;
  }
  html += '</div>';

  html += `<div class="ig-tabs"><span class="on"><svg><use href="#i-grid"/></svg></span><span><svg><use href="#i-reels"/></svg></span><span><svg><use href="#i-tagged"/></svg></span></div>`;

  html += '<div class="ig-grid">';
  for (let i = 0; i < ig.photos.length; i++) {
    html += `<div class="ig-tile" id="tile-${i}"><img src="${ig.photos[i].src}" alt=""></div>`;
  }
  html += '</div></div>';

  html += `<nav class="ig-tabbar"><svg><use href="#i-home"/></svg><svg><use href="#i-search"/></svg><svg><use href="#i-plus-square"/></svg><svg><use href="#i-reels"/></svg><img src="${ig.avatar}" alt=""></nav>`;

  document.getElementById("ig-main").innerHTML = html;

  for (let i = 0; i < ig.photos.length; i++) {
    document.getElementById("tile-" + i).addEventListener("click", function () {
      openPost(i);
    });
  }
}

function openPost(i) {
  let p = ig.photos[i];
  let pv = document.getElementById("pv-main");
  let liked = false;
  let likes = p.likes;
  let holdTimer = null;

  pv.innerHTML = `<div class="ig-pv-top">
      <svg class="ig-back" id="pvBack"><use href="#i-chevron-left"/></svg>
      <div><small>${ig.handle.toUpperCase()}</small><b>Posts</b></div><span></span>
    </div>
    <div class="ig-pv-scroll">
      <div class="ig-post-head"><img src="${ig.avatar}" alt=""><b>${ig.handle}</b><svg><use href="#i-more"/></svg></div>
      <div class="ig-post-img" id="pvImg">
        <img id="pvPhoto" src="${p.src}" alt="">
        <span class="ig-original" id="pvOrig">Original</span>
        <svg class="ig-bigheart" id="pvHeart"><use href="#i-heart-fill"/></svg>
      </div>
      <div class="ig-post-actions">
        <svg id="pvLike"><use href="#i-heart"/></svg><svg><use href="#i-comment"/></svg><svg><use href="#i-send"/></svg><svg class="right"><use href="#i-bookmark"/></svg>
      </div>
      <p class="ig-likes"><b id="pvLikes">${likes}</b> <b>likes</b></p>
      <p class="ig-caption"><b>${ig.handle}</b> ${p.caption}</p>
      <p class="ig-comments">View all ${p.comments} comments</p>
      <p class="ig-when">${p.when}</p>
      <p class="ig-tip">Press and hold the photo to see the original. Double-click to like.</p>
    </div>`;
  pv.className = "ig-postview open";

  let imgBox = document.getElementById("pvImg");
  let photo = document.getElementById("pvPhoto");
  let label = document.getElementById("pvOrig");
  let likeIcon = document.getElementById("pvLike");

  function like() {
    liked = !liked;
    if (liked) {
      likes++;
      likeIcon.innerHTML = '<use href="#i-heart-fill"/>';
      likeIcon.style.color = "#ff3040";
    } else {
      likes--;
      likeIcon.innerHTML = '<use href="#i-heart"/>';
      likeIcon.style.color = "";
    }
    document.getElementById("pvLikes").innerHTML = likes;
  }

  function showEdited() {
    clearTimeout(holdTimer);
    photo.src = p.src;
    label.style.opacity = 0;
  }

  document.getElementById("pvBack").addEventListener("click", function () {
    pv.className = "ig-postview";
  });
  likeIcon.addEventListener("click", like);

  imgBox.addEventListener("dblclick", function () {
    let heart = document.getElementById("pvHeart");
    heart.style.animation = "heartPop .9s ease forwards";
    setTimeout(function () {
      heart.style.animation = "none";
    }, 900);
    if (!liked) like();
  });

  imgBox.addEventListener("mousedown", function () {
    holdTimer = setTimeout(function () {
      photo.src = p.raw;
      label.style.opacity = 1;
    }, 200);
  });
  imgBox.addEventListener("mouseup", showEdited);
  imgBox.addEventListener("mouseleave", showEdited);
}

function instagramInit() {
  renderIg();
}

function igLeave() {
  document.getElementById("pv-main").className = "ig-postview";
}
