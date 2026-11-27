/* RSVP */
$("g-count").oninput = () => $("comp-wrap").classList.toggle("hide", !(+$("g-count").value > 0));
function drawTicket(name, total, code, comp) {
  const c = $("ticket"),
    x = c.getContext("2d"),
    W = c.width,
    H = c.height;
  const css = getComputedStyle(document.body),
    col = (v) => css.getPropertyValue(v).trim();
  x.fillStyle = col("--surface");
  x.fillRect(0, 0, W, H);
  x.strokeStyle = col("--accent");
  x.lineWidth = 3;
  x.strokeRect(24, 24, W - 48, H - 48);
  x.lineWidth = 1;
  x.strokeRect(36, 36, W - 72, H - 72);
  x.textAlign = "center";
  x.direction = "rtl";
  const t = (s, y, font, color) => {
    x.font = font;
    x.fillStyle = color;
    x.fillText(s, W / 2, y);
  };
  t("دعوة زفاف", 130, "400 34px Amiri", col("--muted"));
  t(
    `${first(CONFIG.groomName)} & ${first(CONFIG.brideName)}`,
    230,
    "400 78px 'Aref Ruqaa','Great Vibes'",
    col("--ink"),
  );
  t(fmtD, 310, "400 30px Amiri", col("--accent-dark"));
  t(`${fmtT} — ${CONFIG.venueName}`, 355, "400 28px Amiri", col("--muted"));
  x.strokeStyle = col("--line");
  x.beginPath();
  x.moveTo(110, 410);
  x.lineTo(W - 110, 410);
  x.stroke();
  t("الضيف الكريم", 470, "400 26px Cairo", col("--muted"));
  t(name, 540, "700 52px Amiri", col("--accent-dark"));
  t(`عدد الحضور: ${total}`, 605, "700 32px Cairo", col("--ink"));
  const list = comp
    .split("\n")
    .map((v) => v.trim())
    .filter(Boolean);
  list.slice(0, 5).forEach((v, i) => t(v, 660 + i * 40, "400 28px Amiri", col("--muted")));
  if (list.length > 5) t(`+ ${list.length - 5} آخرين`, 860, "400 24px Cairo", col("--muted"));
  x.setLineDash([8, 8]);
  x.beginPath();
  x.moveTo(60, 890);
  x.lineTo(W - 60, 890);
  x.stroke();
  x.setLineDash([]);
  t("رقم الدعوة", 935, "400 26px Cairo", col("--muted"));
  x.direction = "ltr";
  t(code, 985, "700 56px Amiri", col("--accent-dark"));
}
$("form").onsubmit = async (e) => {
  e.preventDefault();
  const name = $("g-name").value.trim(),
    phone = $("g-phone").value.replace(/[^\d+]/g, ""),
    n = Number($("g-count").value);
  const comp = $("g-comp").value.trim(),
    msg = $("g-msg").value.trim();
  const bad =
    name.length < 2
      ? ["اكتب الاسم بشكل صحيح.", "g-name"]
      : phone.replace(/\D/g, "").length < 8
        ? ["اكتب رقم موبايل صحيح.", "g-phone"]
        : !Number.isInteger(n) || n < 0 || n > 20
          ? ["عدد المرافقين من 0 إلى 20.", "g-count"]
          : null;
  if (bad) {
    $("err").textContent = bad[0];
    $(bad[1]).focus();
    return;
  }
  $("err").textContent = "";
  const code = "W" + Math.random().toString(36).slice(2, 7).toUpperCase(),
    total = n + 1;
  if (CONFIG.appsScriptUrl)
    fetch(CONFIG.appsScriptUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({
        code,
        name,
        phone,
        companions: n,
        companionNames: comp,
        total,
        message: msg,
        link: location.href,
      }),
    }).catch(() => {});
  const text =
    `تأكيد حضور زفاف ${CONFIG.groomName} و${CONFIG.brideName}\nرقم الدعوة: ${code}\nالاسم: ${name}\nالموبايل: ${phone}\nعدد الحضور: ${total}` +
    (comp ? `\nالمرافقون: ${comp}` : "") +
    (msg ? `\nالرسالة: ${msg}` : "");
  await document.fonts.ready;
  await Promise.all(
    ["700 52px Amiri", "400 78px 'Aref Ruqaa'", "700 32px Cairo"].map((f) => document.fonts.load(f, "اأ")),
  );
  drawTicket(name, total, code, comp);
  $("form").classList.add("hide");
  $("ticket-box").classList.add("show");
  window.open(
    `https://wa.me/${CONFIG.groomWhatsApp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`,
    "_blank",
    "noopener",
  );
  $("dl").onclick = () => {
    const a = document.createElement("a");
    a.href = $("ticket").toDataURL("image/png");
    a.download = `invitation-${code}.png`;
    a.click();
  };
};
