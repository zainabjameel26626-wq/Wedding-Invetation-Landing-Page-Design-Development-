/* share */
$("share").onclick = () =>
  open(
    "https://wa.me/?text=" +
      encodeURIComponent(
        `يسعدنا دعوتكم لحضور زفاف ${CONFIG.groomName} و${CONFIG.brideName}\n${fmtD} - ${CONFIG.venueName}\n${location.origin + location.pathname}`,
      ),
    "_blank",
    "noopener",
  );
