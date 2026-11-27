/* music: starts on the guest's first tap/scroll (browsers block autoplay) */
const bgm = $("bgm");
function mState(on) {
  $("music").classList.toggle("playing", on);
}
if (CONFIG.musicUrl) {
  bgm.src = CONFIG.musicUrl;
  const start = () =>
    bgm
      .play()
      .then(() => mState(true))
      .catch(() => {});
  ["pointerdown", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, start, { once: true }));
} else $("music").style.display = "none";
$("music").onclick = (e) => {
  e.stopPropagation();
  bgm.paused
    ? bgm
        .play()
        .then(() => mState(true))
        .catch(() => {})
    : (bgm.pause(), mState(false));
};
