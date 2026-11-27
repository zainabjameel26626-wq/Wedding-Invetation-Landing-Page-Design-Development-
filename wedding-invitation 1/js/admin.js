/* guest-link generator: open  page.html?admin=1 */
if (qs.has("admin")) {
  $("tool").style.display = "block";
  $("gen").onclick = () => {
    const base = location.origin + location.pathname,
      out = $("n-out");
    out.innerHTML = "";
    $("n-in")
      .value.split("\n")
      .map((v) => v.trim())
      .filter(Boolean)
      .forEach((line) => {
        const [nm, ph = ""] = line.split(/[,،]/).map((v) => v.trim());
        const link = `${base}?guest=${encodeURIComponent(nm)}`;
        const msg = `أهلًا ${nm}، يسعدنا دعوتك لحضور زفاف ${CONFIG.groomName} و${CONFIG.brideName}\n${link}`;
        let digits = ph.replace(/\D/g, "");
        if (digits.startsWith("0")) digits = "20" + digits.slice(1);
        const row = document.createElement("div");
        row.style.cssText = "display:flex;gap:8px;align-items:center;margin:8px 0;flex-wrap:wrap";
        const sp = document.createElement("span");
        sp.style.flex = "1";
        sp.textContent = nm;
        const wa = document.createElement("a");
        wa.className = "btn btn-primary";
        wa.target = "_blank";
        wa.textContent = "إرسال واتساب";
        wa.href = `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
        const cp = document.createElement("button");
        cp.type = "button";
        cp.className = "btn btn-outline";
        cp.textContent = "نسخ اللينك";
        cp.onclick = () => navigator.clipboard.writeText(link).then(() => (cp.textContent = "تم النسخ ✓"));
        row.append(sp, wa, cp);
        out.appendChild(row);
      });
  };
}
