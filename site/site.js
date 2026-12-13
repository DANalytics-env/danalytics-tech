/* site.js -----------------------------------------------------------------
   Two small jobs, no libraries:
   1. Draw the hero art: five made-up "hydrographs" (river-flow lines, a nod
      to Dan's USGS years) that draw themselves in, with one gold dot riding
      the biggest peak. Every visit gets a slightly different picture.
   2. Count the app cards, so "1 app live, 3 in the workshop" updates itself
      when you add a card or flip one to Live.
   ------------------------------------------------------------------------- */
(function () {
  "use strict";

  // ---- 2. App counter ----
  const live = document.querySelectorAll("#apps .status-live").length;
  const shop = document.querySelectorAll("#apps .status-shop").length;
  const liveEl = document.getElementById("liveCount");
  const shopEl = document.getElementById("shopCount");
  if (liveEl) liveEl.textContent = live;
  if (shopEl) shopEl.textContent = shop;
  // "1 app" vs "2 apps"
  if (liveEl && live !== 1) liveEl.nextSibling.textContent = " apps live, ";

  // ---- 1. Hero art ----
  const svg = document.getElementById("heroArt");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";
  const W = 1200, H = 520;

  // A tiny random number generator with a seed, so each line is repeatable
  // inside one visit (Math.random can't be seeded).
  function rng(seed) {
    return function () {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
  }

  // Fake flow data: a calm baseline, a few storm peaks that rise fast and
  // fall slowly (that's how real rivers behave), plus a little noise.
  function hydrograph(rand, n) {
    const peaks = Array.from({ length: 3 }, () => ({ at: rand() * n, size: 0.3 + rand() * 0.7 }));
    const pts = [];
    for (let i = 0; i < n; i++) {
      let y = 0.12 + 0.05 * Math.sin(i / 9 + rand());
      for (const p of peaks) {
        const d = i - p.at;
        y += d >= 0 ? p.size * Math.exp(-d / 7) : p.size * Math.exp(d / 1.8);
      }
      pts.push(y + rand() * 0.02);
    }
    return pts;
  }

  // Turn points into a smooth curve (Catmull-Rom spline converted to SVG
  // cubic Bezier commands). This is what makes the lines look hand-drawn.
  function smoothPath(xy) {
    let d = "M" + xy[0][0].toFixed(1) + "," + xy[0][1].toFixed(1);
    for (let i = 0; i < xy.length - 1; i++) {
      const p0 = xy[i - 1] || xy[i], p1 = xy[i], p2 = xy[i + 1], p3 = xy[i + 2] || p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += "C" + [c1x, c1y, c2x, c2y, p2[0], p2[1]].map(v => v.toFixed(1)).join(",");
    }
    return d;
  }

  const lines = [
    { color: "#3FA7DD", width: 3,   alpha: 0.55 },
    { color: "#72AE5A", width: 3,   alpha: 0.5  },
    { color: "#ffffff", width: 1.5, alpha: 0.25 },
    { color: "#3FA7DD", width: 1.5, alpha: 0.3  },
    { color: "#ffffff", width: 1,   alpha: 0.18 },
  ];
  const seed = Math.floor(Math.random() * 1e6);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let best = null; // highest peak of the first line, for the gold dot

  lines.forEach((ln, k) => {
    const rand = rng(seed + k * 7919);
    const n = 70;
    const vals = hydrograph(rand, n);
    const max = Math.max(...vals);
    const base = H - 30 - k * 26;          // each line sits a little higher
    const amp = 210 - k * 22;              // and a little flatter
    const xy = vals.map((v, i) => [(i / (n - 1)) * W, base - (v / max) * amp]);
    if (k === 0) {
      // Put the gold dot on the tallest peak in the right half, away from the headline.
      let i = Math.floor(n * 0.55);
      for (let j = i; j < n - 3; j++) if (vals[j] > vals[i]) i = j;
      best = xy[i];
    }
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", smoothPath(xy));
    path.setAttribute("stroke", ln.color);
    path.setAttribute("stroke-width", ln.width);
    path.setAttribute("stroke-opacity", ln.alpha);
    svg.appendChild(path);
    if (!reduce) {
      // Draw-in trick: make the dash as long as the line, hide it, then
      // slide the dash into view.
      const len = path.getTotalLength();
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      path.getBoundingClientRect(); // makes the browser apply the start state
      path.style.transition = "stroke-dashoffset " + (2.2 + k * 0.35) + "s cubic-bezier(.3,.6,.2,1) " + (k * 0.15) + "s";
      path.style.strokeDashoffset = 0;
    }
  });

  // The gold dot: the "win" on the chart (the biggest peak).
  if (best) {
    const halo = document.createElementNS(NS, "circle");
    halo.setAttribute("cx", best[0]); halo.setAttribute("cy", best[1]); halo.setAttribute("r", 16);
    halo.setAttribute("fill", "#FFD76A"); halo.setAttribute("fill-opacity", "0.18");
    const dot = document.createElementNS(NS, "circle");
    dot.setAttribute("class", "dot");
    dot.setAttribute("cx", best[0]); dot.setAttribute("cy", best[1]); dot.setAttribute("r", 6);
    [halo, dot].forEach(c => {
      if (!reduce) { c.style.opacity = 0; c.style.transition = "opacity .6s ease 2.2s"; }
      svg.appendChild(c);
      if (!reduce) { c.getBoundingClientRect(); c.style.opacity = 1; }
    });
  }
})();

// ---- Funding bars on the "Fund one" board ----
// Each card says data-raised="120" data-goal="500" (dollars). This turns
// those two numbers into the bar width and the "$120 of $500" text, so
// updating a card means editing two numbers in index.html.
(function () {
  const usd = n => "$" + Number(n).toLocaleString("en-US");
  document.querySelectorAll(".fund-card[data-goal]").forEach(card => {
    const raised = Number(card.dataset.raised) || 0;
    const goal = Number(card.dataset.goal) || 0;
    if (goal <= 0) return; // placeholder card: leave the text as written
    const pct = Math.min(100, Math.round(raised / goal * 100));
    card.querySelector(".bar span").style.width = pct + "%";
    card.querySelector(".raised").textContent = usd(raised);
    card.querySelector(".goal").textContent = usd(goal);
  });
})();
