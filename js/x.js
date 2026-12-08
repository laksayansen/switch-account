let xPosts = [
  { text: "4am here means 4pm at home. mom's probably cooking right now", when: "6h", likes: 0 },
  { text: "toronto snow is pretty for exactly one day", when: "1d", likes: 0 },
  { text: "exam on saturday. another one on sunday. why am i writing here", when: "2d", likes: 0 },
  { text: "rewatched frieren. ten years is short for her. four years feels long for me", when: "3d", likes: 0 },
  { text: "called home. they put me on speaker at the dinner table. 12 hours apart and i could still smell the sambal", when: "4d", likes: 1 },
  { text: "is it homesick if home keeps moving on without you", when: "6d", likes: 0 },
  { text: "the most honest account is the one with zero followers", when: "1w", likes: 0 }
];

function xPostHtml(p) {
  return `<article class="x-post">
      <img src="images/avatar.jpg" alt="">
      <div class="x-post-main">
        <p class="x-post-head"><b>me</b><svg><use href="#i-lock"/></svg><span>@laksa_unsent · ${p.when}</span></p>
        <p class="x-post-text">${p.text}</p>
        <div class="x-post-actions">
          <span><svg><use href="#i-comment"/></svg></span>
          <span class="off"><svg><use href="#i-repost"/></svg></span>
          <span><svg><use href="#i-heart"/></svg>${p.likes}</span>
          <span><svg><use href="#i-views"/></svg>1</span>
          <span class="right"><svg><use href="#i-bookmark"/></svg><svg><use href="#i-share-up"/></svg></span>
        </div>
      </div>
    </article>`;
}

function xInit() {
  let html = "";
  for (let i = 0; i < xPosts.length; i++) {
    html += xPostHtml(xPosts[i]);
  }
  document.getElementById("xTimeline").innerHTML = html;
  document.getElementById("xCount").innerHTML = xPosts.length + " posts";
}
