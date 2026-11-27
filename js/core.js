const $ = (id) => document.getElementById(id);
const qs = new URLSearchParams(location.search);
const guest = (qs.get("guest") || "").trim().slice(0, 80);
const date = new Date(CONFIG.ceremonyDate);
const first = (n) => n.split(" ")[0];
const fmtD = new Intl.DateTimeFormat("ar-EG", { dateStyle: "full" }).format(date);
const fmtT = new Intl.DateTimeFormat("ar-EG", { hour: "2-digit", minute: "2-digit" }).format(date);

document.body.className = "locked theme-" + CONFIG.theme;
$("names").innerHTML =
  `<span class="n">${first(CONFIG.groomName)}</span><span class="amp">&amp;</span><span class="n">${first(CONFIG.brideName)}</span>`;
$("foot").textContent = `${first(CONFIG.groomName)} و${first(CONFIG.brideName)}`;
$("hero-date").textContent = fmtD;
$("d-date").textContent = fmtD;
$("d-time").textContent = fmtT;
$("v-name").textContent = CONFIG.venueName;
$("v-addr").textContent = CONFIG.venueAddress;
$("dir").href = CONFIG.googleMapsUrl;
$("i-names").textContent = `${first(CONFIG.groomName)} & ${first(CONFIG.brideName)}`;
$("mono").textContent = `${first(CONFIG.groomName)[0]} & ${first(CONFIG.brideName)[0]}`;
if (guest) $("i-guest").textContent = `أهلًا ${guest}`;
$("story").textContent = CONFIG.storyText;
$("collage").innerHTML = CONFIG.photos
  .slice(0, 3)
  .map((u) => `<figure class="frame"><img src="${u}" alt="" loading="lazy"></figure>`)
  .join("");
if (guest) {
  $("greet").textContent = `أهلًا ${guest}، يسعدنا دعوتك لحضور زفاف`;
  $("g-name").value = guest;
}
