(function () {
  var wallpapers = [
"https://w.wallhaven.cc/full/ne/wallhaven-nego1r.jpg",
"https://w.wallhaven.cc/full/1j/wallhaven-1j6mvg.jpg",
"https://w.wallhaven.cc/full/nz/wallhaven-nzv75v.jpg",
"https://w.wallhaven.cc/full/nm/wallhaven-nm973k.jpg",
"https://w.wallhaven.cc/full/yj/wallhaven-yjo7v7.jpg",
"https://w.wallhaven.cc/full/4l/wallhaven-4l5r6y.jpg",
"https://w.wallhaven.cc/full/j5/wallhaven-j5p1yp.jpg",
"https://w.wallhaven.cc/full/lq/wallhaven-lqk97l.jpg",
"https://w.wallhaven.cc/full/76/wallhaven-76e5x9.jpg",
"https://w.wallhaven.cc/full/48/wallhaven-48zew1.jpg",
"https://w.wallhaven.cc/full/4l/wallhaven-4lmylp.jpg",
"https://w.wallhaven.cc/full/n6/wallhaven-n6z7rq.jpg",
"https://w.wallhaven.cc/full/nz/wallhaven-nz73mj.jpg",
"https://w.wallhaven.cc/full/13/wallhaven-13xeow.jpg",
"https://w.wallhaven.cc/full/8o/wallhaven-8oo8ko.jpg"
 ];

  var FADE_MS = 500;
  var DISPLAY_MS = 7000;

  var style = document.createElement("style");
  style.textContent =
    "#wallpaper {" +
    "  position: fixed;" +
    "  inset: 0;" +
    "  background-size: cover;" +
    "  background-position: center;" +
    "  background-repeat: no-repeat;" +
    "  z-index: -2;" +
    "}" +
    "#fade {" +
    "  position: fixed;" +
    "  inset: 0;" +
    "  background: #fff;" +
    "  opacity: 0;" +
    "  pointer-events: none;" +
    "  transition: opacity " + FADE_MS + "ms ease;" +
    "  z-index: -1;" +
    "}";
  document.head.appendChild(style);

  var wallpaperEl = document.createElement("div");
  wallpaperEl.id = "wallpaper";
  var fadeEl = document.createElement("div");
  fadeEl.id = "fade";

  function start() {
    document.body.insertBefore(fadeEl, document.body.firstChild);
    document.body.insertBefore(wallpaperEl, document.body.firstChild);

    var currentIndex = -1;

    for (var i = 0; i < wallpapers.length; i++) {
      var img = new Image();
      img.src = wallpapers[i];
    }

    function pickRandomIndex() {
      var next = Math.floor(Math.random() * wallpapers.length);
      while (next === currentIndex && wallpapers.length > 1) {
        next = Math.floor(Math.random() * wallpapers.length);
      }
      return next;
    }

    function showWallpaper(i) {
      wallpaperEl.style.backgroundImage = 'url("' + wallpapers[i] + '")';
    }

    function cycle() {
      fadeEl.style.opacity = 1;

      setTimeout(function () {
        currentIndex = pickRandomIndex();
        showWallpaper(currentIndex);

        requestAnimationFrame(function () {
          fadeEl.style.opacity = 0;
        });
      }, FADE_MS);

      setTimeout(cycle, DISPLAY_MS);
    }

    currentIndex = pickRandomIndex();
    showWallpaper(currentIndex);
    setTimeout(cycle, DISPLAY_MS);
  }

  if (document.body) {
    start();
  } else {
    document.addEventListener("DOMContentLoaded", start);
  }
})();
