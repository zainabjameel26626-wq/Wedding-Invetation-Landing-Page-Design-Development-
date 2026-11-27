/* calendar */
$("cal").onclick = () => {
  const f = (d) =>
    d
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    `DTSTART:${f(date)}`,
    `DTEND:${f(new Date(+date + 3 * 36e5))}`,
    `SUMMARY:زفاف ${CONFIG.groomName} و ${CONFIG.brideName}`,
    `LOCATION:${CONFIG.venueName}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "wedding.ics";
  a.click();
};
