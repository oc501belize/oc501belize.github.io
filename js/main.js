// Optimist Club 501 Belize — shared header, footer, and page behaviour.
// Edit the links below once and every page updates.
const SITE = {
  email: "oc501belize@gmail.com",
  facebook: "https://www.facebook.com/OptimistClubBelize/",
  instagram: "https://www.instagram.com/optimistclub501belize/",
  tiktok: "https://www.tiktok.com/@oc.501.belize",
  // Where the "Become a Member!" button goes (a form link, or the contact page)
  memberLink: "contact.html",
  year: new Date().getFullYear(),
};

const PAGES = [
  ["index.html", "Home"],
  ["about.html", "About Us"],
  ["our-work.html", "Our Work"],
  ["fundraiser.html", "Fundraiser"],
  ["affiliates.html", "Affiliate Clubs"],
  ["contact.html", "Contact"],
];

const ICONS = {
  facebook: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#1877F2"/><path d="M17.6 26v-8h2.7l.4-3.2h-3.1v-2c0-.9.3-1.6 1.6-1.6h1.7V8.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H11.5V18h2.8v8h3.3z" fill="#fff"/></svg>',
  email: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#4a7fd4"/><rect x="8" y="10.5" width="16" height="11" rx="1.5" fill="#fff"/><path d="M8.6 11.3 16 17l7.4-5.7" stroke="#4a7fd4" stroke-width="1.6" fill="none"/></svg>',
  instagram: '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="igg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".35" stop-color="#fa7e1e"/><stop offset=".6" stop-color="#d62976"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect width="32" height="32" rx="8" fill="url(#igg)"/><rect x="8" y="8" width="16" height="16" rx="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="16" cy="16" r="3.8" fill="none" stroke="#fff" stroke-width="2"/><circle cx="21.2" cy="10.8" r="1.2" fill="#fff"/></svg>',
  tiktok: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#111"/><path d="M19.3 7.5c.4 2 1.7 3.4 3.7 3.6v3a6.8 6.8 0 0 1-3.7-1.2v5.9a5.4 5.4 0 1 1-5.4-5.4c.3 0 .6 0 .9.1v3.1a2.4 2.4 0 1 0 1.5 2.2V7.5h3z" fill="#fff"/></svg>',
};

function buildHeader() {
  const here = location.pathname.split("/").pop() || "index.html";
  const links = PAGES.map(([href, label]) =>
    `<a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  return `
  <div class="header-inner">
    <a class="brand" href="index.html" aria-label="Optimist Club 501 Belize home">
      <img src="images/logo.png" alt="Optimist International emblem" onerror="this.style.display='none'">
      <span class="brand-text">
        <span class="oi">Optimist<small>INTERNATIONAL</small></span>
        <span class="club">Optimist Club 501 Belize</span>
      </span>
    </a>
    <button class="menu-toggle" aria-label="Open menu" aria-expanded="false">&#9776;</button>
    <nav class="nav" aria-label="Main">
      ${links}
      <a class="btn" href="${SITE.memberLink}">Become a Member!</a>
    </nav>
  </div>`;
}

function buildFooter() {
  return `
  <div class="footer-inner">
    <div class="social">
      <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>
      <a href="mailto:${SITE.email}" aria-label="Email">${ICONS.email}</a>
      <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
      <a href="${SITE.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${ICONS.tiktok}</a>
    </div>
    <div class="footer-center">
      Optimist Club 501 Belize<br>
      <span class="tagline">EDUCATE &bull; EMPOWER &bull; SERVE &bull; INSPIRE</span>
    </div>
    <div class="footer-right">&copy; ${SITE.year}, Optimist Club 501 Belize</div>
  </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const footer = document.querySelector(".site-footer");
  if (header) header.innerHTML = buildHeader();
  if (footer) footer.innerHTML = buildFooter();

  // Mobile menu
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Photo slots: show a labelled placeholder until the image file is added
  document.querySelectorAll(".photo img").forEach((img) => {
    const mark = () => img.parentElement.classList.add("missing");
    if (img.complete && img.naturalWidth === 0) mark();
    img.addEventListener("error", mark);
  });

  // Fill any element marked data-email with the club address
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.href = `mailto:${SITE.email}`;
    if (!el.textContent.trim()) el.textContent = SITE.email;
  });

  startCountdown();
  setupContactForm();
});

// Countdown to Optimist International Day (first Thursday of February)
function firstThursdayOfFeb(year) {
  const d = new Date(year, 1, 1);
  const offset = (4 - d.getDay() + 7) % 7; // 4 = Thursday
  d.setDate(1 + offset);
  return d;
}

function startCountdown() {
  const box = document.getElementById("countdown");
  if (!box) return;
  const now = new Date();
  let target = firstThursdayOfFeb(now.getFullYear());
  if (now >= new Date(target.getTime() + 86400000)) target = firstThursdayOfFeb(now.getFullYear() + 1);
  const dateLabel = document.getElementById("oi-day-date");
  if (dateLabel) dateLabel.textContent = target.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  const set = (id, v) => (document.getElementById(id).textContent = String(v).padStart(2, "0"));
  const tick = () => {
    const diff = target - new Date();
    if (diff <= 0) {
      box.innerHTML = '<p class="audience center">Happy Optimist International Day!</p>';
      clearInterval(timer);
      return;
    }
    set("cd-days", Math.floor(diff / 86400000));
    set("cd-hours", Math.floor(diff / 3600000) % 24);
    set("cd-mins", Math.floor(diff / 60000) % 60);
    set("cd-secs", Math.floor(diff / 1000) % 60);
  };
  tick();
  const timer = setInterval(tick, 1000);
}

// Contact form: opens the visitor's email app with the message filled in.
// (GitHub Pages has no server, so this needs no backend.)
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const from = form.email.value.trim();
    const subject = form.subject.value.trim() || "Message from the website";
    const body = `${form.message.value.trim()}\n\n— ${name}${from ? " (" + from + ")" : ""}`;
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
