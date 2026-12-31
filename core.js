const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const params = new URLSearchParams(location.search);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDay = (s, n = 1) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const today = iso(new Date());
const nights = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const human = s => parse(s).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" }).replace(",", "");
const short = s => parse(s).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");
const money = n => "KSh " + n.toLocaleString("en-KE");
const many = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const homeOf = id => HOMES.find(h => h.id === id);
const size = h => `${many(h.guests, "guest")}, ${many(h.beds, "bedroom")}, ${many(h.baths, "bathroom")}`;
const photo = (h, more = "") => `<img src="photos/${h.id}.jpg" alt="${esc(h.name)}" width="960" height="624" ${more}>`;
const wa = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const first = name => name.split(" ")[0];
const toHost = b => b.total - Math.round(b.total * SITE.commission);
const goodDate = s => /^\d{4}-\d\d-\d\d$/.test(s || "") && iso(parse(s)) === s && s >= today ? s : "";

// The design keeps its bookings in this browser only, so the guest, host and office screens agree.
const KEY = "voispace-design";
const DB = (() => {
  let old = {};
  try { old = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  if (old.day === today) return old;
  const mine = (old.bookings || []).filter(b => b.mine);
  const taken = (h, a, b) => mine.some(m => m.home === h && !m.cancelled && a < m.to && b > m.from);
  const sample = SAMPLE.map(([home, start, n, name, guests, arriving, hostPaid], i) => {
    const from = addDay(today, start);
    return { id: "VS" + (1031 + i), home, from, to: addDay(from, n), guests, name, phone: "0700 555 0" + (11 + i), arriving, total: homeOf(home).price * n, hostPaid };
  }).filter(b => !taken(b.home, b.from, b.to));
  return { day: today, next: old.next || 1038, bookings: [...sample, ...mine], blocks: old.blocks || { "acacia-cabin": [addDay(today, 3), addDay(today, 4)] } };
})();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch {} };
save();
const bookingOn = (home, d) => DB.bookings.find(b => b.home === home && !b.cancelled && d >= b.from && d < b.to);
const blocked = (home, d) => (DB.blocks[home] || []).includes(d);
const free = (home, d) => d >= today && !bookingOn(home, d) && !blocked(home, d);
const freeAll = (home, a, b) => { for (let d = a; d < b; d = addDay(d)) if (!free(home, d)) return false; return true; };
const canStart = (home, d) => freeAll(home, d, addDay(d, SITE.minNights));
const canStay = (home, a, b) => !!a && !!b && nights(a, b) >= SITE.minNights && freeAll(home, a, b);

// Draws months of day buttons. day(d) returns { cls, off, label }.
function months(el, start, count, day) {
  const now = parse(today);
  el.innerHTML = Array.from({ length: count }, (_, k) => {
    const f = new Date(now.getFullYear(), now.getMonth() + start + k, 1), y = f.getFullYear(), m = f.getMonth();
    return `<div class="month"><b>${f.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</b><div class="days">${["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(x => `<i>${x}</i>`).join("")}${"<span></span>".repeat((f.getDay() + 6) % 7)}${Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => {
      const d = iso(new Date(y, m, i + 1)), x = day(d);
      return `<button type="button" data-d="${d}" class="${x.cls || ""}" ${x.off ? "disabled" : ""} aria-label="${human(d)}${x.label ? ", " + x.label : ""}">${i + 1}</button>`;
    }).join("")}</div></div>`;
  }).join("");
}

const mark = `<svg class="mark" viewBox="414 163 252 252" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="540" cy="289" r="122"/><path d="M467 323l36-57 37 40 36-40 37 57zM489 248v18"/><path d="M590 248v18" stroke="#c39c58"/><circle cx="540" cy="306" r="10" fill="#c39c58" stroke="none"/></svg>`;
const brand = `<a class="brand" href="index.html" aria-label="VoiSpace, home page">${mark}<span>VOI<em>SPACE</em></span></a>`;
const staff = document.body.dataset.staff;
$("top").innerHTML = `<div class="in">${brand}<nav aria-label="Main">${staff
  ? `<a href="host.html"${staff === "host" ? ' aria-current="page"' : ""}>Host page</a><a href="office.html"${staff === "office" ? ' aria-current="page"' : ""}>Office</a><a href="index.html">Guest site</a>`
  : `<a href="index.html#homes">Homes</a><a href="index.html#how">How it works</a><a href="list.html">List your BnB</a>`}</nav></div>`;
$("foot").innerHTML = `<div class="in"><div>${brand}<p>Your home in Voi and beyond</p></div>
  <div><h3>Guests</h3><a href="index.html#homes">Find a home</a><a href="index.html#how">How it works</a><a href="index.html#questions">Questions</a></div>
  <div><h3>BnB owners</h3><a href="list.html">List your BnB</a><a href="host.html">Host page</a><a href="office.html">VoiSpace office</a></div>
  <div><h3>Talk to us</h3><a href="tel:+${SITE.whatsapp}">${SITE.phone}</a><a href="${esc(wa("Hello VoiSpace, I have a question."))}" target="_blank" rel="noopener">WhatsApp</a></div></div>`;
