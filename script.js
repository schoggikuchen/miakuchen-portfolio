const NS = "http://www.w3.org/2000/svg";
const el = (name, attrs = {}, parent) => {
  const e = document.createElementNS(NS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.append(e);
  return e;
};
const polar = (w, r) => [r * Math.cos(w), r * Math.sin(w)];

const overlay = document.getElementById("overlay");
const beschriftung = document.getElementById("beschriftung");
const standard = "Such dir ein Stück aus.";
let letzterFokus = null;
let aktiveMedien = [];
let aktiverIndex = 0;

document.getElementById("name").textContent = PORTFOLIO.name;
document.getElementById("untertitel").textContent = PORTFOLIO.untertitel;
document.title = PORTFOLIO.name + " – Portfolio";
beschriftung.textContent = standard;

const R = 100;

/* ---------- Teller mit Spitzendeckchen ---------- */
const tellerG = document.getElementById("teller-g");
el("ellipse", { cx: 3, cy: 9, rx: 122, ry: 120, fill: "rgba(40,70,80,.28)", filter: "url(#schatten)" }, tellerG);
el("circle", { r: 124, fill: "url(#teller)" }, tellerG);
for (let i = 0; i < 40; i++) {
  const [x, y] = polar((i / 40) * 2 * Math.PI, 114);
  el("circle", { cx: x, cy: y, r: 3.2, fill: "none", stroke: "#DCE5E8", "stroke-width": 1 }, tellerG);
}
el("circle", { r: 108, fill: "none", stroke: "#E4EAEC", "stroke-width": 1 }, tellerG);

/* ---------- Tortenstücke ---------- */
const stuecke = document.getElementById("stuecke");
const n = ARBEITEN.length;

ARBEITEN.forEach((arbeit, i) => {
  const start = (i / n) * 2 * Math.PI - Math.PI / 2;
  const ende = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
  const mitte = (start + ende) / 2;
  const [x1, y1] = polar(start, R);
  const [x2, y2] = polar(ende, R);
  const d = n === 1
    ? `M ${R} 0 A ${R} ${R} 0 1 1 ${-R} 0 A ${R} ${R} 0 1 1 ${R} 0 Z`
    : `M 0 0 L ${x1} ${y1} A ${R} ${R} 0 ${ende - start > Math.PI ? 1 : 0} 1 ${x2} ${y2} Z`;
  const [dx, dy] = polar(mitte, 7);

  const g = el("g", { class: "stueck", tabindex: 0, role: "button", "aria-label": arbeit.titel }, stuecke);
  g.style.setProperty("--x", dx + "px");
  g.style.setProperty("--y", dy + "px");

  el("path", { d, class: "schatten" }, g);
  el("path", { d, class: "tuch", fill: "url(#kuppel)", filter: "url(#marzipan)" }, g);
  const [tx, ty] = polar(mitte, R * 0.68);
  el("text", { x: tx, y: ty }, g).textContent = arbeit.titel;

  const zeigen = () => (beschriftung.textContent = arbeit.titel);
  const zuruecksetzen = () => (beschriftung.textContent = standard);
  g.addEventListener("mouseenter", zeigen);
  g.addEventListener("focus", zeigen);
  g.addEventListener("mouseleave", zuruecksetzen);
  g.addEventListener("blur", zuruecksetzen);
  g.addEventListener("click", () => oeffnen(arbeit, g));
  g.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); oeffnen(arbeit, g); }
  });
});

/* ---------- Marzipanrose obendrauf ---------- */
const rose = document.getElementById("rose");
rose.setAttribute("pointer-events", "none");
el("circle", { r: 26, fill: "rgba(60,90,50,.25)", cx: 1.5, cy: 2.5 }, rose);
[[24, 9, 0], [18, 7, 20], [13, 5, 40], [8, 3, 10]].forEach(([r, anzahl, versatz]) => {
  for (let k = 0; k < anzahl; k++) {
    const winkel = versatz + (k / anzahl) * 360;
    const blatt = el("ellipse", {
      cx: 0, cy: -r * 0.55, rx: r * 0.5, ry: r * 0.62,
      fill: "url(#rosa)", stroke: "#C9567F", "stroke-width": 0.6,
      transform: `rotate(${winkel})`,
    }, rose);
  }
});
el("path", { d: "M0 0 m-2.5 0 a2.5 2.5 0 1 1 5 0 a4.5 4.5 0 1 1 -9 0", fill: "none", stroke: "#B94874", "stroke-width": 1, "stroke-linecap": "round" }, rose);
el("ellipse", { cx: -7, cy: -9, rx: 4, ry: 2.2, fill: "rgba(255,255,255,.45)", transform: "rotate(-35 -7 -9)" }, rose);

/* ---------- Puderzucker ---------- */
const puder = document.getElementById("puder");
puder.setAttribute("pointer-events", "none");
let zufall = 7;
const rnd = () => ((zufall = (zufall * 9301 + 49297) % 233280) / 233280);
for (let i = 0; i < 70; i++) {
  const w = rnd() * 2 * Math.PI, r = 26 + rnd() * 22;
  const [x, y] = polar(w, r);
  el("circle", { cx: x, cy: y, r: 0.4 + rnd() * 0.9, fill: "#fff", opacity: 0.65 }, puder);
}

/* ---------- Fenster ---------- */
function zeigeMedium(index) {
  aktiverIndex = (index + aktiveMedien.length) % aktiveMedien.length;
  const medium = aktiveMedien[aktiverIndex];
  const bild = document.getElementById("w-bild");
  const video = document.getElementById("w-video");
  const controls = document.getElementById("medien-controls");

  controls.hidden = aktiveMedien.length < 2;
  document.getElementById("medien-zaehler").textContent = `${aktiverIndex + 1} / ${aktiveMedien.length}`;

  if (medium.typ === "video") {
    bild.hidden = true;
    video.hidden = false;
    video.classList.toggle("video-contain", medium.fit === "contain");
    video.src = medium.src;
    video.load();
    video.play().catch(() => {});
  } else {
    video.pause();
    video.classList.remove("video-contain");
    video.removeAttribute("src");
    video.load();
    video.hidden = true;
    bild.hidden = false;
    bild.src = medium.src;
    bild.alt = medium.alt || document.getElementById("w-titel").textContent;
  }
}
function oeffnen(arbeit, quelle) {
  letzterFokus = quelle;
  aktiveMedien = arbeit.medien || (arbeit.video
    ? [{ typ: "video", src: arbeit.video, fit: arbeit.videoFit }]
    : [{ typ: "bild", src: arbeit.bild }]);
  document.getElementById("w-titel").textContent = arbeit.titel;
  document.getElementById("w-jahr").textContent = arbeit.jahr || "";
  document.getElementById("w-text").textContent = arbeit.text;
  zeigeMedium(0);
  overlay.hidden = false;
  document.getElementById("zu").focus();
}
function schliessen() {
  document.getElementById("w-video").pause();
  overlay.hidden = true;
  if (letzterFokus) letzterFokus.focus();
}
document.getElementById("zu").addEventListener("click", schliessen);
document.getElementById("medien-zurueck").addEventListener("click", () => zeigeMedium(aktiverIndex - 1));
document.getElementById("medien-weiter").addEventListener("click", () => zeigeMedium(aktiverIndex + 1));
overlay.addEventListener("click", (e) => { if (e.target === overlay) schliessen(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !overlay.hidden) schliessen(); });
