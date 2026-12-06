/* Miki Fabbri — Portfolio
   作品は index.html の <ol class="works__list"> に書きます。このファイルの編集は不要です。 */

document.documentElement.classList.add("js");

const $ = (sel, root = document) => root.querySelector(sel);
const pad = (n) => String(n).padStart(2, "0");
const isMobile = matchMedia("(max-width: 820px)");

const works = [...document.querySelectorAll(".work")];
const total = pad(works.length);
document.querySelectorAll("[data-works-count]").forEach((el) => (el.textContent = works.length));
document.querySelectorAll("[data-works-total]").forEach((el) => (el.textContent = total));

/* ---------- Works：PC は縦スクロールで横に流れる ---------- */
const section = $("#works");
const track = $(".works__track");
const bar = $(".works__bar span");
const now = $("[data-works-now]");
const heroMedia = $(".hero__media");
let distance = 0;

function layout() {
  distance = isMobile.matches ? 0 : Math.max(0, track.scrollWidth - innerWidth);
  section.style.height = distance ? `${innerHeight + distance}px` : "";
  track.style.transform = "";
  update();
}

function update() {
  const y = scrollY;
  if (y < innerHeight) heroMedia.style.transform = `translateY(${y * 0.35}px)`;
  if (!distance) return;

  const progress = Math.min(1, Math.max(0, (y - section.offsetTop) / distance));
  track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
  bar.style.transform = `scaleX(${progress})`;

  // 画面中央にいちばん近い作品の番号
  const center = innerWidth / 2;
  let nearest = 0, best = Infinity;
  works.forEach((el, i) => {
    const r = el.getBoundingClientRect();
    const d = Math.abs(r.left + r.width / 2 - center);
    if (d < best) [best, nearest] = [d, i];
  });
  now.textContent = pad(nearest + 1);
}

let ticking = false;
addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { update(); ticking = false; });
}, { passive: true });
addEventListener("resize", layout);
addEventListener("load", layout);
isMobile.addEventListener("change", layout);
document.fonts?.ready.then(layout);
layout();

/* ---------- スクロールで表示 ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add("is-in");
    io.unobserve(target);
  });
}, { threshold: 0.2 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- 拡大表示 ---------- */
const lb = $(".lightbox");
const lbFigure = $(".lightbox__figure", lb);
let current = 0;

function show(i) {
  current = (i + works.length) % works.length;
  const work = works[current];
  const img = $("img", work).cloneNode();
  const cap = document.createElement("figcaption");
  img.removeAttribute("loading");
  cap.innerHTML = `<b><em>${pad(current + 1)}</em> / ${total}</b>${$(".work__cap", work)?.innerHTML ?? ""}`;
  lbFigure.replaceChildren(img, cap);
}

works.forEach((work, i) => {
  $("a", work).addEventListener("click", (e) => {
    e.preventDefault();
    show(i);
    lb.showModal();
  });
});

lb.addEventListener("click", (e) => {
  const action = e.target.closest("[data-lb]")?.dataset.lb;
  if (action === "prev") show(current - 1);
  else if (action === "next") show(current + 1);
  else if (action === "close" || e.target === lb || e.target.matches(".lightbox__figure")) lb.close();
});
lb.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});
