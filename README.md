💍 Wedding Invitation — Landing Page

A luxury, mobile-first Arabic (RTL) digital wedding invitation built with plain HTML, CSS and JavaScript — no frameworks, no build step. Guests open it from a link shared on WhatsApp, break the wax seal of an animated envelope, and scroll through the invitation.

✨ Features
Animated envelope intro — a burgundy envelope with a lace trim and an embossed wax seal; tapping the seal opens the flap and reveals the invitation.
Live countdown to the ceremony (days / hours / minutes / seconds) with a message once the date has passed.
Couple's story section with scroll-reveal animation.
Photo collage with decorative frames (just drop in your own photos).
Event details with an Add to Calendar button (generates an .ics file) and a Get Directions button linking to Google Maps.
RSVP form with validation:
sends a ready, formatted message to the groom's WhatsApp,
optionally saves every reply to Google Sheets (Google Apps Script),
generates a personal invitation image (guest name, companions' names, number of guests, unique invitation code) that the guest can download and show at the entrance.
Personalized guest links — ?guest=Name shows a personal greeting and pre-fills the RSVP form. A built-in generator (?admin=1) creates a link and a WhatsApp button for every guest.
Background music with a floating play/pause button.
WhatsApp share button with a ready invitation message.
4 ready-made themes, switched with one variable: romantic-burgundy, classic-gold, soft-pink, luxurious-night.
Full Arabic RTL support, Google Fonts (Amiri, Aref Ruqaa, Cairo), responsive on all screens, and CSS animations that respect prefers-reduced-motion.
🛠️ Built With
HTML5
CSS3 (custom properties, grid/flexbox, keyframe animations, clip-path)
Vanilla JavaScript (no libraries)
Canvas API (personal invitation image)
📁 Project Structure
├── index.html              Page structure
├── css/
│   ├── theme.css           Colors for each theme
│   ├── base.css            Layout and components
│   ├── animations.css      Entrance effects and scroll reveal
│   ├── decor.css           Lace edges and arched photo frame
│   └── intro.css           Envelope + wax seal animation
├── js/
│   ├── config.js           ★ All editable data (names, date, venue, ...)
│   ├── core.js             Fills the page from the config
│   ├── music.js            Background music
│   ├── intro.js            Seal tap → envelope opens
│   ├── countdown.js        Live countdown
│   ├── calendar.js         Add-to-calendar (.ics)
│   ├── rsvp.js             RSVP form + invitation image
│   ├── share.js            WhatsApp share
│   ├── admin.js            Guest-link generator
│   └── reveal.js           Scroll reveal
└── images/                 Your photos

The order of the <script> tags in index.html matters — some files depend on the ones before them.

⚙️ Customization

Everything is edited in js/config.js:

js
const CONFIG = {
  groomName: "...",
  brideName: "...",
  ceremonyDate: "2027-07-12T20:00:00",
  venueName: "...",
  venueAddress: "...",
  googleMapsUrl: "https://maps.app.goo.gl/...",
  groomWhatsApp: "20XXXXXXXXXX",     // digits only, with country code
  photos: ["images/photo1.jpg", "images/photo2.jpg", "images/photo3.jpg"],
  storyText: "...",
  musicUrl: "images/song.mp3",       // leave empty to disable music
  theme: "romantic-burgundy",
  appsScriptUrl: ""                  // optional, see below
};

For the link preview in WhatsApp, set the og:image meta tag in index.html to a full https:// URL of a cover photo.

👥 Personalized Guest Links
Single guest: https://your-site/?guest=Ahmed
Bulk generator: open https://your-site/?admin=1, paste the guests (one per line, optionally followed by a phone number), and get a WhatsApp and Copy button for each link.
📊 Saving RSVPs to Google Sheets (optional)
Create a Google Sheet.
Extensions → Apps Script, paste:
js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([
    new Date(), d.code, d.name, d.phone, d.total, d.companionNames, d.message
  ]);
  return ContentService.createTextOutput("ok");
}
Deploy → New deployment → Web app (Execute as: Me, Access: Anyone).
Copy the Web App URL into appsScriptUrl in js/config.js.
🚀 Deployment (GitHub Pages)
Upload the project files to a GitHub repository, keeping index.html at the root with the css/, js/ and images/ folders next to it.
Settings → Pages → Deploy from a branch → main / (root).
Wait a minute or two, then open https://<username>.github.io/<repo-name>/.

After any change, commit the updated files — the live link refreshes automatically.
