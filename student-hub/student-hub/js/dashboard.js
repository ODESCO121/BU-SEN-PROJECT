// ── QUOTES ──
const QUOTES = [
  { t: "The secret of getting ahead is getting started.", a: "Mark Twain" },
  { t: "Success is the sum of small efforts, repeated day in and day out.", a: "Robert Collier" },
  { t: "Don't watch the clock; do what it does. Keep going.", a: "Sam Levenson" },
  { t: "Education is the passport to the future.", a: "Malcolm X" },
  { t: "The expert in anything was once a beginner.", a: "Helen Hayes" },
  { t: "Push yourself, because no one else is going to do it for you.", a: "Anonymous" },
  { t: "It always seems impossible until it's done.", a: "Nelson Mandela" },
  { t: "Hard work beats talent when talent doesn't work hard.", a: "Tim Notke" },
  { t: "Believe you can and you're halfway there.", a: "Theodore Roosevelt" },
  { t: "Your only limit is your mind.", a: "Anonymous" },
  { t: "The beautiful thing about learning is that no one can take it away from you.", a: "B.B. King" },
  { t: "Study hard, for the well is deep and our brains are shallow.", a: "Richard Baxter" },
  { t: "Don't let what you cannot do interfere with what you can do.", a: "John Wooden" },
  { t: "An investment in knowledge pays the best interest.", a: "Benjamin Franklin" },
  { t: "The more that you read, the more things you will know.", a: "Dr. Seuss" },
];

let quoteIdx = Math.floor(Math.random() * QUOTES.length);

window.newQuote = function () {
  quoteIdx = (quoteIdx + 1) % QUOTES.length;
  const q = QUOTES[quoteIdx];
  const el = document.getElementById('quote-text');
  const au = document.getElementById('quote-author');
  if (el) el.textContent = `"${q.t}"`;
  if (au) au.textContent = `— ${q.a}`;
};

// Set initial quote
(function () {
  const q = QUOTES[quoteIdx];
  const el = document.getElementById('quote-text');
  const au = document.getElementById('quote-author');
  if (el) el.textContent = `"${q.t}"`;
  if (au) au.textContent = `— ${q.a}`;
})();

// ── TABS ──
window.showTab = function (id, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.ntab').forEach(t => t.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
  if (btn) btn.classList.add('active');
};

// ── TIMETABLE DAY SWITCH ──
window.switchDay = function (day, btn) {
  document.querySelectorAll('.day-view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.dtab').forEach(t => t.classList.remove('active'));
  const dv = document.getElementById('dv-' + day);
  if (dv) dv.classList.add('active');
  if (btn) btn.classList.add('active');
};

// ── MOOD ──
window.selectMood = function (btn) {
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
};
