/* INTRO: open on seal tap */
$("l-names").textContent = $("i-names").textContent;
function laceFit() {
  /* lace strips follow the flap edges */
  const it = $("intro"),
    W = it.clientWidth,
    H = it.clientHeight * 0.58;
  it.style.setProperty("--ang", (Math.atan2(H, W / 2) * 180) / Math.PI + "deg");
  it.style.setProperty("--len", Math.hypot(W / 2, H) + "px");
}
laceFit();
addEventListener("resize", laceFit);
$("seal").onclick = () => {
  const it = $("intro");
  if (it.classList.contains("open")) return;
  it.classList.add("open");
  if (CONFIG.musicUrl)
    bgm
      .play()
      .then(() => mState(true))
      .catch(() => {});
  const fast = matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(
    () => {
      it.classList.add("done");
      document.body.classList.remove("locked");
    },
    fast ? 100 : 3350,
  );
  setTimeout(() => (it.style.display = "none"), fast ? 400 : 4100);
};
