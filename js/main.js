(function () {
  const { business, sized, flat, gallery, products } = window.SITE;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };
  const tel = "+1" + business.phone.replace(/\D/g, "");

  // Contacts
  $$("[data-phone]").forEach(a => { a.href = "tel:" + tel; a.textContent = business.phone; });
  $$("[data-email]").forEach(a => { a.href = "mailto:" + business.email; a.textContent = business.email; });
  $$("[data-instagram]").forEach(a => {
    a.href = "https://www.instagram.com/" + business.instagram + "/";
    a.textContent = "@" + business.instagram + " on Instagram";
    a.target = "_blank"; a.rel = "noopener";
  });
  $("[data-cities]").textContent = business.cities.join("; ");

  // Booking form
  const form = $("[data-booking]");
  const { style: styleField, size: sizeField, city: cityField, date } = form.elements;
  sized.forEach(s => styleField.add(new Option(s.name)));
  flat.forEach(s => styleField.add(new Option(s.name)));
  business.cities.forEach(c => cityField.add(new Option(c)));
  const now = new Date();
  date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  styleField.addEventListener("change", () => {
    if (flat.some(f => f.name === styleField.value)) sizeField.value = "Not sized";
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const body = `Hi Tito, I'd like to book.\nName: ${d.name}\nStyle: ${d.style}\nSize: ${d.size}\nCity: ${d.city}\nDate: ${d.date}` +
                 (d.notes ? `\nNotes: ${d.notes}` : "");
    const byText = e.submitter?.value !== "email";
    location.href = byText
      ? `sms:${tel}?&body=${encodeURIComponent(body)}`
      : `mailto:${business.email}?subject=${encodeURIComponent("Braiding appointment")}&body=${encodeURIComponent(body)}`;
    $("[data-status]").textContent =
      `Your message is ready in your ${byText ? "texting" : "email"} app. Press send there. If nothing opened, contact ${byText ? business.phone : business.email}.`;
  });

  // Price list and size picker
  const strandWidths = { small: 26, medium: 46, large: 74 };
  const tones = ["#9c1f47", "#7a1536", "#c13a62"];
  let size = "medium";

  const row = (tag, name, price) => el(tag, {}, el("span", { textContent: name }), el("strong", { textContent: price }));

  function drawStrands() {
    const box = $("[data-strands]"), w = strandWidths[size], h = box.clientHeight;
    const n = Math.max(2, Math.floor((box.clientWidth - 24) / (w + 24)));
    box.innerHTML = Array.from({ length: n }, (_, i) => window.hangingBraid(w, h - 14 - (i % 2) * 22, tones)).join("");
  }

  function setSize(next) {
    size = next;
    $$("[data-size]").forEach(b => b.setAttribute("aria-pressed", b.dataset.size === size));
    $("[data-sized]").replaceChildren(...sized.map(s => {
      const button = row("button", s.name, s[size]);
      button.type = "button";
      button.addEventListener("click", () => {
        styleField.value = s.name;
        sizeField.value = size[0].toUpperCase() + size.slice(1);
        $("#book").scrollIntoView();
        form.elements.name.focus({ preventScroll: true });
      });
      return el("li", {}, button);
    }));
    drawStrands();
  }

  $$("[data-size]").forEach(b => b.addEventListener("click", () => setSize(b.dataset.size)));
  $("[data-flat]").replaceChildren(...flat.map(f => el("li", {}, row("div", f.name, f.price))));
  setSize(size);

  // Braids framing the portrait
  function drawFrame() {
    const w = innerWidth <= 800 ? 24 : 40;
    $$("[data-hang]").forEach((box, i) => {
      box.innerHTML = window.hangingBraid(w, box.clientHeight - i * w, ["#d95d7e", "#9c1f47", "#f3cfc4"]);
    });
  }
  drawFrame();

  // Braided band under the hero, drawn downward then turned on its side
  function drawBand() {
    const box = $("[data-plait='across']"), len = box.clientWidth, w = 38;
    box.innerHTML = `<svg width="${len}" height="${w}"><g transform="translate(0 ${w}) rotate(-90)">` +
      `${window.plait(w, len, ["#f3cfc4", "#f6a64b", "#d95d7e"])}</g></svg>`;
  }
  drawBand();

  let timer;
  let lastWidth = innerWidth;
  addEventListener("resize", () => {
    if (innerWidth === lastWidth) return;
    lastWidth = innerWidth;
    clearTimeout(timer);
    timer = setTimeout(() => { drawBand(); drawStrands(); drawFrame(); }, 150);
  });

  // Gallery
  const viewer = $("[data-viewer]");
  $("[data-gallery]").replaceChildren(...gallery.map(g => {
    const button = el("button", { type: "button" },
      el("span", { className: "frame" }, el("img", { src: g.src, alt: g.alt, width: g.w, height: g.h, loading: "lazy" })),
      g.caption);
    button.addEventListener("click", () => {
      Object.assign($("img", viewer), { src: g.src, alt: g.alt });
      $("p", viewer).textContent = g.caption;
      viewer.showModal();
    });
    return button;
  }));
  viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });

  // Products
  $("[data-products]").replaceChildren(...products.map(p => el("article", {},
    el("img", { src: p.image, alt: p.alt, loading: "lazy" }),
    el("strong", { textContent: p.name }),
    el("p", { textContent: p.price }))));
})();
