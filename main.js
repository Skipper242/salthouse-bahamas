{
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const PEN_TO_PLATE_TICKETS = "https://www.eventbrite.com/e/pen-to-plate-ii-tickets-2004467556420";
  const EMAIL = "chefharoldpinder@gmail.com";

  const OFFERINGS = [
    ["Private dinners", "Multi-course Caribbean-fusion evenings in your home, with menus built around local catch, island produce and the way you like to gather."],
    ["Celebrations", "Birthdays, anniversaries and quiet milestones, served with restaurant polish and the warmth of home."],
    ["Weekly meals", "Thoughtful prep for busy weeks: balanced Bahamian-inspired plates, ready to reheat, with shopping and kitchen reset included."],
    ["Cooking sessions", "Hands-on lessons in island technique for couples or small groups. Leave with recipes, confidence and the flavors of The Bahamas."],
  ];

  const GALLERY = [
    ["gallery-01.jpg", "Plates of fresh Caribbean seafood salad with herbs and cherry tomatoes", false],
    ["gallery-03.jpg", "Three elevated plated dishes with seared fish, herbs and charred lemon", true],
    ["gallery-02.jpg", "Colorful salads ready for a beachside gathering in The Bahamas", false],
    ["gallery-04.jpg", "Golden Bahamian fritters frying in a cast-iron pot", false],
    ["gallery-05.jpg", "Long outdoor dinner table under string lights at night", true],
    ["gallery-06.jpg", "Chef Harold Pinder plating tarts for a large event", false],
    ["gallery-07.jpg", "Can-baked bread served from an Island Queen pigeon peas tin", true],
    ["gallery-08.jpg", "Chef Harold tending a caja china roast on the beach in Grand Bahama", true],
    ["gallery-09.jpg", "Chef Harold piping cream onto tarts with focused precision", true],
    ["gallery-10.jpg", "Fresh diced mango, peppers and herbs prepared for service", false],
  ];

  const STEPS = [
    ["Conversation", "We talk through taste, dietary needs, occasion and kitchen setup so the menu feels personal from the start."],
    ["Menu and market", "A custom menu is drafted, ingredients are sourced with care, and everything arrives ready, so you can host without the scramble."],
    ["Cook and serve", "Cooking happens in your kitchen, plates land with intention, and the space is left tidy. You stay present with your guests."],
  ];

  document.getElementById("offer-list").innerHTML = OFFERINGS
    .map(([t, b]) => `<li><h3>${esc(t)}</h3><p>${esc(b)}</p></li>`).join("");

  document.getElementById("gallery-grid").innerHTML = GALLERY
    .map(([f, alt, tall]) => `<div class="g${tall ? " g--tall" : ""}"><img src="public/photos/${esc(f)}" alt="${esc(alt)}" loading="lazy" /></div>`).join("");

  document.getElementById("approach-grid").innerHTML = STEPS
    .map(([t, b]) => `<article class="step"><h3>${esc(t)}</h3><p>${esc(b)}</p></article>`).join("");

  const menuBtn = document.getElementById("menu-btn");
  const drawer = document.getElementById("drawer");
  const setMenu = (open) => {
    drawer.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
  };
  menuBtn.addEventListener("click", () => setMenu(!drawer.classList.contains("is-open")));
  drawer.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

  const service = document.getElementById("f-service");
  const pick = (key) => {
    const opt = [...service.options].find((o) => o.dataset.key === key);
    if (opt) service.value = opt.value;
  };
  for (const a of document.querySelectorAll("a[data-service]")) {
    a.addEventListener("click", () => pick(a.dataset.service));
  }

  const ptp = document.getElementById("ptp-tickets");
  if (PEN_TO_PLATE_TICKETS) {
    ptp.href = PEN_TO_PLATE_TICKETS;
    ptp.target = "_blank";
    ptp.rel = "noopener";
  } else {
    ptp.addEventListener("click", () => pick("tickets"));
  }

  const form = document.getElementById("book-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const v = (id) => document.getElementById(id).value.trim();
    const subject = `${v("f-service")} request from ${v("f-name")}`;
    const body = [
      `Name: ${v("f-name")}`,
      `Email: ${v("f-email")}`,
      `Preferred date: ${v("f-date") || "Flexible"}`,
      `Request: ${v("f-service")}`,
      "",
      v("f-message"),
    ].join("\n");
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const done = document.createElement("p");
    done.className = "form__done";
    done.setAttribute("role", "status");
    done.textContent = `Your email app should open with this request ready. Press send there to reach Chef Harold. If nothing opened, write to ${EMAIL} or DM @haroldcooks91 on Instagram.`;
    form.querySelector(".form__done")?.remove();
    form.appendChild(done);
    window.location.href = href;
  });
}
