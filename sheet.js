// Reads the taken nights from the Google Sheet named in data.js. The sheet holds
// homes and dates only, never guests, because anyone with its link can read it.
const DATES = { ready: false, failed: false, problems: [], redraw() {} };

function readCsv(text) {
  const rows = []; let row = [], cell = "", quoted = false;
  text = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
    else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const plain = s => String(s || "").trim().replace(/\s+/g, " ").toLowerCase();

// Reads 12 Jan 2027, Tue 12 January 2027, 2027-01-12 and 25/01/2027. A date like
// 5/1/2027 could be May or January, so it is never guessed.
function readDate(s) {
  let m, y, mo, d;
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) [, y, mo, d] = m;
  else if ((m = s.match(/^(?:[a-z]+,? )?(\d{1,2})[ -]([a-z]{3})[a-z]*\.?,?[ -](\d{4})$/i))) { [, d, mo, y] = m; mo = "janfebmaraprmayjunjulaugsepoctnovdec".indexOf(mo.toLowerCase()) / 3 + 1; }
  else if ((m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))) {
    [, d, mo, y] = m;
    if (+mo > 12) [d, mo] = [mo, d]; else if (+d <= 12 && d !== mo) return "";
  } else return "";
  const x = new Date(+y, mo - 1, +d);
  return x.getFullYear() === +y && x.getMonth() === mo - 1 && x.getDate() === +d ? iso(x) : "";
}

function datesFrom(text) {
  const [head = [], ...rows] = readCsv(text), names = head.map(plain), taken = [], problems = [];
  const [home, from, to] = ["home", "check in", "check out"].map(n => names.indexOf(n));
  if (Math.min(home, from, to) < 0) throw Error("the sheet needs the columns Home, Check in and Check out");
  rows.forEach((r, i) => {
    const [n, x, y] = [home, from, to].map(k => plain(r[k])); if (!n && !x && !y) return;
    const h = HOMES.find(h => plain(h.name) === n), a = readDate(x), b = readDate(y);
    if (!h || !a || !b || b <= a) problems.push(`Row ${i + 2} is not crossed out: ${!h ? `no home is called "${r[home]}"` : "check the dates"}.`);
    else taken.push([h.id, a, b]);
  });
  return { taken, problems };
}

let checking = null;
function checkDates() {
  const id = (SITE.sheet.match(/\/d\/([\w-]{20,})/) || [])[1]; if (!id) return;
  return checking ||= (async () => {
    try {
      const r = await fetch(`https://docs.google.com/spreadsheets/d/${id}/export?format=csv`, { cache: "no-store", signal: AbortSignal.timeout(10000) });
      if (!r.ok || !/csv/.test(r.headers.get("content-type") || "")) throw Error("Google did not send the sheet");
      const got = datesFrom(await r.text()), changed = !DATES.ready || JSON.stringify(got.taken) !== JSON.stringify(BOOKED);
      DATES.ready = true; DATES.failed = false; DATES.problems = got.problems;
      got.problems.forEach(p => console.warn(p));
      if (changed) { BOOKED.splice(0, BOOKED.length, ...got.taken); DATES.redraw(); }
    } catch (e) {
      // Dates read earlier stay on the page, so one lost connection does not open them.
      console.warn("Taken nights could not be read: " + e.message);
      if (!DATES.ready && !DATES.failed) { DATES.failed = true; DATES.redraw(); }
    }
  })().finally(() => { checking = null; });
}
// Looks again every minute while the page is open, and when a guest comes back to it.
function watchDates(redraw) {
  DATES.redraw = redraw; checkDates();
  setInterval(() => { if (!document.hidden) checkDates(); }, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) checkDates(); });
  addEventListener("pageshow", e => { if (e.persisted) checkDates(); });
}
