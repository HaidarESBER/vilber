/* Cinematic — slow frame-player (2.39:1) + synced text timeline */
(function () {
  "use strict";
  var FRAMES = 180;
  // ~24fps playback of the 180 frames -> smooth & sharp (≈7.5s / revolution)
  var SPEED = 0.4;            // frames advanced per tick
  var pad = function (n) { return ("000" + n).slice(-3); };

  var body = document.body;
  var canvas = document.getElementById("reel");
  var ctx = canvas.getContext("2d");
  var boot = document.getElementById("boot");
  var bootBar = boot.querySelector(".boot-bar span");

  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resize() {
    var r = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
  }
  window.addEventListener("resize", resize);

  // preload
  var images = new Array(FRAMES), loaded = 0;
  for (var i = 0; i < FRAMES; i++) (function (idx) {
    var img = new Image();
    img.onload = img.onerror = function () {
      loaded++;
      bootBar.style.width = Math.round((loaded / FRAMES) * 100) + "%";
      if (loaded === FRAMES) start();
    };
    img.src = "assets/scrub/f_" + pad(idx) + ".webp";
    images[idx] = img;
  })(i);

  // original full-frame framing (no zoom) — text simply sits in the left column
  function blit(img) {
    if (!img || !img.width) return;
    var cw = canvas.width, ch = canvas.height;
    var s = Math.max(cw / img.width, ch / img.height);   // cover, no zoom
    var w = img.width * s, h = img.height * s;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
  }

  // sharp single-frame draw (no blending -> no ghosting/blur)
  function draw(f) {
    var i = ((Math.round(f) % FRAMES) + FRAMES) % FRAMES;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    blit(images[i]);
  }

  var frameF = 0;
  function loop() {
    frameF += SPEED;
    if (frameF >= FRAMES) frameF -= FRAMES;   // bounded, clean seamless wrap
    draw(frameF);
    requestAnimationFrame(loop);
  }

  function start() {
    resize();
    body.classList.remove("loading");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { body.classList.add("run"); loop(); });
    });
  }
})();
