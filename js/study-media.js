const motion = matchMedia("(prefers-reduced-motion: reduce)");
function updateVideos() {
  for (const video of document.querySelectorAll("[data-study-video]")) {
    if (motion.matches) { video.pause(); video.controls = true; }
    else { video.controls = true; video.play().catch(() => {}); }
  }
}
updateVideos();
motion.addEventListener("change", updateVideos);
