/* countdown */
function tick() {
  const diff = date - Date.now(),
    p = (n) => String(n).padStart(2, "0");
  if (diff <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach((i) => ($(i).textContent = "00"));
    $("cd-msg").textContent = "شكرًا لكل من شاركنا فرحتنا ❤";
    return;
  }
  $("days").textContent = Math.floor(diff / 864e5);
  $("hours").textContent = p(Math.floor(diff / 36e5) % 24);
  $("minutes").textContent = p(Math.floor(diff / 6e4) % 60);
  $("seconds").textContent = p(Math.floor(diff / 1e3) % 60);
  $("cd-msg").textContent = "نعد الأيام حتى نحتفل معكم!";
}
tick();
setInterval(tick, 1000);
