/* ---------- MINZy 3D Design Generator (2026-12-26) ----------
   Source of the ZG3 block inside main.js (run studio3d/build.py after editing).
   Reuses the MINZy 3D engine: zt3Make / zt3Render / ZT3_B models and the brand engine (zbr). */
ZT3_VIEWS.plan = [0, 1.45];
var ZG3_LAYOUTS = [
  { k: "signature", name: "Signature portal", why: "The MINDz house shape: tapered brand wings, a lit sign on top and a backlit graphic behind." },
  { k: "grand", name: "Grand canopy", why: "A full brand roof with lit fascia, screens and lounge seats: the flagship sponsor stand." },
  { k: "flow", name: "Soft frame", why: "One thick rounded frame holds the hero message like a giant screen. Calm, premium and very photographable." },
  { k: "halo", name: "Halo ring", why: "A hanging lit ring marks the stand from far away and gathers people in the middle." },
  { k: "wave", name: "Curved wave", why: "A curved wall wraps the visitor in the campaign, with light ribbons that lead the eye." },
  { k: "arches", name: "Arch walk-in", why: "Stepped arches create depth and pull visitors inward. A ready photo spot." },
  { k: "stations", name: "Three stations", why: "Discover, Play, Win: a clear visitor journey the client can count and report." },
  { k: "slats", name: "Fin wall", why: "Vertical fins with a round logo medallion: warm, textured and elegant." },
  { k: "cube", name: "Modular grid", why: "A light frame of cubes with printed tiles. Reusable and easy to resize for the next event." },
  { k: "portal", name: "Portal", why: "A framed entrance that reads from across the hall and pulls visitors to one hero message." },
  { k: "canopy", name: "Canopy lounge", why: "A lit ceiling over an open floor: inviting, good for conversations with doctors and buyers." },
  { k: "box", name: "Gallery box", why: "Three wrapped walls for a focused, premium space where products and screens get full attention." },
  { k: "tower", name: "Brand tower", why: "A tall branded tower makes the stand easy to find, with a clear counter underneath." },
  { k: "island", name: "Open island", why: "A central core with a high sign, open to traffic from every side." }
];
/* five looks, from the MINDz samples and the Behance study: they drive structure colour, light colour, artwork and floor */
var ZG3_LOOKS = {
  clean: { l: "Clean medical", art: "light", floor: "light", cw: 0, sc: 0, led: "#ffffff", body: null },
  luxe: { l: "Dark luxury", art: "dark", floor: "dark", cw: 1, sc: 1, led: "#ffbe63", body: "#17181d" },
  warm: { l: "Warm natural", art: "warm", floor: "wood", cw: 0, sc: 0, led: "#ffd29a", body: "#e6d8c0" },
  neon: { l: "Neon tech", art: "neon", floor: "dark", cw: 1, sc: 1, led: "brand", body: "deep" },
  bold: { l: "Bold graphic", art: "bold", floor: "light", cw: 2, sc: 0, led: "#ffffff", body: null }
};
var ZG3_ORDER = ["clean", "luxe", "warm", "neon", "bold"];
/* brand palette by role, art-director split: P leads, S gives structure, A and B are accents */
function zg3Pal(o, brand) {
  var rest = (o && o.pal || []).filter(function (c, i) { return zsHexOk(c) && i > 0 && c.toLowerCase() !== brand.toLowerCase(); });
  return { own: !!rest.length, fourth: rest.length > 2, P: brand, S: rest[0] || zsMix(brand, "#05070d", 0.55), A: rest[1] || (rest[0] ? zsMix(rest[0], "#ffffff", 0.35) : zsMix(brand, "#ffffff", 0.45)), B: rest[2] || zsMix(brand, "#ffffff", 0.7) };
}
function zg3SetLook(X, o) {
  var L = ZG3_LOOKS[o.look] || ZG3_LOOKS.clean;
  var C = X.pal = zg3Pal(o, X.brand); X.ac2 = C.A;
  X.lk = { art: L.art, led: L.led === "brand" ? zsMix(C.A, "#ffffff", 0.2) : C.own && o.look === "luxe" ? zsMix(C.A, "#ffffff", 0.15) : L.led, body: L.body === "deep" ? zsMix(zsLum(C.S) < zsLum(C.P) ? C.S : C.P, "#05070d", 0.55) : (L.body || X.brand) };
  if (L.body) { X.trim = X.lk.body; X.main = X.lk.body; X.surf = X.lk.body; }
}
var ZG3_STYLES = [{ k: "mix", l: "Auto mix" }].concat(ZG3_ORDER.map(function (k) { return { k: k, l: ZG3_LOOKS[k].l }; }));
var ZG3_SIZES = [["auto", "Auto"], ["3x2", "3 × 2 m"], ["3x3", "3 × 3 m"], ["6x3", "6 × 3 m"], ["6x4", "6 × 4 m"], ["custom", "Custom"]];
var ZG3_NEEDS = [["counter", "Reception counter"], ["screen", "Screen"], ["shelves", "Product shelves"], ["meeting", "Meeting area"], ["game", "Game / activation"], ["storage", "Storage room"], ["plants", "Plants"]];
var ZG3_ITEMS = {
  giveaway: [["notebook", "Notebook", "notebook", 0], ["mug", "Mug", "cup", 0], ["papercup", "Paper cup", "cup", 1], ["tote", "Tote bag", "tote", 0], ["paperbag", "Paper bag", "tote", 1], ["tshirt", "T-shirt", "shirt", 0], ["polo", "Polo uniform", "shirt", 1], ["cap", "Cap", "cap", 0], ["bottle", "Bottle", "bottles", 0], ["badge", "Badge & lanyard", "badge", 0], ["usb", "USB drive", "usb", 0], ["powerbank", "Power bank", "usb", 1], ["giftbox", "Gift box", "giftbox", 1], ["kit", "Welcome kit", "giftbox", 0]],
  event: [["gate", "Entrance gate", "zgevent", 0], ["stage", "Stage", "zgevent", 0], ["backdrop", "Backdrop / photo wall", "zgevent", 0], ["regdesk", "Registration desk", "zgevent", 0], ["podium", "Podium", "zgevent", 0], ["rollup", "Roll-ups", "zgevent", 0], ["signage", "Direction signs", "zgevent", 0], ["photocorner", "Photo corner", "photo360", 1], ["table", "Table setup", "table", 0], ["flags", "Flags", "flags", 0]]
};
var ZG3_DIRS = [
  { name: "Clean white", why: "Logo first on white. Safe, corporate and easy to print.", cw: 0, sc: 0, art: "logo", shift: 0 },
  { name: "Brand bold", why: "The brand colour carries every piece, so the set reads as one family.", cw: 2, sc: 0, art: "auto", shift: 0 },
  { name: "Dark premium", why: "Deep base with the brand colour as accent, for VIP and launch events.", cw: 1, sc: 1, art: "auto", shift: 0 },
  { name: "Key visual", why: "Campaign artwork leads and the logo signs it off.", cw: 0, sc: 2, art: "design", shift: 0 },
  { name: "Alternative forms", why: "Different shapes of the same items, in case the client wants something less usual.", cw: 2, sc: 0, art: "auto", shift: 1 }
];

/* ----- warehouse items that can be placed in a design (sizes as listed in Z Cloud inventory) ----- */
var ZG3_WH = [
  { code: "MZ-WH-0005", l: "Entrance gate", k: "gate", w: 2.4, h: 2.25, d: 0.15, brand: true },
  { code: "MZ-WH-0003", l: "Counter 1", k: "counter", w: 1.2, h: 0.9, d: 0.45, brand: true },
  { code: "MZ-WH-0004", l: "Counter 2", k: "counter", w: 1.17, h: 0.81, d: 0.58, brand: true },
  { code: "MZ-WH-0010", l: "Podium 1", k: "podium", w: 0.55, h: 1.38, d: 0.65, brand: true },
  { code: "MZ-WH-0011", l: "Podium 2", k: "podium", w: 0.5, h: 1.27, d: 0.6, brand: true },
  { code: "MZ-WH-0025", l: "Podium step", k: "step", w: 0.55, h: 0.14, d: 0.4 },
  { code: "MZ-WH-0020", l: "Screen stand", k: "stand", w: 1.22, h: 1.7, d: 0.57, brand: true },
  { code: "MZ-WH-0021", l: "Speaker tables", k: "side", w: 0.34, h: 0.62, d: 0.4, brand: true },
  { code: "MZ-WH-0019", l: "Poufs", k: "pouf", w: 0.5, h: 0.4, d: 0.5, brand: true },
  { code: "MZ-WH-0014", l: "Round tables", k: "table", w: 0.72, h: 0.75, d: 0.72 },
  { code: "MZ-WH-0015", l: "High chairs, black", k: "chair", w: 0.4, h: 0.75, d: 0.4, color: "#15161a" },
  { code: "MZ-WH-0036", l: "High chairs, white", k: "chair", w: 0.4, h: 0.75, d: 0.4, color: "#f3f3f1" },
  { code: "MZ-WH-0016", l: "Low chairs", k: "low", w: 0.55, h: 0.75, d: 0.55 },
  { code: "MZ-WH-0012", l: "Display base, large", k: "base", w: 2, h: 0.42, d: 1, brand: true },
  { code: "MZ-WH-0013", l: "Display base, slim", k: "base", w: 1.5, h: 0.3, d: 0.4, brand: true },
  { code: "MZ-WH-0022", l: "Direction signs", k: "dsign", w: 0.6, h: 1.25, d: 0.3, brand: true },
  { code: "MZ-WH-0023", l: "Flower pots", k: "pot", w: 0.3, h: 0.9, d: 0.3 },
  { code: "MZ-WH-0035", l: "Blue tree pots", k: "pot", w: 0.35, h: 1.1, d: 0.35, color: "#1f4fa8" },
  { code: "MZ-WH-0001", l: "LED bars", k: "ledbar", w: 0.08, h: 1.2, d: 0.08 }
];
var ZG3_WHM = {}; ZG3_WH.forEach(function (x) { ZG3_WHM[x.code] = x; });
function zg3Max(code, stock) { var st = (stock || []).filter(function (x) { return x.code === code; })[0]; return Math.min(12, st ? st.available : (stock && stock.length ? 1 : 12)); }
/* put the chosen warehouse items inside the footprint: each takes the first free spot of its preferred ones */
function zg3Place(o, w, d, h, FH, bz) {
  var out = [], taken = [], sel = o.stock || {};
  function hit(x, z, iw, id) { return taken.some(function (t) { return Math.abs(t[0] - x) * 2 < t[2] + iw && Math.abs(t[1] - z) * 2 < t[3] + id; }); }
  function spot(it, prefs) {
    var iw = it.w, id = it.d, mx = Math.max(0, w / 2 - iw / 2 - 0.04), mz = Math.max(0, d / 2 - id / 2 - 0.04), i, x, z;
    var all = prefs.slice(); for (z = mz; z >= -mz - 0.001; z -= 0.3) for (x = -mx; x <= mx + 0.001; x += 0.3) all.push([x / (mx || 1), z / (mz || 1)]);
    for (i = 0; i < all.length; i++) { x = all[i][0] * mx; z = Math.max(all[i][1] * mz, -d / 2 + 0.35 + id / 2); if (!hit(x, z, iw, id)) { taken.push([x, z, iw, id]); return [x, z]; } }
    return null;
  }
  var PREF = { counter: [[-0.8, 0.85], [0.8, 0.85], [0, 0.85]], podium: [[0.55, 0.8], [-0.55, 0.8]], step: [[0.55, 0.45]], stand: [[0.75, -0.3], [-0.75, -0.3]], base: [[0, 0.3], [0, -0.3], [0, 0.9]], table: [[0.6, 0.2], [-0.6, 0.2]],
    chair: [[0.4, 0.2], [0.85, 0.2], [-0.4, 0.2], [-0.85, 0.2]], low: [[0.35, 0], [0.9, 0.1], [-0.35, 0], [-0.9, 0.1]], pouf: [[-0.5, 0.15], [-0.75, 0.35], [-0.3, 0.3], [0.5, 0.15], [0.75, 0.35], [0.3, 0.3]], side: [[0.95, -0.1], [-0.95, -0.1]],
    dsign: [[-1, 1], [1, 1]], pot: [[-1, 1], [1, 1], [-1, -0.6], [1, -0.6]], ledbar: [[-1, 0.5], [1, 0.5], [-1, -0.5], [1, -0.5]] };
  ZG3_WH.forEach(function (it) {
    var n = Math.max(0, Math.min(12, +sel[it.code] || 0)), i;
    for (i = 0; i < n; i++) {
      if (it.k === "gate") { if (i) break; var gw = w >= 4 ? 3.6 : 2.4; gw = Math.min(gw, w); out.push({ t: "stock", code: it.code, k: "gate", name: it.l, w: gw, h: 2.25, d: 0.15, x: 0, y: FH, z: d / 2 - 0.1 }); taken.push([-gw / 2 + 0.3, d / 2 - 0.1, 0.6, 0.15], [gw / 2 - 0.3, d / 2 - 0.1, 0.6, 0.15]); continue; }
      var q = spot(it, PREF[it.k] || []); if (q) out.push({ t: "stock", code: it.code, k: it.k, name: it.l, w: it.w, h: it.h, d: it.d, x: q[0], y: FH, z: q[1], color: it.color });
      else out.push({ t: "nofit", code: it.code, name: it.l });
    }
  });
  return out;
}
function zg3BuildStock(X, p) {
  var T = X.T, wh = X.mat("#f4f5f7", { roughness: 0.35 }), ac = X.mat(X.ac, { roughness: 0.4 }), dk = X.mat("#16171c", { roughness: 0.5 }), x = p.x, y = p.y, z = p.z;
  function face(W, H, fx, fy, fz) { zg3FacePanel(X, W, H, fx, fy, fz, 0, "plate"); }
  if (p.k === "gate") { [-1, 1].forEach(function (s) { X.box(0.6, p.h, p.d, ac, x + s * (p.w / 2 - 0.3), y, z); face(0.5, 0.5, x + s * (p.w / 2 - 0.3), y + 1.2, z + p.d / 2 + 0.008); }); X.box(p.w, 0.6, p.d, wh, x, y + p.h, z); face(Math.min(1.8, p.w * 0.6), 0.48, x, y + p.h + 0.06, z + p.d / 2 + 0.008); }
  else if (p.k === "counter" || p.k === "podium" || p.k === "side") { X.box(p.w, p.h, p.d, wh, x, y, z); X.box(p.w + 0.03, 0.03, p.d + 0.03, ac, x, y + p.h, z); face(p.w * 0.84, Math.min(p.h * 0.6, p.w * 0.7), x, y + p.h * 0.22, z + p.d / 2 + 0.008); }
  else if (p.k === "base") { X.box(p.w, p.h, p.d, wh, x, y, z); face(Math.min(p.w * 0.6, p.h * 3.4), p.h * 0.7, x, y + p.h * 0.15, z + p.d / 2 + 0.008); [-0.3, 0.3].forEach(function (k) { zt3Spot(X, x + k * p.w, y + p.h + 0.05, z + p.d * 0.3, 0); }); }
  else if (p.k === "step") X.box(p.w, p.h, p.d, ac, x, y, z);
  else if (p.k === "stand") { X.box(0.55, 0.04, 0.45, wh, x, y, z); X.box(0.12, 1.1, 0.08, wh, x, y, z - 0.06); zt3Tv(X, p.w, 0.7, x, y + 0.95, z, 0); }
  else if (p.k === "pouf") { X.rbox(p.w, p.h, p.d, 0.06, wh, x, y, z, 0); face(0.34, 0.2, x, y + 0.1, z + p.d / 2 + 0.008); }
  else if (p.k === "table") { X.cyl(0.36, 0.36, 0.03, wh, x, y + 0.72, z, 40); X.cyl(0.035, 0.035, 0.72, X.metal(), x, y, z, 16); X.cyl(0.24, 0.24, 0.02, X.metal(), x, y, z, 32); }
  else if (p.k === "chair") { zt3Stool(X, x, z, p.color); }
  else if (p.k === "low") { var m = X.mat("#eceae5", { roughness: 0.6 }); X.rbox(0.48, 0.08, 0.46, 0.03, m, x, y + 0.4, z, 0); X.box(0.48, 0.36, 0.06, m, x, y + 0.46, z - 0.22); [[-0.2, -0.19], [0.2, -0.19], [-0.2, 0.19], [0.2, 0.19]].forEach(function (q) { X.cyl(0.018, 0.014, 0.4, X.metal(), x + q[0], y, z + q[1], 10); }); }
  else if (p.k === "dsign") { X.box(0.4, 0.11, 0.3, dk, x, y, z); X.box(0.6, 1.1, 0.03, ac, x, y + 0.11, z); face(0.5, 0.3, x, y + 0.82, z + 0.025); }
  else if (p.k === "pot") { X.cyl(p.w / 2, p.w / 3, p.h * 0.38, p.color ? X.mat(p.color) : wh, x, y, z, 24); [[0, 0.56, 0, 0.17], [-0.07, 0.48, 0.04, 0.11], [0.08, 0.5, -0.02, 0.11], [0, 0.73, 0.02, 0.11]].forEach(function (q) { X.sph(q[3] * p.h, X.mat("#3f7d46", { roughness: 0.8 }), x + q[0] * p.h, y + q[1] * p.h, z + q[2] * p.h); }); }
  else if (p.k === "ledbar") { X.box(0.14, 0.05, 0.14, dk, x, y, z); X.box(0.06, p.h, 0.06, X.glow(X.ac), x, y + 0.05, z); }
}

/* ----- new shapes ----- */
function zg3Frame(X, W, H, t, r, depth, mat, x, y, z, grp) { /* rounded rectangle frame standing on y */
  var T = X.T; function rr(path, w, h, rad, y0) { var x0 = -w / 2; path.moveTo(x0 + rad, y0); path.lineTo(x0 + w - rad, y0); path.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + rad); path.lineTo(x0 + w, y0 + h - rad); path.quadraticCurveTo(x0 + w, y0 + h, x0 + w - rad, y0 + h); path.lineTo(x0 + rad, y0 + h); path.quadraticCurveTo(x0, y0 + h, x0, y0 + h - rad); path.lineTo(x0, y0 + rad); path.quadraticCurveTo(x0, y0, x0 + rad, y0); }
  var s = new T.Shape(); rr(s, W, H, r, 0); var hole = new T.Path(); rr(hole, W - t * 2, H - t * 2, Math.max(0.05, r - t * 0.5), t); s.holes.push(hole);
  var g = new T.ExtrudeGeometry(s, { depth: depth, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 24 }); g.translate(0, 0, -depth / 2);
  return X.add(new T.Mesh(g, mat), x, y, z, 0, grp);
}
function zg3ArchShape(X, W, H, t, depth, mat, x, y, z) {
  var T = X.T, R = W / 2, ri = R - t, top = Math.max(0.2, H - R), s = new T.Shape();
  s.moveTo(-R, 0); s.lineTo(-R, top); s.absarc(0, top, R, Math.PI, 0, true); s.lineTo(R, 0); s.lineTo(ri, 0); s.lineTo(ri, top); s.absarc(0, top, ri, 0, Math.PI, false); s.lineTo(-ri, 0); s.lineTo(-R, 0);
  var g = new T.ExtrudeGeometry(s, { depth: depth, bevelEnabled: false, curveSegments: 48 }); g.translate(0, 0, -depth / 2);
  return X.add(new T.Mesh(g, mat), x, y, z);
}
function zg3Capsule(X, w, h, d, x, y, z) { /* rounded counter */
  var G = new X.T.Group(); G.position.set(x, y, z); X.g.add(G);
  function plan(W, D, hh, mat, yy) { var r = D / 2 - 0.001, g = new X.T.ExtrudeGeometry(X.rrect(W, D, r), { depth: hh, bevelEnabled: false, curveSegments: 24 }); g.rotateX(-Math.PI / 2); return X.add(new X.T.Mesh(g, mat), 0, yy, 0, 0, G); }
  plan(w, d, h - 0.08, X.mat("#f4f5f7", { roughness: 0.25 }), 0.04); plan(w - 0.06, d - 0.06, 0.04, X.glow(X.ac), 0); plan(w + 0.05, d + 0.05, 0.04, X.mat(X.trim, { roughness: 0.25 }), h - 0.04);
  var fw = (w - d) * 0.95; if (fw > 0.2) X.panel(fw, h * 0.52, X.art(fw / (h * 0.52), { role: "plate" }), 0, h * 0.22, d / 2 + 0.008, 0, { d: 0.01, grp: G });
}
function zg3Text(X, lines, ar, bg, fg) {
  var am = X.art(ar, { role: "hero", draw: function () { var W = 512, H = Math.round(512 / ar), cv = document.createElement("canvas"); cv.width = W; cv.height = H; var g = cv.getContext("2d"); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "800 " + Math.round(H * 0.42) + "px 'Segoe UI',Arial"; g.fillText(lines[0], W / 2, H * 0.38, W * 0.9); g.font = "600 " + Math.round(H * 0.17) + "px 'Segoe UI',Arial"; g.fillText(lines[1], W / 2, H * 0.74, W * 0.9); return cv; } });
  return am;
}
function zg3Shape(X, p) {
  var T = X.T, wh = X.mat("#f4f5f7", { roughness: 0.3 }), tr = X.mat(X.trim, { roughness: 0.28 }), ac = X.mat(X.ac, { roughness: 0.35 }), mn = X.mat(X.main, { roughness: 0.3 }), wood = X.mat("#b98a5a", { roughness: 0.55 }), i;
  var y = p.y, z = p.z, w = p.w, h = p.h;
  if (p.t === "softframe") {
    X.box(w - 0.3, h - 0.3, 0.06, X.mat(X.surf), 0, y + 0.15, z - 0.04);
    zg3FacePanel(X, w - 0.6, h - 0.6, 0, y + 0.3, z + 0.01, 0, "hero", p.side);
    zg3Frame(X, w, h, 0.3, 0.55, 0.34, tr, 0, y, z + 0.1);
    zg3Frame(X, w - 0.58, h - 0.58, 0.035, 0.38, 0.03, X.glow(X.lk ? X.lk.led : "#ffffff"), 0, y + 0.29, z + 0.2);
  } else if (p.t === "curve") {
    var R = p.R, span = p.span, cz = z + R, pts = [], N = 48, th = 0.1, a;
    for (i = 0; i <= N; i++) { a = Math.PI - span / 2 + span * i / N; pts.push([R * Math.sin(a), cz + R * Math.cos(a)]); }
    for (i = N; i >= 0; i--) { a = Math.PI - span / 2 + span * i / N; pts.push([(R + th) * Math.sin(a), cz + (R + th) * Math.cos(a)]); }
    zt3Prism(X, pts, h, X.mat(X.surf), y);
    var ar = (R * span) / (h - 0.16), am = X.art(ar, { role: "hero", flipX: true, draw: function () { return X.o.visual ? zg3VisualPanel(X, { ar: ar }) : zg3Hero(X, ar, p.side || 0); } });
    am.side = T.BackSide; var cm = new T.Mesh(new T.CylinderGeometry(R - 0.008, R - 0.008, h - 0.16, 64, 1, true, Math.PI - span / 2, span), am); X.add(cm, 0, y + 0.08 + (h - 0.16) / 2, cz); cm.castShadow = false;
    [[R - 0.05, h + 0.04, 0.028], [R - 0.22, h + 0.2, 0.018]].forEach(function (q, k) { var t = new T.Mesh(new T.TorusGeometry(q[0], q[2], 10, 96, span), X.glow(k ? "#ffffff" : X.ac)); t.rotation.x = -Math.PI / 2; t.rotation.z = Math.PI / 2 - span / 2; X.add(t, 0, y + q[1], cz).castShadow = false; });
  } else if (p.t === "halo") {
    var Rr = p.R, s = new T.Shape(); s.absarc(0, 0, Rr, 0, Math.PI * 2, false); var hl = new T.Path(); hl.absarc(0, 0, Rr - 0.16, 0, Math.PI * 2, true); s.holes.push(hl);
    var g = new T.ExtrudeGeometry(s, { depth: 0.36, bevelEnabled: false, curveSegments: 64 }); g.rotateX(-Math.PI / 2); X.add(new T.Mesh(g, wh), 0, y, z);
    var band = X.art((Rr * 1.5) / 0.3, { role: "plate" }); X.add(new T.Mesh(new T.CylinderGeometry(Rr + 0.006, Rr + 0.006, 0.3, 64, 1, true, -0.75, 1.5), band), 0, y + 0.18, z);
    [y, y + 0.36].forEach(function (yy) { var t = new T.Mesh(new T.TorusGeometry(Rr - 0.01, 0.018, 8, 96), X.glow(X.ac)); t.rotation.x = Math.PI / 2; X.add(t, 0, yy, z).castShadow = false; });
    for (i = 0; i < 3; i++) { var an = i * 2.094 + 0.5; X.cyl(0.006, 0.006, 0.7, X.metal(), (Rr - 0.08) * Math.sin(an), y + 0.36, z + (Rr - 0.08) * Math.cos(an), 8); }
    var disc = new T.Mesh(new T.TorusGeometry(Rr, 0.014, 8, 96), X.glow(X.ac)); disc.rotation.x = Math.PI / 2; X.add(disc, 0, p.floorY + 0.012, z).castShadow = false;
  } else if (p.t === "arch") {
    zg3ArchShape(X, w, h, p.tk, p.depth, p.i % 2 ? wh : ac, 0, y, z);
    zg3ArchShape(X, w - p.tk * 2 + 0.01, h - p.tk + 0.005, 0.03, 0.04, X.glow(X.lk ? X.lk.led : "#ffffff"), 0, y, z + p.depth / 2);
    if (p.i === 0) zg3FacePanel(X, Math.min(1.4, w * 0.36), p.tk * 0.9, 0, y + h - p.tk * 0.95, z + p.depth / 2 + 0.03, 0, "plate");
  } else if (p.t === "fins") {
    var n = Math.floor(w / 0.17); for (i = 0; i < n; i++) { var fx = -w / 2 + 0.08 + i * (w - 0.16) / (n - 1); X.box(0.05, h - (i % 3) * 0.05, 0.16, p.wood ? wood : tr, fx, y, z + 0.06); }
    X.box(w, h, 0.05, mn, 0, y, z - 0.04);
    var mr = Math.min(0.82, h * 0.3, w * 0.22), mx = p.side ? -p.side * w * 0.2 : 0, disc2 = X.cyl(mr, mr, 0.08, wh, mx, 0, 0, 64); disc2.rotation.x = Math.PI / 2; disc2.position.set(mx, y + h * 0.62, z + 0.2);
    X.panel(mr * 1.5, mr * 0.9, X.art(1.667, { role: "plate" }), mx, y + h * 0.62 - mr * 0.45, z + 0.246, 0, { d: 0.008 });
    var halo = new T.Mesh(new T.TorusGeometry(mr + 0.03, 0.018, 8, 80), X.glow(X.lk ? X.lk.led : "#ffffff")); X.add(halo, mx, y + h * 0.62, z + 0.2).castShadow = false;
  } else if (p.t === "stations") {
    var names = [["1", "DISCOVER"], ["2", "PLAY"], ["3", "WIN"]], cw3 = w / 3;
    X.box(w, h, 0.08, X.mat(X.surf), 0, y, z - 0.03);
    zg3FacePanel(X, Math.min(w * 0.5, 2.6), 0.42, 0, y + h - 0.5, z + 0.02, 0, "plate");
    names.forEach(function (nm, k) { var x = -w / 2 + cw3 * (k + 0.5), aw = Math.min(cw3 - 0.14, 1.3), ah = Math.min(h - 0.6, 2.1);
      zg3ArchShape(X, aw, ah, 0.09, 0.28, tr, x, y, z + 0.14); zg3ArchShape(X, aw - 0.17, ah - 0.085, 0.018, 0.02, X.glow(X.lk ? X.lk.led : "#ffffff"), x, y, z + 0.29);
      X.panel(aw * 0.58, aw * 0.46, zg3Text(X, nm, 1.261, "#ffffff", X.ac), x, y + ah * 0.46, z + 0.04, 0, { d: 0.01 });
      X.cyl(aw * 0.2, aw * 0.24, 0.82, wh, x, y, z + 0.5, 32); X.cyl(aw * 0.22, aw * 0.22, 0.025, ac, x, y + 0.82, z + 0.5, 32); X.box(0.24, 0.015, 0.17, X.mat("#14161c"), x, y + 0.85, z + 0.5);
    });
  } else if (p.t === "grid") {
    var cols = Math.max(3, Math.round(w / 0.75)), rows = Math.max(3, Math.round(h / 0.75)), cx = w / cols, cy = h / rows, m = X.mat("#e9ebef", { roughness: 0.3, metalness: 0.4 }), j;
    for (i = 0; i <= cols; i++) [0, 0.34].forEach(function (dz) { X.box(0.045, h, 0.045, m, -w / 2 + i * cx, y, z + dz); });
    for (j = 1; j <= rows; j++) [0, 0.34].forEach(function (dz) { X.box(w, 0.045, 0.045, m, 0, y + j * cy - 0.022, z + dz); });
    for (i = 0; i <= cols; i++) for (j = 1; j <= rows; j++) X.box(0.045, 0.045, 0.34, m, -w / 2 + i * cx, y + j * cy - 0.022, z + 0.17);
    zg3FacePanel(X, cx * Math.min(cols - 1, 3) - 0.06, cy * 2 - 0.06, 0, y + cy * (rows - 2), z + 0.1, 0, "hero", 0);
    for (i = 0; i < cols; i++) for (j = 0; j < rows; j++) { var mid = Math.abs(i + 0.5 - cols / 2) < Math.min(cols - 1, 3) / 2 && j >= rows - 2; if (mid) continue; var k = (i * 7 + j * 5) % 6;
      if (k === 0) X.box(cx - 0.07, cy - 0.07, 0.3, ac, -w / 2 + (i + 0.5) * cx, y + j * cy + 0.02, z + 0.17); else if (k === 2) zg3FacePanel(X, cx - 0.09, cy - 0.09, -w / 2 + (i + 0.5) * cx, y + j * cy + 0.045, z + 0.3, 0, "plate"); else if (k === 4) X.box(cx - 0.07, 0.035, 0.32, wh, -w / 2 + (i + 0.5) * cx, y + j * cy + 0.01, z + 0.17); }
  }
}

/* ----- booth plan: one list of real parts, used by both the 3D model and the build sheet ----- */
function zg3Clamp(v, a, b, d) { v = +v; return isFinite(v) && v > 0 ? Math.max(a, Math.min(b, v)) : d; }
function zg3Plan(o) {
  var w = zg3Clamp(o.w, 2, 12, 3), d = zg3Clamp(o.d, 1.5, 10, 3), h = zg3Clamp(o.h, 2.2, 5, 2.8), open = o.open || 1, lay = o.layout || "portal";
  var P = [], need = o.need || {}, bz = -d / 2 + 0.06, FH = 0.1, i;
  function add(p) { P.push(p); return p; }
  function wall(name, W, H, x, z, ry, art, mat, y) { return add({ t: "wall", name: name, w: W, h: H, d: 0.1, x: x, y: y == null ? FH : y, z: z, ry: ry || 0, art: art, mat: mat || "surf" }); }
  add({ t: "floor", name: "Floor platform", w: w, d: d, kind: o.floor || "light" });
  var sideD = Math.min(d * 0.55, 2), SHAPE = { signature: 1, grand: 1, flow: 1, halo: 1, wave: 1, arches: 1, stations: 1, slats: 1, cube: 1 }[lay], setup = lay === "setup";
  var SIG = lay === "signature" || lay === "grand", leftWall = !SIG && open <= (SHAPE ? 1 : 2) && lay !== "island" && !setup, rightWall = !SIG && open <= 1 && lay !== "island" && !setup;
  if (SHAPE) {
    var sc = o.screenPos === "left" ? -1 : o.screenPos === "center" ? 0 : 1, hs = need.screen && (lay === "flow" || lay === "arches") ? -sc : 0;
    if (lay === "signature") add({ t: "signature", name: "Signature portal with lit sign", w: w - 0.04, h: h - 0.12, y: FH, z: bz, side: need.screen ? -sc : 0 });
    if (lay === "grand") add({ t: "grand", name: "Grand canopy with lit fascia", w: w - 0.04, h: h - 0.12, y: FH, z: bz, cd: Math.min(d * 0.62, 2.2) });
    if (lay === "flow") add({ t: "softframe", name: "Rounded frame wall", w: w - 0.04, h: h - 0.1, y: FH, z: bz + 0.04, side: hs });
    if (lay === "wave" || lay === "halo") { var span = lay === "wave" ? 1.75 : 1.2, chord = w - 0.2, R = chord / (2 * Math.sin(span / 2)), sag = R * (1 - Math.cos(span / 2)), mx = Math.min(1.2, d * 0.45);
      if (sag > mx) { R = (chord * chord / 4 + mx * mx) / (2 * mx); span = 2 * Math.asin(chord / (2 * R)); }
      add({ t: "curve", name: "Curved wall", w: chord, h: lay === "wave" ? h - 0.35 : Math.min(2.3, h - 0.6), R: R, span: span, y: FH, z: bz + 0.06, side: 0 }); }
    if (lay === "halo") add({ t: "halo", name: "Hanging ring sign", R: Math.max(0.6, Math.min(w, d) * 0.36), y: FH + h - 0.36, floorY: FH, z: 0.1 });
    if (lay === "arches") { var tk = Math.min(0.3, w * 0.08), ww = w, hh = h, zz = d / 2 - Math.max(0.9, d * 0.36);
      wall("Back wall", w - tk * 4, h - 0.55, 0, bz, 0, "hero", "surf");
      for (i = 0; i < 2; i++) add({ t: "arch", name: "Arch " + (i + 1), w: ww - i * tk * 1.6, h: hh - i * 0.22, tk: tk, depth: 0.22, y: FH, z: zz - i * Math.max(0.35, (zz - bz) * 0.45), i: i }); }
    if (lay === "stations") add({ t: "stations", name: "Three-station wall", w: w - 0.04, h: h - 0.15, y: FH, z: bz + 0.04 });
    if (lay === "slats") add({ t: "fins", name: "Fin wall with logo medallion", w: w - 0.04, h: h - 0.15, y: FH, z: bz + 0.04, wood: o.floor === "wood", side: need.screen ? sc : 0 });
    if (lay === "cube") add({ t: "grid", name: "Modular cube frame", w: w - 0.1, h: h - 0.1, y: FH, z: bz + 0.02 });
    if (leftWall) wall("Left wall", sideD, Math.min(h - 0.4, 2.4), -w / 2 + 0.05, bz + sideD / 2 + 0.3, Math.PI / 2, "plate", "main");
    if (rightWall) wall("Right wall", sideD, Math.min(h - 0.4, 2.4), w / 2 - 0.05, bz + sideD / 2 + 0.3, -Math.PI / 2, "plate", "main");
  } else if (lay !== "island" && !setup) {
    var backH = lay === "tower" ? Math.min(h, 2.6) : h - 0.1;
    wall("Back wall", w - 0.04, backH - (lay === "portal" ? 0.25 : 0), 0, bz, 0, "hero", "surf");
    if (leftWall) wall("Left wall", sideD, Math.min(backH, 2.5), -w / 2 + 0.05, bz + sideD / 2, Math.PI / 2, lay === "box" ? "hero" : "plate", "main");
    if (rightWall) wall("Right wall", sideD, Math.min(backH, 2.5), w / 2 - 0.05, bz + sideD / 2, -Math.PI / 2, lay === "box" ? "hero" : "plate", "main");
  }
  if (SHAPE || setup) { /* built above */ } else if (lay === "portal") {
    var fz = bz + Math.min(0.9, d * 0.3), tk = 0.26;
    add({ t: "block", name: "Portal column L", w: tk, h: h, d: 0.5, x: -w / 2 + tk / 2, y: FH, z: fz, mat: "trim" });
    add({ t: "block", name: "Portal column R", w: tk, h: h, d: 0.5, x: w / 2 - tk / 2, y: FH, z: fz, mat: "trim" });
    add({ t: "block", name: "Portal beam", w: w - tk * 2, h: 0.42, d: 0.5, x: 0, y: FH + h - 0.42, z: fz, mat: "trim", face: "plate" });
    add({ t: "led", name: "LED line under beam", w: w - tk * 2 - 0.1, h: 0.03, d: 0.05, x: 0, y: FH + h - 0.45, z: fz + 0.2 });
  } else if (lay === "canopy") {
    var cd = Math.min(d * 0.7, 2.6);
    add({ t: "block", name: "Canopy ceiling", w: w, h: 0.28, d: cd, x: 0, y: FH + h - 0.28, z: bz + cd / 2, mat: "white", face: "plate" });
    add({ t: "block", name: "Canopy edge", w: w + 0.02, h: 0.04, d: cd + 0.02, x: 0, y: FH + h - 0.28, z: bz + cd / 2, mat: "trim" });
    add({ t: "block", name: "Support column", w: 0.34, h: h - 0.28, d: 0.34, x: w / 2 - 0.2, y: FH, z: bz + cd - 0.25, mat: "trim" });
    for (i = -1; i <= 1; i++) add({ t: "spot", name: "Spot light", x: i * w * 0.27, y: FH + h - 0.36, z: bz + cd - 0.3 });
  } else if (lay === "box") {
    add({ t: "block", name: "Front header", w: w, h: 0.36, d: 0.14, x: 0, y: FH + h - 0.36, z: bz + sideD, mat: "white", face: "plate" });
    [-1, 1].forEach(function (s) { add({ t: "block", name: "Ceiling rail", w: 0.1, h: 0.1, d: sideD, x: s * (w / 2 - 0.05), y: FH + h - 0.1, z: bz + sideD / 2, mat: "trim" });
      add({ t: "led", name: "Corner LED", w: 0.03, h: h - 0.4, d: 0.03, x: s * (w / 2 - 0.13), y: FH + 0.02, z: bz + 0.1 }); });
  } else if (lay === "tower") {
    var tw = Math.min(0.9, w * 0.24), side = o.towerSide === "right" ? 1 : -1;
    add({ t: "tower", name: "Brand tower", w: tw, h: h + 0.5, d: 0.6, x: side * (w / 2 - tw / 2), y: FH, z: bz + 0.38 });
    add({ t: "block", name: "Lit header", w: Math.min(2.4, w * 0.6), h: 0.45, d: 0.14, x: -side * w * 0.1, y: FH + Math.min(h, 2.6) - 0.1, z: bz + 0.12, mat: "dark", face: "plate" });
  } else {
    var cw = Math.min(w * 0.4, 2), cz = -d * 0.08;
    wall("Core front", cw, Math.min(2.4, h - 0.3), 0, cz + 0.2, 0, "hero", "surf");
    wall("Core back", cw, Math.min(2.4, h - 0.3), 0, cz - 0.2, Math.PI, "hero", "surf");
    add({ t: "block", name: "Core pillar", w: 0.3, h: h, d: 0.3, x: 0, y: FH, z: cz, mat: "trim" });
    add({ t: "sign", name: "Hanging box sign", w: Math.min(w * 0.55, 2.6), h: 0.55, d: Math.min(w * 0.55, 2.6) * 0.6, x: 0, y: FH + h, z: cz });
  }
  var front = d / 2 - 0.55, cpos = o.counterPos || "left", sel = o.stock || {};
  function has(k) { return ZG3_WH.some(function (x) { return x.k === k && +sel[x.code] > 0; }); }
  var whCounter = has("counter"), whSeat = has("table") || has("chair") || has("low") || has("pouf"), whPot = has("pot"), whStand = has("stand");
  if (setup) need = {};
  if (need.counter !== false && !whCounter && !setup) {
    var soft = lay === "flow" || lay === "wave" || lay === "halo" || lay === "arches", cx = cpos === "center" ? 0 : (cpos === "right" ? 1 : -1) * Math.max(0, w / 2 - 0.85);
    add({ t: "counter", soft: soft, name: soft ? "Rounded counter" : "Reception counter", w: 1.2, h: 0.9, d: 0.45, x: cx, y: FH, z: front, ry: 0 });
    if (w >= 5 && cpos !== "center") add({ t: "counter", soft: soft, name: soft ? "Rounded counter" : "Second counter", w: 1.2, h: 0.9, d: 0.45, x: -cx, y: FH, z: front, ry: 0 });
  }
  var free = cpos === "right" ? -1 : 1, backFace = lay === "island" ? -d * 0.08 + 0.29 : lay === "slats" ? bz + 0.22 : bz + 0.09;
  if (need.screen && !whStand && (lay === "signature" || lay === "wave" || lay === "halo" || lay === "stations" || lay === "cube")) add({ t: "screenstand", name: "Screen on stand", w: 1.22, h: 0.7, x: (o.screenPos === "left" ? -1 : 1) * Math.max(0, w / 2 - 0.66), y: FH, z: lay === "stations" ? Math.max(bz + 1, d / 2 - 1.3) : Math.max(bz + 0.9, -d * 0.05) });
  else if (need.screen && !whStand && lay !== "grand") add({ t: "screen", name: "Screen 55 in", w: 1.22, h: 0.7, x: lay === "island" ? 0 : (o.screenPos === "left" ? -1 : o.screenPos === "center" ? 0 : 1) * w * 0.22, y: FH + 0.95, z: backFace });
  if (SIG && !whSeat && !need.meeting && w >= 2.8) add({ t: "bar", name: "High table with two bar stools", x: free * Math.max(0.4, w / 2 - (lay === "grand" ? 1.2 : 0.95)), y: FH, z: d / 2 - (lay === "grand" ? 0.75 : 1.05) });
  if (need.shelves) {
    if (lay === "island") add({ t: "shelves", name: "Product shelves", w: 0.9, h: 1.3, d: 0.28, x: -free * Math.max(0.5, w / 2 - 0.7), y: FH + 0.55, z: front - 0.2, ry: 0 });
    else add({ t: "shelves", name: "Product shelves", w: 0.9, h: 1.3, d: 0.28, x: -free * (w / 2 - 0.26), y: FH + 0.55, z: (free > 0 ? leftWall : rightWall) ? bz + 0.65 : 0, ry: free * Math.PI / 2 });
  }
  if (need.meeting && !whSeat) add({ t: "meeting", name: "Meeting set", x: free * Math.max(0.3, w / 2 - 0.85), y: FH, z: d >= 3 ? 0.15 : front - 0.35 });
  if (need.game) add({ t: "game", name: "Prize wheel", x: (need.meeting ? -free : free) * Math.max(0.4, w / 2 - 0.5), y: FH, z: front - (need.counter !== false ? 0.75 : 0) });
  if (need.storage && lay !== "island") add({ t: "storage", name: "Storage room", w: 0.9, h: Math.min(2.4, h - 0.2), d: 0.8, x: free * (w / 2 - 0.55), y: FH, z: bz + 0.46 });
  if (need.plants && !whPot) { add({ t: "plant", name: "Plant pot", x: -w / 2 + 0.28, y: FH, z: d / 2 - 0.28 }); add({ t: "plant", name: "Plant pot", x: w / 2 - 0.28, y: FH, z: d / 2 - 0.28 }); }
  zg3Place(o, w, d, h, FH, bz).forEach(add);
  return { w: w, d: d, h: h, open: open, parts: P };
}
/* large wall artwork, built like a printed backlit flex: soft ground, brand ribbons, logo in its own colours, headline */
function zg3Ribbons(g, W, H, brand, light, C) {
  C = C || zg3Pal(null, brand);
  var cols = light ? [zsMix(C.A, "#ffffff", 0.45), C.S, brand] : [C.A, C.S, zsMix(brand, "#000000", 0.3)];
  [[0.70, 0.90, 0.62], [0.80, 0.74, 0.86], [0.92, 0.98, 0.80]].forEach(function (q, i) { g.fillStyle = cols[i]; g.beginPath(); g.moveTo(0, H * q[0]); g.bezierCurveTo(W * 0.3, H * q[1], W * 0.62, H * (q[2] - 0.1), W, H * q[2]); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill(); });
  g.strokeStyle = light ? zsMix(brand, "#ffffff", 0.35) : "rgba(255,255,255,.45)"; g.lineWidth = Math.max(1.5, H * 0.003);
  for (var k = 0; k < 9; k++) { g.beginPath(); g.moveTo(0, H * (0.66 + k * 0.012)); g.bezierCurveTo(W * 0.32, H * (0.95 - k * 0.02), W * 0.6, H * (0.45 + k * 0.022), W, H * (0.58 + k * 0.012)); g.stroke(); }
}
function zg3Pill(g, cx, y, lw, lh) { var p = lh * 0.28, x = cx - lw / 2 - p, w = lw + p * 2, h = lh + p * 2, r = Math.min(h * 0.22, 40); y -= p;
  g.save(); g.shadowColor = "rgba(0,0,0,.28)"; g.shadowBlur = 40; g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); g.restore(); }
function zg3Ground(g, W, H, brand, art, led, C) {
  C = C || zg3Pal(null, brand);
  var gr, i;
  if (art === "dark") { gr = g.createRadialGradient(W * 0.5, H * 0.25, H * 0.05, W * 0.5, H * 0.45, Math.max(W, H) * 0.75); gr.addColorStop(0, "#2b2d35"); gr.addColorStop(1, "#0b0c10"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.lineWidth = Math.max(2, H * 0.004); for (i = 0; i < 7; i++) { g.strokeStyle = [led, C.P, C.S, C.A][i % 4]; g.globalAlpha = 0.9 - i * 0.11; g.beginPath(); g.moveTo(0, H * (0.74 + i * 0.026)); g.bezierCurveTo(W * 0.3, H * (0.98 - i * 0.02), W * 0.65, H * (0.6 + i * 0.03), W, H * (0.7 + i * 0.022)); g.stroke(); } g.globalAlpha = 1; }
  else if (art === "neon") { gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, zsMix(brand, "#030409", 0.82)); gr.addColorStop(1, zsMix(brand, "#030409", 0.55)); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.shadowColor = led; g.shadowBlur = H * 0.03; for (i = 0; i < 6; i++) { g.strokeStyle = g.shadowColor = [led, C.A, C.B][i % 3]; g.lineWidth = Math.max(2, H * 0.006 * (1 - i * 0.1)); g.globalAlpha = 0.95 - i * 0.13; g.beginPath(); g.arc(W / 2, H * 1.15, H * (0.45 + i * 0.2), Math.PI, 0); g.stroke(); } g.globalAlpha = 1; g.shadowBlur = 0; }
  else if (art === "bold") { g.fillStyle = brand; g.fillRect(0, 0, W, H); var u = Math.max(W, H) / 8, alt = [C.S, C.A, "#ffffff", C.B];
    for (i = 0; i < 10; i++) { var cxq = (i % 5) * u * 2, bot = i >= 5; g.fillStyle = alt[i % 4]; g.beginPath(); g.moveTo(cxq, bot ? H : 0); g.arc(cxq, bot ? H : 0, u * (0.55 + (i % 3) * 0.14), bot ? -Math.PI / 2 : 0, bot ? 0 : Math.PI / 2); g.fill(); } }
  else if (art === "warm") { gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#fbf7f0"); gr.addColorStop(1, "#eadfcc"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = zsMix(C.S, "#ffffff", 0.75); g.beginPath(); g.arc(W * 0.93, H * 0.92, H * 0.5, 0, 6.3); g.fill(); g.fillStyle = C.A; g.beginPath(); g.arc(W * 0.07, H * 1.05, H * 0.36, 0, 6.3); g.fill(); g.strokeStyle = brand; g.lineWidth = Math.max(2, H * 0.003); g.beginPath(); g.arc(W * 0.93, H * 0.92, H * 0.58, 0, 6.3); g.stroke(); }
  else { gr = g.createRadialGradient(W * 0.5, H * 0.32, H * 0.05, W * 0.5, H * 0.4, Math.max(W, H) * 0.8); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, zsMix(brand, "#ffffff", 0.9)); g.fillStyle = gr; g.fillRect(0, 0, W, H); zg3Ribbons(g, W, H, brand, true, C); }
}
function zg3Hero(X, ar, side) {
  var W = ar >= 1 ? 2000 : Math.max(64, Math.round(2000 * ar)), H = ar >= 1 ? Math.max(64, Math.round(2000 / ar)) : 2000;
  var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var g = cv.getContext("2d"), brand = X.brand, L = X.br && X.br.cv;
  var art = X.lk ? X.lk.art : "light", dark = art === "dark" || art === "neon" || art === "bold";
  var C = X.pal || zg3Pal(null, brand);
  zg3Ground(g, W, H, brand, art, X.lk && X.lk.led, C);
  var split = side !== 0 && ar > 1.05, bw = split ? W * 0.54 : W * 0.82, cx = split ? (side < 0 ? W * 0.31 : W * 0.69) : W / 2;
  var head = X.spec.headline || "", sub = X.spec.sub || "", showHead = head && X.artMode !== "logo" && !(L && !X.o.hasHeadline), y;
  g.textAlign = "center"; g.textBaseline = "top";
  function lines(text, size, max) { g.font = "800 " + size + "px 'Segoe UI',Tahoma,Arial"; var words = String(text).split(/\s+/).filter(Boolean), out = [], cur = ""; words.forEach(function (w) { var t = cur ? cur + " " + w : w; if (g.measureText(t).width <= max || !cur) cur = t; else { out.push(cur); cur = w; } }); if (cur) out.push(cur); return out; }
  if (L) {
    var mh = H * (showHead || sub ? 0.27 : 0.36), lw = bw * 0.8, lh = lw * L.height / L.width; if (lh > mh) { lh = mh; lw = lh * L.width / L.height; }
    y = showHead || sub ? H * 0.13 : H * 0.4 - lh / 2; if (dark) zg3Pill(g, cx, y, lw, lh); g.drawImage(L, cx - lw / 2, y, lw, lh); y += lh + H * 0.06;
  } else y = H * 0.22;
  /* palette signature: one bar in the four brand colours, in their 60/20/12/8 proportions */
  var barW = Math.min(bw * 0.42, W * 0.3), bx = cx - barW / 2, barY = y - H * 0.035;
  [[C.P, 0.6], [C.S, 0.2], [C.A, 0.12], [C.B, 0.08]].forEach(function (q) { g.fillStyle = q[0]; g.fillRect(bx, barY, barW * q[1] + 1, Math.max(4, H * 0.012)); bx += barW * q[1]; });
  g.direction = /[\u0600-\u06ff]/.test(head) ? "rtl" : "ltr"; g.fillStyle = dark ? "#ffffff" : (L ? zsMix(brand, "#000000", 0.15) : brand);
  if (showHead || !L) {
    var fs = Math.round(H * (L ? 0.085 : 0.16)), ls = lines(head, fs, bw); while (fs > 20 && (ls.length > 2 || ls.some(function (t) { return g.measureText(t).width > bw; }))) { fs = Math.round(fs * 0.9); ls = lines(head, fs, bw); }
    ls.forEach(function (t) { g.fillText(t, cx, y); y += fs * 1.15; });
  }
  if (sub) { g.fillStyle = dark ? "#e8eaf0" : "#3b4252"; g.font = "500 " + Math.round(H * 0.045) + "px 'Segoe UI',Tahoma,Arial"; g.direction = /[\u0600-\u06ff]/.test(sub) ? "rtl" : "ltr"; g.fillText(sub, cx, y + H * 0.015, bw); }
  return cv;
}
/* face of a light box: the logo, as large as it can be, on white */
function zg3SignCanvas(X, ar) {
  var W = ar >= 1 ? 1400 : Math.round(1400 * ar), H = ar >= 1 ? Math.round(1400 / ar) : 1400, cv = document.createElement("canvas"); cv.width = W; cv.height = H; var g = cv.getContext("2d"), L = X.br && X.br.cv;
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, H);
  if (L) { var k = Math.min(W * 0.86 / L.width, H * 0.78 / L.height); g.drawImage(L, (W - L.width * k) / 2, (H - L.height * k) / 2, L.width * k, L.height * k); }
  else { g.fillStyle = X.brand; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 " + Math.round(H * 0.45) + "px 'Segoe UI',Tahoma,Arial"; g.fillText(X.spec.headline || "", W / 2, H / 2, W * 0.88); }
  return cv;
}
/* a lit (self-luminous) printed face: not dimmed by the tone mapping */
function zg3Lit(X, W, H, x, y, z, ry, draw, grp) {
  var am = X.art(W / H, { role: "hero", glow: true, draw: draw }); am.toneMapped = false; am.color.setScalar(0.8);
  var m = new X.T.Mesh(new X.T.PlaneGeometry(W, H), am); m.position.set(x, y + H / 2, z); m.rotation.y = ry || 0; (grp || X.g).add(m); return m;
}
function zg3Screen(X, w, h, x, y, z) {
  X.box(w + 0.05, h + 0.05, 0.05, X.mat("#0a0b0e", { roughness: 0.25 }), x, y - 0.025, z);
  zg3Lit(X, w, h, x, y, z + 0.031, 0, function () { return X.o.visual ? zg3VisualPanel(X, { ar: w / h }) : zg3Hero(X, w / h, 0); });
}
function zg3Lightbox(X, W, H, D, x, y, z, frame) {
  X.box(W, H, D, frame || X.mat(X.trim, { roughness: 0.25 }), x, y, z);
  zg3Lit(X, W - 0.1, H - 0.1, x, y + 0.05, z + D / 2 + 0.004, 0, function () { return zg3SignCanvas(X, (W - 0.1) / (H - 0.1)); });
}
/* brand paint: a touch of self light keeps the client colour true instead of muddy */
function zg3Paint(X, c, o) { return X.mat(c, Object.assign({ roughness: 0.34, emissive: c, emissiveIntensity: 0.2, envMapIntensity: 0.7 }, o || {})); }

/* ---------- furniture ---------- */
function zg3Counter(X, w, h, d, x, y, z) {
  var T = X.T, G = new T.Group(); G.position.set(x, y, z); X.g.add(G); var br = zg3Paint(X, X.brand), white = X.mat("#fbfbfc", { roughness: 0.16, clearcoat: 1 }), C = X.pal || zg3Pal(null, X.brand), sec = zg3Paint(X, C.S), acc = zg3Paint(X, C.A);
  function slab(W, D, hh, mat, yy, r) { var g = new T.ExtrudeGeometry(X.rrect(W, D, r), { depth: hh, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 24 }); g.rotateX(-Math.PI / 2); return X.add(new T.Mesh(g, mat), 0, yy, 0, 0, G); }
  var r = Math.min(d * 0.42, 0.2);
  slab(w - 0.08, d - 0.08, 0.045, X.glow(X.lk ? X.lk.led : "#ffffff"), 0.004, r);
  slab(w, d, h * 0.2, br, 0.05, r);
  slab(w - 0.015, d - 0.015, h * 0.56, white, 0.05 + h * 0.2, r);
  slab(w, d, h * 0.06, sec, 0.05 + h * 0.76, r);
  slab(w + 0.004, d + 0.004, h * 0.018, acc, 0.05 + h * 0.2, r);
  slab(w - 0.05, d - 0.05, h * 0.09, white, 0.05 + h * 0.82, r);
  slab(w + 0.09, d + 0.09, 0.035, white, 0.05 + h * 0.92, r + 0.04);
  zg3Lit(X, w - 2 * r - 0.04, h * 0.48, 0, h * 0.25 + 0.05, d / 2 + 0.016, 0, function () { return zg3SignCanvas(X, (w - 2 * r - 0.04) / (h * 0.48)); }, G);
  var top = 0.05 + h * 0.92 + 0.041;
  [-0.34, -0.22].forEach(function (dx, i) { var b = X.box(0.1, 0.19 + i * 0.03, 0.05, i ? acc : sec, dx * w, top, -0.02, 0.2, G); b.castShadow = true; });
  for (var k = 0; k < 4; k++) X.box(0.22, 0.008, 0.16, [br, white, sec, acc][k], w * 0.26, top + k * 0.009, 0, -0.15 + k * 0.06, G);
}
function zg3Stool(X, x, z, y, col) {
  var T = X.T, chrome = X.metal("#e6e9ee"), seat = zg3Paint(X, col || X.brand, { roughness: 0.45 });
  X.cyl(0.2, 0.21, 0.025, chrome, x, y, z, 40); X.cyl(0.025, 0.025, 0.66, chrome, x, y + 0.02, z, 20);
  var ring = new T.Mesh(new T.TorusGeometry(0.13, 0.009, 10, 36), chrome); ring.rotation.x = Math.PI / 2; X.add(ring, x, y + 0.28, z);
  X.cyl(0.19, 0.17, 0.08, X.mat("#fbfbfc", { roughness: 0.4 }), x, y + 0.68, z, 40); X.cyl(0.175, 0.175, 0.03, seat, x, y + 0.755, z, 40);
  var back = new T.Mesh(new T.TorusGeometry(0.18, 0.045, 14, 40, Math.PI * 1.05), seat); back.rotation.x = -Math.PI / 2; back.rotation.z = -0.08; X.add(back, x, y + 0.9, z);
}
function zg3HighTable(X, x, z, y) {
  var T = X.T, chrome = X.metal("#e6e9ee"), br = zg3Paint(X, X.brand);
  X.cyl(0.22, 0.23, 0.025, chrome, x, y, z, 40); X.cyl(0.028, 0.028, 1.03, chrome, x, y + 0.02, z, 20); X.cyl(0.3, 0.3, 0.018, X.glass("#dfeaf2", 0.45), x, y + 1.05, z, 48);
  [[-0.1, 0.02], [0.09, -0.05], [0.03, 0.12]].forEach(function (q, i) { if (i === 2) { X.cyl(0.035, 0.035, 0.14, X.mat("#fbfbfc", { roughness: 0.2 }), x + q[0], y + 1.07, z + q[1], 24); X.cyl(0.02, 0.02, 0.035, br, x + q[0], y + 1.21, z + q[1], 16); } else X.box(0.09, 0.19 - i * 0.03, 0.05, i ? X.mat("#fbfbfc") : br, x + q[0], y + 1.07, z + q[1], 0.3 - i * 0.6); });
}
function zg3Plant(X, x, z, y, scale) {
  var T = X.T, s = scale || 1, pot = X.mat("#f2f2ef", { roughness: 0.25, clearcoat: 1 }), i;
  X.cyl(0.15 * s, 0.11 * s, 0.34 * s, pot, x, y, z, 32); X.cyl(0.135 * s, 0.135 * s, 0.01, X.mat("#3a2c22", { roughness: 1 }), x, y + 0.34 * s, z, 32);
  var sh = new T.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(0.09, 0.08, 0.075, 0.24, 0, 0.34); sh.bezierCurveTo(-0.075, 0.24, -0.09, 0.08, 0, 0);
  var geo = new T.ShapeGeometry(sh, 10), pos = geo.attributes.position; for (i = 0; i < pos.count; i++) pos.setZ(i, -Math.pow(pos.getY(i) / 0.34, 2) * 0.09 + Math.abs(pos.getX(i)) * 0.35); geo.computeVertexNormals();
  var greens = ["#2f6b3a", "#3d8147", "#4f9452", "#275a31"].map(function (c) { return X.mat(c, { roughness: 0.55, side: T.DoubleSide }); });
  for (i = 0; i < 34; i++) { var a = i * 2.399963, t = i / 34, m = new T.Mesh(geo, greens[i % 4]); m.rotation.order = "YXZ"; m.rotation.y = a; m.rotation.x = 0.15 + (1 - t) * 0.95; m.scale.setScalar(s * (0.75 + ((i * 7) % 5) * 0.09)); m.position.set(x, y + (0.34 + t * 0.34) * s, z); m.castShadow = true; X.g.add(m); }
}
function zg3Downlight(X, x, y, z, len) {
  X.cyl(0.05, 0.05, 0.03, X.mat("#d9dde3", { roughness: 0.3, metalness: 0.8 }), x, y - 0.03, z, 24); X.cyl(0.034, 0.034, 0.006, X.glow("#fff6df"), x, y - 0.036, z, 20);
  var T = X.T, cone = new T.Mesh(new T.ConeGeometry((len || 1) * 0.3, len || 1, 40, 1, true), new T.MeshBasicMaterial({ color: "#fff2d0", transparent: true, opacity: 0.022, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }));
  cone.position.set(x, y - 0.04 - (len || 1) / 2, z); cone.renderOrder = 4; X.g.add(cone);
}
/* ---------- the MINDz signature shapes: tapered brand wings, lit fascia, backlit graphic ---------- */
function zg3Signature(X, p) {
  var T = X.T, br = zg3Paint(X, X.lk.body), deep = zg3Paint(X, X.pal.S), sec = zg3Paint(X, X.pal.S), acc = zg3Paint(X, X.pal.A), white = X.mat("#fbfbfc", { roughness: 0.2 }), w = p.w, h = p.h, y = p.y, z = p.z, i;
  var head = Math.min(0.52, h * 0.17), wingB = Math.min(0.62, w * 0.14), wingT = wingB * 0.55, depth = 0.55;
  X.box(w - 0.1, h, 0.08, deep, 0, y, z - 0.02);
  zg3Lit(X, w - wingB * 2 + (wingB - wingT), h - head - 0.04, 0, y + 0.02, z + 0.03, 0, function () { var ar = (w - wingB - wingT) / (h - head - 0.04); return X.o.visual ? zg3VisualPanel(X, { ar: ar }) : zg3Hero(X, ar, p.side || 0); });
  [-1, 1].forEach(function (s) {
    var sh = new T.Shape(); sh.moveTo(s * w / 2, 0); sh.lineTo(s * (w / 2 - wingB), 0); sh.lineTo(s * (w / 2 - wingT), h - head); sh.lineTo(s * (w / 2 - wingT), h); sh.lineTo(s * w / 2, h); sh.lineTo(s * w / 2, 0);
    var g = new T.ExtrudeGeometry(sh, { depth: depth, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }); X.add(new T.Mesh(g, br), 0, y, z);
    var len = Math.hypot(wingB - wingT, h - head), led = X.box(0.022, len, 0.022, X.glow(X.lk ? X.lk.led : "#ffffff"), s * (w / 2 - (wingB + wingT) / 2 - 0.012), y + (h - head) / 2 - len / 2, z + depth + 0.012);
    led.rotation.z = s * Math.atan((wingB - wingT) / (h - head));
    X.box(0.09, h - head, 0.03, acc, s * (w / 2 - 0.05), y, z + depth + 0.014);
  });
  X.box(w - wingT * 2, 0.06, depth + 0.012, acc, 0, y + h - head - 0.075, z + depth / 2);
  X.box(w - wingT * 2, head, depth, sec, 0, y + h - head, z + depth / 2);
  X.box(w - wingT * 2 - 0.1, 0.02, 0.03, X.glow(X.lk ? X.lk.led : "#ffffff"), 0, y + h - head - 0.012, z + depth - 0.05);
  var sw = Math.min(w * 0.5, 2.6), sht = Math.min(0.78, h * 0.25);
  zg3Lightbox(X, sw, sht, 0.2, 0, y + h - head * 0.62, z + depth + 0.02, white);
  var n = Math.max(2, Math.round(w / 1.5)); for (i = 0; i < n; i++) zg3Downlight(X, -(w - wingB * 2.4) / 2 + i * (w - wingB * 2.4) / (n - 1), y + h - head, z + depth - 0.12, (h - head) * 0.75);
}
function zg3Grand(X, p) {
  var T = X.T, br = zg3Paint(X, X.lk.body), white = X.mat("#fbfbfc", { roughness: 0.2 }), w = p.w, h = p.h, y = p.y, z = p.z, cd = p.cd, i;
  var fas = Math.min(0.6, h * 0.19);
  X.box(w, h - fas, 0.08, zg3Paint(X, zsMix(X.lk.body, "#ffffff", X.lk.art === "dark" || X.lk.art === "neon" ? 0.08 : 0.9), { emissiveIntensity: 0.08 }), 0, y, z - 0.02);
  X.box(w, 0.14, cd, br, 0, y + h - 0.14, z + cd / 2);
  X.box(w, fas, 0.14, br, 0, y + h - fas, z + cd);
  X.box(w + 0.004, fas * 0.12, 0.15, zg3Paint(X, X.pal.A), 0, y + h - fas, z + cd);
  X.box(w + 0.004, fas * 0.07, 0.15, zg3Paint(X, X.pal.S), 0, y + h - fas + fas * 0.12, z + cd);
  X.box(w - 0.12, 0.022, 0.03, X.glow(X.lk ? X.lk.led : "#ffffff"), 0, y + h - fas - 0.012, z + cd + 0.06);
  zg3Lightbox(X, Math.min(w * 0.52, 2.8), fas * 0.82, 0.08, 0, y + h - fas * 0.91, z + cd + 0.11, white);
  [-1, 1].forEach(function (s) { X.box(0.14, h - fas, 0.14, zg3Paint(X, X.pal.S), s * (w / 2 - 0.07), y, z + cd); X.box(0.14, h - fas, cd * 0.62, br, s * (w / 2 - 0.07), y, z + cd * 0.31); });
  var sw = Math.min(1.9, w * 0.36), sh = sw * 0.6;
  zg3Lit(X, sw, sh, 0, y + h - fas - sh - 0.28, z + 0.035, 0, function () { return X.o.visual ? zg3VisualPanel(X, { ar: sw / sh }) : zg3Hero(X, sw / sh, 0); });
  X.box(sw + 0.08, sh + 0.08, 0.04, br, 0, y + h - fas - sh - 0.32, z + 0.005);
  if (w >= 4) [-1, 1].forEach(function (s) { var tw = Math.min(1.05, w * 0.18), tx = s * (w / 2 - tw / 2 - 0.3);
    X.box(tw + 0.07, tw * 1.35 + 0.07, 0.04, br, tx, y + 0.72, z + 0.005);
    zg3Lit(X, tw, tw * 1.35, tx, y + 0.755, z + 0.035, 0, function () { return X.o.visual ? zg3VisualPanel(X, { ar: 1 / 1.35 }) : zg3Hero(X, 1 / 1.35, 0); }); });
  for (i = 0; i < 3; i++) { var px = (i - 1) * 0.6; X.rbox(0.42, 0.42, 0.42, 0.07, white, px, y, z + 0.5, 0); X.box(0.43, 0.06, 0.43, zg3Paint(X, [X.pal.P, X.pal.S, X.pal.A][i]), px, y + 0.3, z + 0.5); }
  var n = Math.max(3, Math.round(w / 1.3)); for (i = 0; i < n; i++) zg3Downlight(X, -w / 2 + 0.4 + i * (w - 0.8) / (n - 1), y + h - 0.14, z + cd - 0.3, h * 0.55);
}

/* ---------- the venue around the stand (never part of the stand, never in the parts list) ---------- */
var ZG3_VENUES = [["hotel", "Hotel ballroom"], ["expo", "Expo hall"], ["studio", "Studio"]];
function zg3Venue(S, X, rec) {
  var v = rec.o.venue || "hotel"; if (v === "studio") return;
  var T = S.T, hotel = v === "hotel", G = new T.Group();
  function tex(wd, ht, draw, rx, ry) { var c = document.createElement("canvas"); c.width = wd; c.height = ht; draw(c.getContext("2d")); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); } return t; }
  var carpet = tex(512, 512, function (g) { g.fillStyle = hotel ? "#24151b" : "#23272e"; g.fillRect(0, 0, 512, 512); var i;
    if (hotel) { g.strokeStyle = "rgba(196,156,112,.2)"; g.lineWidth = 7; for (i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var x = i * 128 + 64, y = j * 128 + 64; g.beginPath(); g.ellipse(x, y, 52, 22, 0.78, 0, 6.3); g.stroke(); g.beginPath(); g.ellipse(x, y, 52, 22, -0.78, 0, 6.3); g.stroke(); } }
    for (i = 0; i < 9000; i++) { g.fillStyle = "rgba(" + (i % 2 ? "255,255,255" : "0,0,0") + ",.035)"; g.fillRect((i * 193) % 512, (i * 389) % 512, 2, 2); } }, 30, 30);
  var fl = new T.Mesh(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({ map: carpet, roughness: 0.96 })); fl.rotation.x = -Math.PI / 2; fl.position.y = -0.004; fl.receiveShadow = true; G.add(fl);
  var wall = tex(2048, 640, function (g) {
    var gr = g.createLinearGradient(0, 0, 0, 640); if (hotel) { gr.addColorStop(0, "#8d7358"); gr.addColorStop(0.5, "#d9c6a8"); gr.addColorStop(1, "#b49a7b"); } else { gr.addColorStop(0, "#0c111a"); gr.addColorStop(1, "#2a3342"); } g.fillStyle = gr; g.fillRect(0, 0, 2048, 640);
    var i;
    if (hotel) { for (i = 0; i < 7; i++) { var x = 40 + i * 292; g.fillStyle = "#c7b08e"; g.fillRect(x - 26, 40, 34, 600); g.fillStyle = "rgba(255,232,190,.55)"; g.beginPath(); g.moveTo(x + 50, 640); g.lineTo(x + 50, 420); g.arc(x + 146, 420, 96, Math.PI, 0); g.lineTo(x + 242, 640); g.fill(); g.strokeStyle = "#8a6c4b"; g.lineWidth = 9; g.stroke();
        var sc = g.createRadialGradient(x - 9, 385, 2, x - 9, 385, 80); sc.addColorStop(0, "rgba(255,236,190,.95)"); sc.addColorStop(1, "rgba(255,236,190,0)"); g.fillStyle = sc; g.fillRect(x - 95, 300, 172, 170); } g.fillStyle = "#7b6247"; g.fillRect(0, 250, 2048, 12); }
    else { g.strokeStyle = "#59657a"; g.lineWidth = 6; for (i = 0; i < 2048; i += 64) { g.beginPath(); g.moveTo(i, 90); g.lineTo(i + 64, 140); g.moveTo(i + 64, 90); g.lineTo(i, 140); g.stroke(); } g.fillStyle = "#59657a"; g.fillRect(0, 84, 2048, 8); g.fillRect(0, 138, 2048, 8);
      for (i = 0; i < 16; i++) { var lx = 64 + i * 130, l = g.createRadialGradient(lx, 160, 1, lx, 160, 70); l.addColorStop(0, "rgba(210,230,255,.95)"); l.addColorStop(1, "rgba(210,230,255,0)"); g.fillStyle = l; g.fillRect(lx - 70, 90, 140, 140); }
      for (i = 0; i < 9; i++) { g.fillStyle = "rgba(120,140,170,.16)"; g.fillRect(40 + i * 232, 360 + (i % 3) * 30, 170, 280); g.fillStyle = "rgba(190,215,255,.2)"; g.fillRect(40 + i * 232, 360 + (i % 3) * 30, 170, 34); } } });
  var wm = new T.Mesh(new T.PlaneGeometry(30, 7.5), new T.MeshBasicMaterial({ map: wall, fog: false })); wm.position.set(0, 3.74, -(zg3Clamp(rec.o.d, 1.5, 10, 3) / 2) - 4.2); wm.material.color.setScalar(hotel ? 0.62 : 0.85); G.add(wm);
  S.scene.add(G); if (S.mir) S.mir.visible = false;
}

function zg3FacePanel(X, W, H, x, y, z, ry, role, side) {
  var am = role === "hero" ? X.art(W / H, { role: role, draw: function () { return X.o.visual ? zg3VisualPanel(X, { ar: W / H }) : zg3Hero(X, W / H, side || 0); } }) : X.art(W / H, { role: role });
  return X.panel(W, H, am, x, y, z, ry, { d: 0.012 });
}
function zg3Build(X, o) {
  zg3SetLook(X, o);
  var T = X.T, pl = zg3Plan(o), wh = X.mat("#f4f5f7", { roughness: 0.3 }), tr = X.mat(X.trim, { roughness: 0.28, envMapIntensity: 1 }), mn = X.mat(X.main, { roughness: 0.3 }), sf = X.mat(X.surf, { roughness: 0.3 }), dk = X.mat("#14161c");
  var M = { white: wh, trim: tr, main: mn, surf: sf, dark: dk };
  var scr = pl.parts.filter(function (p) { return p.t === "screen"; })[0], shf = pl.parts.filter(function (p) { return p.t === "shelves"; })[0];
  var heroSide = scr && o.layout !== "island" ? (scr.x > 0.1 ? -1 : scr.x < -0.1 ? 1 : 0) : shf ? (shf.x > 0 ? -1 : 1) : 0;
  pl.parts.forEach(function (p) {
    var ry = p.ry || 0, nx = Math.sin(ry), nz = Math.cos(ry), i;
    if (p.t === "stock") zg3BuildStock(X, p);
    else if (p.t === "signature") zg3Signature(X, p);
    else if (p.t === "grand") zg3Grand(X, p);
    else if (p.t === "softframe" || p.t === "curve" || p.t === "halo" || p.t === "arch" || p.t === "fins" || p.t === "stations" || p.t === "grid") zg3Shape(X, p);
    else if (p.t === "bar") { zg3HighTable(X, p.x, p.z, p.y); zg3Stool(X, p.x - 0.48, p.z + 0.14, p.y); zg3Stool(X, p.x + 0.46, p.z - 0.12, p.y); }
    else if (p.t === "screenstand") { X.box(0.55, 0.04, 0.45, wh, p.x, p.y, p.z); X.box(0.1, 1.1, 0.07, wh, p.x, p.y, p.z - 0.06); zg3Screen(X, p.w, p.h, p.x, p.y + 0.95, p.z); }
    else if (p.t === "floor") {
      zt3Plat(X, p.w, p.d, 0.1, p.kind === "light" ? "light" : p.kind);
      var edge = X.glow(X.lk.art === "light" || X.lk.art === "bold" ? X.pal.A : X.lk.led); X.box(p.w + 0.03, 0.028, 0.02, edge, 0, 0.045, p.d / 2 + 0.006).castShadow = false;
      [-1, 1].forEach(function (sg) { X.box(0.02, 0.028, p.d, edge, sg * (p.w / 2 + 0.006), 0.045, 0).castShadow = false; });
    } else if (p.t === "wall") {
      X.box(p.w, p.h, p.d, M[p.mat], p.x, p.y, p.z, ry);
      if (p.art) { var aw = p.w - (p.art === "hero" ? 0.16 : 0.2), ah = p.art === "hero" ? p.h - 0.16 : p.h * 0.6;
        zg3FacePanel(X, aw, ah, p.x + nx * (p.d / 2 + 0.008), p.y + (p.art === "hero" ? 0.08 : p.h * 0.2), p.z + nz * (p.d / 2 + 0.008), ry, p.art, p.name === "Back wall" || /^Core/.test(p.name) ? heroSide : 0); }
    } else if (p.t === "block") {
      X.box(p.w, p.h, p.d, M[p.mat], p.x, p.y, p.z);
      if (p.face) zg3FacePanel(X, Math.min(p.w * 0.6, p.h * 6), p.h * 0.82, p.x, p.y + p.h * 0.09, p.z + p.d / 2 + 0.008, 0, p.face);
    } else if (p.t === "tower") {
      X.box(p.w, p.h, p.d, tr, p.x, p.y, p.z);
      zg3FacePanel(X, p.w * 0.82, p.w * 0.82, p.x, p.y + p.h - p.w, p.z + p.d / 2 + 0.008, 0, "plate");
      X.box(0.035, p.h - 0.3, 0.02, X.glow(X.lk ? X.lk.led : "#ffffff"), p.x + (p.x < 0 ? 1 : -1) * p.w / 2, p.y + 0.15, p.z + p.d / 2);
    } else if (p.t === "sign") {
      X.box(p.w, p.h, p.d, wh, p.x, p.y, p.z);
      zg3FacePanel(X, p.w * 0.8, p.h * 0.8, p.x, p.y + p.h * 0.1, p.z + p.d / 2 + 0.008, 0, "plate");
      zg3FacePanel(X, p.w * 0.8, p.h * 0.8, p.x, p.y + p.h * 0.1, p.z - p.d / 2 - 0.008, Math.PI, "plate");
      zg3FacePanel(X, p.d * 0.8, p.h * 0.8, p.x + p.w / 2 + 0.008, p.y + p.h * 0.1, p.z, Math.PI / 2, "plate");
      zg3FacePanel(X, p.d * 0.8, p.h * 0.8, p.x - p.w / 2 - 0.008, p.y + p.h * 0.1, p.z, -Math.PI / 2, "plate");
      X.box(p.w, 0.03, p.d, X.glow(X.ac), p.x, p.y - 0.03, p.z);
    } else if (p.t === "led") {
      X.box(p.w, p.h, p.d, X.glow(X.lk ? X.lk.led : "#ffffff"), p.x, p.y, p.z).castShadow = false;
    } else if (p.t === "spot") {
      zt3Spot(X, p.x, p.y, p.z, 0); X.lamp("#ffe9c8", 1.4, p.x, p.y - 0.15, p.z, 4);
    } else if (p.t === "counter") {
      zg3Counter(X, p.w + 0.05, p.h + 0.05, p.d + 0.08, p.x, p.y, p.z);
    } else if (p.t === "screen") {
      zg3Screen(X, p.w, p.h, p.x, p.y, p.z);
    } else if (p.t === "shelves") {
      var G = new T.Group(); G.position.set(p.x, p.y, p.z); G.rotation.y = p.ry || 0; X.g.add(G);
      X.box(p.w, p.h, 0.04, wh, 0, 0, -p.d / 2, 0, G);
      for (i = 0; i < 3; i++) { var sy = 0.12 + i * 0.42; X.box(p.w, 0.035, p.d, tr, 0, sy, 0, 0, G);
        [-0.28, 0, 0.28].forEach(function (dx, j) { X.box(0.13, 0.2 + ((i + j) % 2) * 0.06, 0.09, X.mat([X.pal.P, X.pal.S, X.pal.A, "#f4f5f7"][(i * 3 + j) % 4]), dx, sy + 0.035, 0, 0, G); }); }
    } else if (p.t === "meeting") {
      X.cyl(0.36, 0.36, 0.03, wh, p.x, p.y + 0.72, p.z, 40); X.cyl(0.035, 0.035, 0.72, X.metal(), p.x, p.y, p.z, 16); X.cyl(0.24, 0.24, 0.02, X.metal(), p.x, p.y, p.z, 32);
      [[-0.55, 0.1], [0.55, -0.1]].forEach(function (q) { X.cyl(0.2, 0.2, 0.07, X.mat(X.ac, { roughness: 0.6 }), p.x + q[0], p.y + 0.44, p.z + q[1], 28); X.cyl(0.02, 0.02, 0.44, X.metal(), p.x + q[0], p.y, p.z + q[1], 12);
        X.box(0.05, 0.34, 0.36, X.mat(X.ac, { roughness: 0.6 }), p.x + q[0] * 1.32, p.y + 0.55, p.z + q[1]); });
    } else if (p.t === "game") {
      X.box(0.5, 0.05, 0.4, dk, p.x, p.y, p.z); X.box(0.07, 1.05, 0.07, X.metal(), p.x, p.y, p.z - 0.05);
      var cols = [X.pal.P, X.pal.S, X.pal.A, "#f4f5f7"];
      for (i = 0; i < 8; i++) { var sh = new T.Shape(); sh.moveTo(0, 0); sh.absarc(0, 0, 0.4, i * Math.PI / 4, (i + 1) * Math.PI / 4, false); sh.lineTo(0, 0);
        X.add(new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: false }), X.mat(cols[i % 4])), p.x, p.y + 1.35, p.z); }
      X.sph(0.06, X.metal(), p.x, p.y + 1.35, p.z + 0.05);
    } else if (p.t === "storage") {
      X.box(p.w, p.h, p.d, sf, p.x, p.y, p.z); X.box(p.w * 0.6, p.h * 0.86, 0.012, mn, p.x, p.y, p.z + p.d / 2 + 0.006); X.sph(0.025, X.metal(), p.x + p.w * 0.2, p.y + p.h * 0.45, p.z + p.d / 2 + 0.03);
    } else if (p.t === "plant") {
      zg3Plant(X, p.x, p.z, p.y, 1.15);
    }
  });
}
ZT3_B.zgbooth = { name: "Generated booth", kind: "3D", variants: ["Booth"], cam: { az: 0.36, el: 0.14, fit: 0.86 }, hidden: true, exp: 1.08, venue: zg3Venue, build: function (X, v, o) { zg3Build(X, o); } };

/* ----- uploaded campaign visual: it replaces the drawn key visual on the large panels ----- */
var ZG3_VIS = {};
function zg3VisImg(u) { if (!ZG3_VIS[u.length + u.slice(-32)]) ZG3_VIS[u.length + u.slice(-32)] = zbrImg(u); return ZG3_VIS[u.length + u.slice(-32)]; }
async function zg3VisualPanel(X, p) {
  var im = await zg3VisImg(X.o.visual), ar = p.ar, W = ar >= 1 ? 1400 : Math.max(48, Math.round(1400 * ar)), H = ar >= 1 ? Math.max(48, Math.round(1400 / ar)) : 1400;
  var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var g = cv.getContext("2d"), iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
  var cover = Math.max(W / iw, H / ih), fit = Math.min(W / iw, H / ih), k = cover / fit > 1.6 ? fit : cover;
  g.fillStyle = X.brand; g.fillRect(0, 0, W, H); g.drawImage(im, (W - iw * k) / 2, (H - ih * k) / 2, iw * k, ih * k);
  if (X.br && X.br.cv) { var L = X.br.cv, pad = Math.min(W, H) * 0.05, lw = Math.min(W * 0.28, L.width), lh = lw * L.height / L.width; if (lh > H * 0.16) { lh = H * 0.16; lw = lh * L.width / L.height; }
    g.fillStyle = "#ffffff"; g.fillRect(pad, pad, lw + pad, lh + pad * 0.8); g.drawImage(L, pad * 1.5, pad * 1.4, lw, lh); }
  return cv;
}

/* ----- event pieces, built in the same look as the stands ----- */
function zg3Label(X, W, H, x, y, z, ry, text, grp) {
  return zg3Lit(X, W, H, x, y, z, ry, function () { var cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round(1024 * H / W); var g = cv.getContext("2d"), dk = X.lk.art === "dark" || X.lk.art === "neon" || X.lk.art === "bold";
    g.fillStyle = dk ? zsMix(X.brand, "#05070d", X.lk.art === "bold" ? 0 : 0.7) : "#ffffff"; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = dk ? "#ffffff" : zsMix(X.brand, "#000000", 0.15); g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 " + Math.round(cv.height * 0.46) + "px 'Segoe UI',Tahoma,Arial"; g.fillText(text, cv.width / 2, cv.height / 2, cv.width * 0.9); return cv; }, grp);
}
function zg3Repeat(X, ar) {
  var W = 2000, H = Math.round(2000 / ar), cv = document.createElement("canvas"); cv.width = W; cv.height = H; var g = cv.getContext("2d"), L = X.br && X.br.cv, dk = X.lk.art === "dark" || X.lk.art === "neon" || X.lk.art === "bold";
  g.fillStyle = dk ? zsMix(X.brand, "#05070d", X.lk.art === "bold" ? 0 : 0.78) : X.lk.art === "warm" ? "#f4eee2" : "#ffffff"; g.fillRect(0, 0, W, H);
  var cw = W / 5, ch = H / 5, r, c;
  for (r = 0; r < 5; r++) for (c = 0; c < 5; c++) { var x = (c + 0.5) * cw + (r % 2 ? cw * 0.18 : -cw * 0.18), y = (r + 0.5) * ch;
    if (L) { var k = Math.min(cw * 0.56 / L.width, ch * 0.38 / L.height); if (dk) zg3Pill(g, x, y - L.height * k / 2, L.width * k, L.height * k); g.drawImage(L, x - L.width * k / 2, y - L.height * k / 2, L.width * k, L.height * k); }
    else { g.fillStyle = dk ? "#fff" : X.brand; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 " + Math.round(ch * 0.24) + "px 'Segoe UI',Tahoma,Arial"; g.fillText(X.spec.headline || "", x, y, cw * 0.8); } }
  return cv;
}
function zg3Vis(X, W, H, x, y, z, ry) { return zg3Lit(X, W, H, x, y, z, ry, function () { return X.o.visual ? zg3VisualPanel(X, { ar: W / H }) : zg3Hero(X, W / H, 0); }); }
function zg3Event(X, o) {
  zg3SetLook(X, o);
  var T = X.T, k = o.kind, br = zg3Paint(X, X.lk.body), white = X.mat("#fbfbfc", { roughness: 0.2 }), black = X.mat("#101115", { roughness: 0.35 }), led = X.glow(X.lk.led), chrome = X.metal("#e6e9ee"), sec = zg3Paint(X, X.pal.S), acc = zg3Paint(X, X.pal.A), i;
  function wing(x, w, h, z, d, slant) { var sh = new T.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(w / 2 + slant, h); sh.lineTo(-w / 2 + slant, h); sh.lineTo(-w / 2, 0); var g = new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }); g.translate(0, 0, -d / 2); return X.add(new T.Mesh(g, br), x, 0, z); }
  function strip(w, h, d, x, y, z) { return X.box(w, h, d, acc, x, y, z); }
  if (k === "gate") {
    var neon = o.look === "neon" || o.look === "luxe";
    if (neon) { [0, 1, 2].forEach(function (j) { var w = 4.4 - j * 0.55, h = 3.5 - j * 0.24; zg3ArchShape(X, w, h, 0.22, 0.24, [br, sec, acc][j], 0, 0, -j * 0.75); zg3ArchShape(X, w - 0.43, h - 0.215, 0.035, 0.05, led, 0, 0, -j * 0.75 + 0.14); });
      zg3Lightbox(X, 1.9, 0.6, 0.16, 0, 2.72, 0.2, white); }
    else { [-1, 1].forEach(function (s) { wing(s * 2.05, 0.75, 3.3, 0, 0.6, -s * 0.22); var l = X.box(0.025, 3.25, 0.025, led, s * 1.56, 0.02, 0.31); l.rotation.z = s * 0.066; });
      X.box(4.3, 0.7, 0.6, sec, 0, 2.9, 0); strip(4.32, 0.07, 0.62, 0, 2.9, 0); X.box(3.1, 0.025, 0.03, led, 0, 2.88, 0.29); zg3Lightbox(X, 2.4, 0.85, 0.2, 0, 2.86, 0.34, white); }
    var run = new T.Mesh(new T.BoxGeometry(2.2, 0.012, 4), zg3Paint(X, X.pal.S, { roughness: 0.9, emissiveIntensity: 0.05 })); [-1, 1].forEach(function (s) { X.box(0.12, 0.014, 4, acc, s * 0.98, 0, 0.4); }); X.add(run, 0, 0.006, 0.4);
    [-1, 1].forEach(function (s) { zg3Plant(X, s * 2.75, 0.45, 0, 1.6); X.box(0.02, 0.012, 4, led, s * 1.12, 0, 0.4); });
  } else if (k === "stage") {
    X.box(8.4, 0.45, 3.4, black, 0, 0, 0); X.box(8.42, 0.04, 0.03, led, 0, 0.34, 1.71); X.box(8.42, 0.02, 0.03, led, 0, 0.02, 1.71);
    for (i = 0; i < 2; i++) X.box(1.3, 0.15, 0.3, black, -2.9, i * 0.15, 2.15 - i * 0.3);
    X.box(5.3, 3.0, 0.16, black, 0, 0.45, -1.5); zg3Vis(X, 5.1, 2.82, 0, 0.54, -1.41, 0);
    [-1, 1].forEach(function (s) { wing(s * 3.25, 0.95, 3.4, -1.45, 0.3, s * 0.35); strip(0.4, 3.0, 0.04, s * 2.85, 0.45, -1.38).material = sec;
      for (i = 0; i < 4; i++) { var b = X.box(0.05, 2.3 + i * 0.28, 0.05, led, s * (3.95 + i * 0.22), 0.45, -1.2 - i * 0.04); b.rotation.z = -s * 0.1; } });
    zg3Lightbox(X, 1.7, 0.5, 0.14, 0, 3.5, -1.45, br);
    zg3Counter(X, 0.85, 1.0, 0.5, -2.1, 0.45, 0.5);
    [1.4, 2.4].forEach(function (cx) { X.rbox(0.62, 0.34, 0.6, 0.08, white, cx, 0.55, 0.2, 0); X.rbox(0.62, 0.5, 0.14, 0.06, white, cx, 0.86, -0.06, 0); X.box(0.5, 0.1, 0.46, black, cx, 0.45, 0.2); });
    X.cyl(0.28, 0.28, 0.03, X.glass("#dfeaf2", 0.45), 1.9, 0.93, 0.55, 40); X.cyl(0.025, 0.025, 0.48, chrome, 1.9, 0.45, 0.55, 12);
  } else if (k === "backdrop") {
    X.box(4.2, 0.09, 1.5, white, 0, 0, 0.45); X.box(4.22, 0.025, 0.02, led, 0, 0.04, 1.21);
    X.box(4.06, 2.56, 0.1, sec, 0, 0.09, -0.2); strip(4.1, 0.09, 0.14, 0, 2.62, -0.2); zg3Lit(X, 3.9, 2.4, 0, 0.17, -0.13, 0, function () { return X.o.visual ? zg3VisualPanel(X, { ar: 3.9 / 2.4 }) : zg3Repeat(X, 3.9 / 2.4); });
    [-1, 1].forEach(function (s) { zg3Downlight(X, s * 1.1, 2.75, 0.05, 1.8); X.box(0.05, 0.05, 0.5, black, s * 1.1, 2.74, -0.05);
      X.cyl(0.17, 0.19, 0.035, chrome, s * 1.65, 0.09, 1.0, 32); X.cyl(0.028, 0.028, 0.95, chrome, s * 1.65, 0.1, 1.0, 16); X.sph(0.05, chrome, s * 1.65, 1.07, 1.0); });
    var rope = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-1.65, 1.02, 1.0), new T.Vector3(0, 0.82, 1.0), new T.Vector3(1.65, 1.02, 1.0)]), 48, 0.028, 12), acc); X.add(rope, 0, 0, 0);
  } else if (k === "podium") {
    X.cyl(0.95, 0.95, 0.09, black, 0, 0, 0, 64); var ring = new T.Mesh(new T.TorusGeometry(0.95, 0.012, 8, 96), led); ring.rotation.x = Math.PI / 2; X.add(ring, 0, 0.09, 0);
    var prof = new T.Shape(); prof.moveTo(-0.22, 0); prof.lineTo(0.22, 0); prof.quadraticCurveTo(0.2, 0.5, 0.36, 1.08); prof.lineTo(-0.36, 1.08); prof.quadraticCurveTo(-0.2, 0.5, -0.22, 0);
    var g = new T.ExtrudeGeometry(prof, { depth: 0.44, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 3, curveSegments: 24 }); g.translate(0, 0, -0.22); X.add(new T.Mesh(g, br), 0, 0.09, 0);
    zg3Lit(X, 0.34, 0.24, 0, 0.82, 0.24, 0, function () { return zg3SignCanvas(X, 0.34 / 0.24); }); var top = X.box(0.82, 0.04, 0.56, white, 0, 1.17, 0); top.rotation.x = 0.16;
    [-1, 1].forEach(function (s) { X.box(0.014, 0.98, 0.01, led, s * 0.2, 0.13, 0.24); });
    strip(0.56, 0.05, 0.47, 0, 0.3, 0); X.box(0.5, 0.035, 0.465, sec, 0, 0.36, 0);
    X.cyl(0.007, 0.007, 0.26, chrome, 0.12, 1.2, -0.08, 8); X.sph(0.022, black, 0.12, 1.47, -0.08);
  } else if (k === "rollup") {
    [-1, 1].forEach(function (s) { var x = s * 0.62, ry = -s * 0.16; X.rbox(0.92, 0.09, 0.3, 0.03, chrome, x, 0, 0, ry); X.cyl(0.01, 0.01, 2.0, chrome, x, 0.09, -0.04, 8);
      var m = zg3Lit(X, 0.85, 2.0, x, 0.09, 0.0, ry, function () { return X.o.visual ? zg3VisualPanel(X, { ar: 0.425 }) : zg3Hero(X, 0.425, 0); }); m.castShadow = true;
      X.rbox(0.88, 0.035, 0.035, 0.012, chrome, x, 2.09, 0.0, ry); X.box(0.9, 0.05, 0.305, s < 0 ? sec : acc, x, 0.035, 0, ry); });
  } else if (k === "regdesk") {
    X.box(3.7, 2.5, 0.12, br, 0, 0, -0.75); zg3Vis(X, 3.4, 1.5, 0, 0.82, -0.68, 0); zg3Label(X, 2.2, 0.34, 0, 2.6, -0.66, 0, "REGISTRATION"); X.box(2.3, 0.42, 0.1, sec, 0, 2.56, -0.72); strip(3.7, 0.07, 0.14, 0, 2.43, -0.75);
    [-0.95, 0.95].forEach(function (x) { zg3Counter(X, 1.6, 1.02, 0.62, x, 0, 0.25); zg3Screen(X, 0.34, 0.22, x + 0.45, 1.14, 0.12); });
    [-1, 1].forEach(function (s) { zg3Plant(X, s * 2.1, -0.3, 0, 1.5); });
  } else {
    [["MAIN HALL  \u2192", -0.75], ["\u2190  WORKSHOPS", 0.75]].forEach(function (q) { X.rbox(0.82, 0.08, 0.34, 0.03, black, q[1], 0, 0, 0); X.box(0.74, 2.05, 0.1, q[1] < 0 ? br : sec, q[1], 0.08, 0); strip(0.75, 0.09, 0.11, q[1], 1.04, 0); X.box(0.012, 2.05, 0.11, led, q[1] - 0.376, 0.08, 0); zg3Lightbox(X, 0.62, 0.34, 0.11, q[1], 1.66, 0.01, white); zg3Label(X, 0.62, 0.2, q[1], 1.3, 0.056, 0, q[0]); zg3Lit(X, 0.62, 0.95, q[1], 0.22, 0.056, 0, function () { return zg3Hero(X, 0.62 / 0.95, 0); }); });
  }
}
var ZG3_EV = ["gate", "stage", "backdrop", "podium", "rollup", "regdesk", "signage"];
/* ----- giveaways: the chosen items styled together on a photo set ----- */
var ZG3_TALL = { tote: 1, bottles: 1, shirt: 1 };
function zg3SetColors(X, look) {
  var b = X.brand, C = X.pal || zg3Pal(null, b), deep = zsMix(zsLum(C.S) < zsLum(b) ? C.S : b, "#05070d", 0.55);
  return { clean: { wall: "#e9edf3", floor: "#f4f6f9", plinth: "#ffffff", accent: b, glow: null },
    luxe: { wall: "#1b1c22", floor: "#121318", plinth: "#2a2c36", accent: C.own ? C.A : "#c9a46a", glow: C.own ? zsMix(C.A, "#ffffff", 0.15) : "#ffbe63" },
    warm: { wall: "#e7d6ba", floor: "#c6a57e", plinth: "#f4ebdd", accent: C.own ? b : "#c4704a", glow: null },
    neon: { wall: deep, floor: "#080b16", plinth: zsMix(b, "#05070d", 0.55), accent: b, glow: zsMix(b, "#ffffff", 0.45) },
    bold: { wall: zsMix(b, "#ffffff", 0.8), floor: zsMix(b, "#ffffff", 0.66), plinth: "#ffffff", accent: b, glow: null } }[look] || null;
}
/* each piece gets its own colourway so the set reads as one collection, not one colour */
function zg3Way(X, n) {
  var C = X.pal, W = "#f4f4f2", dark = function (c) { return zsLum(c) < 0.45; }, S = dark(C.S) ? C.S : zsMix(C.P, "#05070d", 0.55);
  var w = [{ cw: 0, brand: C.P, surf: W, trim: C.A, dk: C.S }, { cw: 2, brand: C.P, surf: C.P, trim: C.A, dk: S }, { cw: 1, brand: dark(C.A) ? C.P : C.A, surf: S, trim: C.B, dk: S }, { cw: 0, brand: dark(C.S) ? C.S : C.P, surf: W, trim: C.B, dk: C.P }].concat(C.fourth ? [{ cw: 2, brand: C.B, surf: C.B, trim: C.P, dk: S }] : []);
  w = w[n % w.length];
  X.cw = w.cw; X.brand = X.ac = w.brand; X.surf = w.surf; X.main = w.cw === 0 ? X.white : w.surf; X.trim = w.trim; X.dk = w.dk; X.ac2 = C.A; X.ink = w.cw === 0 ? "#15171c" : "#ffffff";
}
function zg3Merch(X, o) {
  zg3SetLook(X, o); X.perItem = true;
  var T = X.T, C = zg3SetColors(X, o.look || "clean") || zg3SetColors(X, "clean"), root = X.g;
  var items = (o.items || []).filter(function (it) { return ZT3_B[it[0]] && it[0].indexOf("zg") !== 0; });
  var back = items.filter(function (it) { return ZG3_TALL[it[0]]; }), front = items.filter(function (it) { return !ZG3_TALL[it[0]]; });
  if (items.length < 4) { front = items; back = []; }
  while (front.length > 4) back.push(front.pop());
  var single = items.length === 1, turn = o.turn || 0, order = turn + (o.look === "bold" ? 1 : 0), plinth = X.mat(C.plinth, { roughness: 0.55 });
  function place(it, x, z, ph, tw, th, td, ry, i) {
    var G = new T.Group(), inner = new T.Group(), keep = [X.cw, X.brand, X.ac, X.surf, X.main, X.trim, X.dk, X.ac2, X.ink];
    X.g = G; zg3Way(X, order++); ZT3_B[it[0]].build(X, it[1], X.o); X.g = root; inner.add(G);
    X.cw = keep[0]; X.brand = keep[1]; X.ac = keep[2]; X.surf = keep[3]; X.main = keep[4]; X.trim = keep[5]; X.dk = keep[6]; X.ac2 = keep[7]; X.ink = keep[8];
    if (it[0] === "shirt" || it[0] === "badge") G.rotation.x = Math.PI / 2;
    inner.updateMatrixWorld(true);
    var bb = new T.Box3().setFromObject(inner), sz = bb.getSize(new T.Vector3()), c = bb.getCenter(new T.Vector3());
    var k = Math.min(tw / Math.max(0.01, sz.x), th / Math.max(0.01, sz.y), td / Math.max(0.01, sz.z));
    G.position.set(-c.x, -bb.min.y, -c.z);
    inner.scale.setScalar(k); inner.position.set(x, ph, z); inner.rotation.y = ry + (it[0] === "cap" ? 0.65 : 0); root.add(inner);
    if (ph > 0.001) {
      var r = Math.max(sz.x, sz.z) * k / 2 + 0.05;
      if ((i + turn) % 2) X.cyl(r, r, ph, plinth, x, 0, z, 56);
      else X.box(r * 1.9, ph, Math.min(r * 1.9, 0.62), plinth, x, 0, z);
      if (C.glow) X.box(r * 1.7, 0.008, 0.008, X.glow(C.glow), x, ph - 0.03, z + ((i + turn) % 2 ? r : Math.min(r * 0.95, 0.31)) + 0.003).castShadow = false;
    }
  }
  function row(list, z, hs, tw, th, td, yaw) {
    var gap = tw + 0.04, x0 = -(list.length - 1) * gap / 2;
    list.forEach(function (it, i) {
      var x = x0 + i * gap, ph = hs[(i + turn) % hs.length];
      place(it, x, z + (Math.abs(x) * 0.12), ph, tw, th, td, -x * yaw, i);
    });
  }
  if (single) place(items[0], 0, 0, 0.16, 0.95, 0.85, 0.8, 0, 1);
  else {
    if (back.length) row(back, -0.34, [0.46, 0.64, 0.36], 0.5, 0.68, 0.42, 0.14);
    row(front, back.length ? 0.26 : 0, back.length ? [0.1, 0.2, 0.06] : [0.16, 0.3, 0.1], 0.42, 0.4, 0.4, 0.2);
  }
}
function zg3Set(S, X, rec) {
  var T = S.T, o = rec.o, C = zg3SetColors(X, o.look || "clean") || zg3SetColors(X, "clean"), G = new T.Group();
  var bb = S.bb, W = Math.max(1.2, bb.max.x - bb.min.x), back = bb.min.z - 0.28, turn = o.turn || 0;
  function mesh(g, col, x, y, z, extra) { var m = new T.Mesh(g, new T.MeshStandardMaterial(Object.assign({ color: col, roughness: 0.92, envMapIntensity: 0.55 }, extra || {}))); m.position.set(x, y, z); m.receiveShadow = true; m.castShadow = false; G.add(m); return m; }
  var fl = mesh(new T.PlaneGeometry(40, 40), C.floor, 0, -0.002, 0); fl.rotation.x = -Math.PI / 2;
  mesh(new T.PlaneGeometry(40, 16), C.wall, 0, 7.99, back - 0.08);
  var r = W * 0.34, hh = Math.max(0.5, (bb.max.y - bb.min.y) * 0.95);
  function arch(x, rad, ht, col, z) {
    var sh = new T.Shape(); sh.moveTo(-rad, 0); sh.lineTo(-rad, ht); sh.absarc(0, ht, rad, Math.PI, 0, true); sh.lineTo(rad, 0); sh.lineTo(-rad, 0);
    var m = mesh(new T.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false, curveSegments: 48 }), col, x, 0, z); m.castShadow = true; return m;
  }
  function line(x, rad, ht, z, col) {
    var pts = [], i; pts.push(new T.Vector3(-rad, 0, 0)); for (i = 0; i <= 40; i++) { var a = Math.PI - Math.PI * i / 40; pts.push(new T.Vector3(Math.cos(a) * rad, ht + Math.sin(a) * rad, 0)); } pts.push(new T.Vector3(rad, 0, 0));
    var m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts, false, "catmullrom", 0.05), 160, 0.012, 8, false), new T.MeshBasicMaterial({ color: col })); m.position.set(x, 0, z); G.add(m);
  }
  var look = o.look || "clean", side = turn % 2 ? 1 : -1;
  if (look === "clean") { arch(side * W * 0.2, r, hh * 0.75, zsMix(C.accent, "#ffffff", 0.82), back - 0.075); mesh(new T.BoxGeometry(W * 0.3, hh * 0.55, 0.05), C.accent, -side * W * 0.34, hh * 0.275, back - 0.05); }
  else if (look === "luxe") { [0, 1, 2].forEach(function (i) { line(0, r * (1 + i * 0.28), hh * 0.7, back - 0.05 + i * 0.004, i ? C.accent : C.glow); }); }
  else if (look === "warm") { arch(side * W * 0.18, r * 1.05, hh * 0.85, C.accent, back - 0.075); arch(-side * W * 0.3, r * 0.62, hh * 0.45, "#f1e3cb", back - 0.035); }
  else if (look === "neon") { [0, 1, 2].forEach(function (i) { line((i - 1) * W * 0.36, W * 0.14, hh * (i === 1 ? 1.05 : 0.7), back - 0.04, C.glow); }); }
  else { var disc = mesh(new T.CircleGeometry(r * 1.25, 64), C.accent, side * W * 0.2, hh * 0.9, back - 0.07); disc.material.roughness = 0.8; mesh(new T.BoxGeometry(W * 0.26, hh * 0.7, 0.06), X.pal.S, -side * W * 0.36, hh * 0.35, back - 0.04).castShadow = true; }
  if (X.pal) { var dot = mesh(new T.CircleGeometry(W * 0.075, 48), X.pal.A, -side * W * 0.12, hh * 1.02, back - 0.02); dot.material.roughness = 0.8; mesh(new T.BoxGeometry(W * 0.07, hh * 0.42, 0.04), X.pal.S, side * W * 0.44, hh * 0.21, back - 0.03).castShadow = true; if (X.pal.fourth) mesh(new T.CircleGeometry(W * 0.06, 48, 0, Math.PI), X.pal.B, -side * W * 0.45, 0, back - 0.015).material.roughness = 0.8; }
  S.scene.add(G); if (S.mir) S.mir.visible = false;
}
ZT3_B.zgmerch = { name: "Giveaway set", kind: "3D", variants: ["Set"], cam: { az: 0.2, el: 0.25, fit: 0.72 }, hidden: true, exp: 1.04, venue: zg3Set, build: function (X, v, o) { zg3Merch(X, o); } };
ZT3_B.zgevent = { name: "Event piece", kind: "3D", variants: ["Piece"], cam: { az: 0.38, el: 0.13, fit: 0.84 }, hidden: true, exp: 1.05, venue: zg3Venue, build: function (X, v, o) { zg3Event(X, o); } };

/* ----- records ----- */
function zg3Spec(F, look) {
  var base = zsHexOk(F.color) ? F.color : "#0d5fb3";
  return zsNormSpec({ headline: F.headline || F.company || "Your brand", sub: F.tagline || "", palette: [zsMix(base, "#0b1220", 0.75), "#ffffff", base, zsHexOk(F.color2) ? F.color2 : zsRot(base, 32)], layout: look && look.layout || "center", motif: look && look.motif || "waves" }, base, 0);
}
function zg3Rec(F, b, v, o, cw, sc, art) {
  return { id: zt3Rid(), kind: "3d", b: b, v: v, cw: cw, sc: sc, o: Object.assign({ visual: F.visual || "", pal: F.ownColor ? [F.color, F.color2, F.color3, F.color4].filter(zsHexOk) : [] }, o || {}), art: art || "auto", cs: F.ownColor ? "own" : "logo", spec: zg3Spec(F), k: "all" };
}
function zg3AutoSize(F) {
  if (F.size === "custom") return { w: zg3Clamp(F.cw, 2, 12, 3), d: zg3Clamp(F.cd, 1.5, 10, 3) };
  if (F.size && F.size !== "auto") { var a = F.size.split("x"); return { w: +a[0], d: +a[1] }; }
  var n = Object.keys(F.need || {}).filter(function (k) { return F.need[k]; }).length;
  return n >= 4 ? { w: 6, d: 3 } : n >= 3 ? { w: 4, d: 3 } : { w: 3, d: 3 };
}
function zg3Concepts(F, round) {
  var out = [];
  if (F.what === "booth") {
    var sz = zg3AutoSize(F), h = F.height === "auto" ? (sz.w >= 6 ? 3.5 : 3) : +F.height, open = F.open === "auto" ? (sz.w >= 6 ? 2 : 1) : +F.open;
    var cpos = ["left", "right", "center", "right", "left"], spos = ["right", "left", "right", "right", "left"];
    [0, 1, 2, 3, 4].forEach(function (i) {
      var L = ZG3_LAYOUTS[(round * 5 + i) % ZG3_LAYOUTS.length];
      var look = ZG3_LOOKS[F.style] ? F.style : ZG3_ORDER[(i + round) % 5], K = ZG3_LOOKS[look], floor = K.floor, cw = K.cw, sc = K.sc;
      var o = { look: look, venue: F.venue || "hotel", hasHeadline: !!String(F.headline || "").trim(), w: sz.w, d: sz.d, h: h, open: open, layout: L.k, floor: floor, need: Object.assign({}, F.need), counterPos: cpos[(i + round) % 5], screenPos: spos[(i + round) % 5], towerSide: (i + round) % 2 ? "right" : "left", stock: Object.assign({}, F.stock) };
      out.push({ name: L.name + " · " + K.l, why: L.why, recs: [{ label: "Booth", rec: zg3Rec(F, "zgbooth", 0, o, cw, sc) }] });
    });
  } else {
    var list = ZG3_ITEMS[F.what], chosen = list.filter(function (it) { return (F.items[F.what] || {})[it[0]]; });
    if (!chosen.length) chosen = list.slice(0, 4);
    if (F.what === "event") [0, 1, 2, 3, 4].forEach(function (i) {
      var look = ZG3_ORDER[(i + round) % 5], K = ZG3_LOOKS[look];
      out.push({ name: K.l, why: { clean: "White and brand colour, crisp and corporate.", luxe: "Charcoal and warm gold light for gala, launch and VIP evenings.", warm: "Cream and natural tones, friendly and human for patient or community events.", neon: "Deep brand colour with LED outlines for tech-style conferences.", bold: "Big geometric colour blocks that read well on social media." }[look],
        recs: chosen.map(function (it) { return { label: it[1], rec: zg3Rec(F, "zgevent", 0, { kind: it[0], look: look, venue: F.venue || "hotel", hasHeadline: !!String(F.headline || "").trim() }, K.cw, K.sc) }; }) });
    });
    else [0, 1, 2, 3, 4].forEach(function (i) {
      var look = ZG3_LOOKS[F.style] ? F.style : ZG3_ORDER[(i + round) % 5], K = ZG3_LOOKS[look];
      var picks = chosen.map(function (it) { var B = ZT3_B[it[2]]; return [it[2], (it[3] + (i === 4 ? 1 : 0) + round) % B.variants.length, it[1]]; });
      var mk = function (list) { return zg3Rec(F, "zgmerch", 0, { items: list.map(function (p) { return [p[0], p[1]]; }), look: look, turn: i + round, hasHeadline: !!String(F.headline || "").trim() }, K.cw, K.sc, F.visual && i === 3 ? "design" : "auto"); };
      var recs = picks.map(function (p) { return { label: p[2], rec: mk([p]) }; });
      if (picks.length > 1) recs.unshift({ label: "Collection", rec: mk(picks) });
      out.push({ name: K.l, why: { clean: "White studio set with one brand-colour block. Safe, corporate and easy to print.", luxe: "Charcoal set with gold light lines, for VIP and launch gifting.", warm: "Sand and terracotta arches, friendly for patient and community campaigns.", neon: "Deep brand set with light arches, for tech-style conferences.", bold: "Big brand-colour shapes that stand out on social media." }[look], recs: recs });
    });
    if (F.what === "event" && Object.keys(F.stock || {}).some(function (k) { return F.stock[k] > 0; })) out.forEach(function (c, i) {
      var o = { w: 6, d: 4, h: 3, open: 4, layout: "setup", floor: ["light", "wood", "dark", "carpet", "light"][i], need: {}, stock: Object.assign({}, F.stock) };
      c.recs.unshift({ label: "Warehouse setup", rec: zg3Rec(F, "zgbooth", 0, o, ZG3_DIRS[i].cw, ZG3_DIRS[i].sc) });
    });
  }
  return out;
}
async function zg3Thumb(c, logo, w, h) {
  var list = c.recs[0].label === "Collection" ? c.recs.slice(0, 1) : c.recs.slice(0, 4), cv = document.createElement("canvas"); cv.width = w; cv.height = h; var g = cv.getContext("2d");
  var cols = list.length > 1 ? 2 : 1, rows = list.length > 2 ? 2 : 1, cw = Math.round(w / cols), ch = Math.round(h / rows);
  g.fillStyle = "#c9ced8"; g.fillRect(0, 0, w, h);
  for (var i = 0; i < list.length; i++) {
    var u = await zt3Snap(list[i].rec, logo, "", list.length === 3 && i === 2 ? w : cw, ch, "hero", false, 4), im = await zbrImg(u);
    g.drawImage(im, list.length === 3 && i === 2 ? 0 : (i % cols) * cw, ((i / cols) | 0) * ch);
  }
  return cv.toDataURL("image/jpeg", 0.9);
}

/* ----- build sheet and warehouse ----- */
function zg3Parts(rec, stock) {
  var o = rec.o, pl = zg3Plan(o), rows = [], by = {};
  (stock || []).forEach(function (s) { by[s.code] = s; });
  function f(n) { return (Math.round(n * 100) / 100).toString(); }
  function push(item, size, qty, source, code, note) {
    var key = item + "|" + size + "|" + source; if (by[key]) { by[key].qty += qty; return; }
    var st = code && by[code]; if (code && stock && stock.length && !st) { source = "New build"; code = ""; note = "Stock item not found"; }
    if (st) note = (note ? note + " · " : "") + st.name + ": " + st.available + " in warehouse";
    var r = { item: item, size: size, qty: qty, source: source, code: code || "", note: note || "" }; by[key] = r; rows.push(r);
  }
  var SHAPES = { signature: 1, grand: 1, softframe: 1, curve: 1, halo: 1, arch: 1, fins: 1, stations: 1, grid: 1 };
  pl.parts.forEach(function (p) {
    if (p.t === "stock") { var it = ZG3_WHM[p.code]; push(it.l, f(p.w) + " × " + f(p.d) + " × " + f(p.h) + " m", 1, it.brand ? "Re-brand" : "From stock", p.code, it.brand ? "New vinyl" : ""); }
    else if (p.t === "nofit") push(p.name + " (does not fit)", "", 1, "Not placed", "", "No free space in this footprint");
    else if (SHAPES[p.t]) { push(p.name, p.R ? (p.t === "halo" ? "diameter " + f(p.R * 2) + " m" : f(p.w) + " × " + f(p.h) + " m, curved") : f(p.w) + " × " + f(p.h) + " m", 1, "New build", "", "Custom fabrication"); push("Print and logo: " + p.name, "to fit", 1, "New print"); }
    else if (p.t === "bar") { push("High table, glass top", "0.6 m", 1, "New build"); push("Bar stools", "", 2, "From stock", "MZ-WH-0015"); }
    else if (p.t === "screenstand") { push("Screen (up to 55 in)", "", 1, "Rent", "", "Screen itself is not in the warehouse list"); push("Screen stand", "floor stand", 1, "Re-brand", "MZ-WH-0020"); }
    else if (p.t === "floor") {
      var n = Math.ceil(p.w) * Math.ceil(p.d);
      if (p.kind === "light" && n <= 32) push("White floor plates", "1 × 1 m", n, "From stock", "MZ-WH-0008");
      else push(p.kind === "wood" ? "Wood-look platform" : p.kind === "carpet" ? "Carpeted platform" : p.kind === "dark" ? "Dark platform" : "White platform", f(p.w) + " × " + f(p.d) + " m", 1, "New build");
    } else if (p.t === "wall") { push(p.name, f(p.w) + " × " + f(p.h) + " m", 1, "New build"); if (p.art) push("Print: " + p.name, f(p.w - (p.art === "hero" ? 0.16 : 0.2)) + " × " + f(p.art === "hero" ? p.h - 0.16 : p.h * 0.6) + " m", 1, "New print"); }
    else if (p.t === "block" || p.t === "tower" || p.t === "sign" || p.t === "storage") { push(p.name, f(p.w) + " × " + f(p.h) + " × " + f(p.d) + " m", 1, "New build"); if (p.face || p.t === "tower" || p.t === "sign") push("Logo graphic: " + p.name, "to fit face", p.t === "sign" ? 4 : 1, "New print"); }
    else if (p.t === "led") push("LED strip", f(Math.max(p.w, p.h)) + " m", 1, "New build");
    else if (p.t === "spot") push("Spot light", "", 1, "New build");
    else if (p.t === "counter") push("Counter", "1.2 × 0.9 × 0.45 m", 1, "Re-brand", "MZ-WH-0003", "New vinyl face");
    else if (p.t === "screen") { push("Screen (up to 55 in)", "", 1, "Rent", "", "Screen itself is not in the warehouse list"); push("Screen stand", "for wall or floor mounting", 1, "Re-brand", "MZ-WH-0020"); }
    else if (p.t === "shelves") push("Shelf unit, 3 levels", "0.9 × 1.3 × 0.28 m", 1, "New build");
    else if (p.t === "meeting") { push("Round table", "", 1, "From stock", "MZ-WH-0014"); push("Chairs", "", 2, "From stock", "MZ-WH-0016"); }
    else if (p.t === "game") push("Prize wheel", "0.8 m wheel", 1, "New build");
    else if (p.t === "plant") push("Plant pot", "", 1, "From stock", "MZ-WH-0023");
  });
  rows.forEach(function (r) { var st = r.code && by[r.code]; if (st && r.qty > st.available) r.note += " · SHORT by " + (r.qty - st.available); });
  return rows;
}
function zg3Csv(rows) {
  var q = function (s) { s = String(s == null ? "" : s); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  return "\ufeff" + [["Item", "Size", "Qty", "Source", "Warehouse code", "Note"]].concat(rows.map(function (r) { return [r.item, r.size, r.qty, r.source, r.code, r.note]; })).map(function (a) { return a.map(q).join(","); }).join("\r\n");
}

/* ----- files and saved projects ----- */
function zg3ReadImage(file, max, type) {
  return new Promise(function (res, rej) {
    if (!file || !/^image\//.test(file.type)) return rej(new Error("Please choose an image file (PNG, JPG or SVG)."));
    var u = URL.createObjectURL(file), im = new Image();
    im.onload = function () { var w = im.naturalWidth || 800, h = im.naturalHeight || 800, k = Math.min(1, max / Math.max(w, h)), cv = document.createElement("canvas"); cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(h * k));
      var g = cv.getContext("2d"); if (type === "image/jpeg") { g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); } g.drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(u); res(cv.toDataURL(type, 0.9)); };
    im.onerror = function () { URL.revokeObjectURL(u); rej(new Error("That file could not be read. Try a PNG or JPG.")); };
    im.src = u;
  });
}
var ZG3_KEY = "mindz_zg3_projects";
function zg3Load(ws) { try { var a = JSON.parse(localStorage.getItem(ZG3_KEY + ":" + ws) || "[]"); return Array.isArray(a) ? a : []; } catch (_) { return []; } }
function zg3Store(ws, list) { for (var n = Math.min(8, list.length); n >= 0; n--) { try { localStorage.setItem(ZG3_KEY + ":" + ws, JSON.stringify(list.slice(0, n))); return n; } catch (_) { } } return 0; }
function zg3Img(u) { return !u || /^data:image\//.test(u); }
function zg3Valid(p) { return !!p && p.zg3 === 1 && p.form && zg3Img(p.form.logo) && zg3Img(p.form.visual) && p.concept && Array.isArray(p.concept.recs) && p.concept.recs.every(function (r) { return r.rec && ZT3_B[r.rec.b] && r.rec.spec && r.rec.o && zg3Img(r.rec.o.visual); }); }

/* ----- live viewer ----- */
function Zg3Viewer(p) {
  var cvRef = la.useRef(null), wrapRef = la.useRef(null), st = la.useRef(null), s1 = la.useState(true), busy = s1[0], setBusy = s1[1], s2 = la.useState(""), err = s2[0], setErr = s2[1];
  if (!st.current) st.current = { az: null, el: null, zoom: 1, dirty: true, spin: false, S: null, r: null, T: null, gen: 0, size: [800, 560], drag: null, rec: null, logo: "" };
  var K = st.current; K.spin = p.spin; K.rec = p.rec; K.logo = p.logo;
  if (p.poseRef) p.poseRef.current = function () { return { az: K.az == null ? 0.36 : K.az, el: K.el == null ? 0.14 : K.el, zoom: K.zoom }; };
  function build() {
    if (!K.r) return; var gen = ++K.gen; setBusy(true); setErr("");
    zt3Queue(async function () {
      if (gen !== K.gen) return;
      var S = await zt3Make(K.rec, K.logo, "");
      if (gen !== K.gen) { zt3Free(S); return; }
      if (K.S) zt3Free(K.S); K.S = S; if (K.az == null) { K.az = S.def.az; K.el = S.def.el; } K.dirty = true; setBusy(false);
    }).catch(function (e) { if (gen === K.gen) { setErr(zsErr(e)); setBusy(false); } });
  }
  la.useEffect(function () {
    var live = true, raf = 0, ro = null, last = performance.now();
    zt3Lib().then(function (T) {
      if (!live) return; K.T = T; var r = new T.WebGLRenderer({ canvas: cvRef.current, antialias: true, alpha: false }); zt3Setup(T, r); K.r = r;
      function size() { if (!wrapRef.current) return; var w = wrapRef.current.clientWidth || 640, h = Math.round(w * 0.68); K.size = [w, h]; r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); r.setSize(w, h, false); cvRef.current.style.height = h + "px"; K.dirty = true; }
      size(); if (window.ResizeObserver) { ro = new ResizeObserver(size); ro.observe(wrapRef.current); }
      build();
      (function loop(t) {
        if (!live) return; raf = requestAnimationFrame(loop); var dt = Math.min(0.05, ((t || last) - last) / 1000); last = t || last;
        if (K.spin && K.S) { K.az += dt * 0.35; K.dirty = true; }
        if (K.dirty && K.S) { K.dirty = false; var S = K.S, asp = K.size[0] / K.size[1], P = zt3Autofit(S, zt3Pose(S, { az: K.az, el: K.el }, asp), asp, 0.86); P.dist *= K.zoom; S.scene.environment = zt3Env(T, r); r.toneMappingExposure = S.look.exp; zt3Place(S, P, asp); r.render(S.scene, S.cam); }
      })(last);
    }).catch(function (e) { if (live) { setErr(zsErr(e)); setBusy(false); } });
    var cv = cvRef.current, wheel = function (e) { e.preventDefault(); K.zoom = Math.max(0.35, Math.min(2.5, K.zoom * (e.deltaY > 0 ? 1.08 : 0.92))); K.dirty = true; };
    cv.addEventListener("wheel", wheel, { passive: false });
    return function () { live = false; K.gen++; cancelAnimationFrame(raf); cv.removeEventListener("wheel", wheel); if (ro) ro.disconnect(); if (K.S) { zt3Free(K.S); K.S = null; } if (K.r) { try { K.r.dispose(); K.r.forceContextLoss(); } catch (_) { } K.r = null; } };
  }, []);
  la.useEffect(function () { var id = setTimeout(build, 180); return function () { clearTimeout(id); }; }, [JSON.stringify(p.rec && [p.rec.id, p.rec.o && Object.assign({}, p.rec.o, { visual: (p.rec.o.visual || "").length }), p.rec.v, p.rec.cw, p.rec.sc, p.rec.art, p.rec.cs, p.rec.spec]), p.logo]);
  la.useEffect(function () { if (p.view && K.S) { var v = ZT3_VIEWS[p.view.name] || ZT3_VIEWS.hero; K.az = v[0] == null ? K.S.def.az : v[0]; K.el = v[1] == null ? K.S.def.el : v[1]; K.zoom = 1; K.dirty = true; } }, [p.view]);
  return zsH("div", { className: "zg3-view", ref: wrapRef },
    zsH("canvas", { ref: cvRef, "data-testid": "zg3-canvas", "aria-label": "3D preview. Drag to rotate, scroll to zoom.",
      onPointerDown: function (e) { K.drag = [e.clientX, e.clientY]; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) { } },
      onPointerMove: function (e) { if (!K.drag || !K.S) return; K.az -= (e.clientX - K.drag[0]) * 0.008; K.el = Math.max(0.02, Math.min(1.45, K.el + (e.clientY - K.drag[1]) * 0.006)); K.drag = [e.clientX, e.clientY]; K.dirty = true; },
      onPointerUp: function () { K.drag = null; }, onPointerCancel: function () { K.drag = null; } }),
    busy ? zsH("div", { className: "zg3-busy", role: "status" }, "Building…") : null,
    err ? zsH("div", { className: "zg3-busy zg3-err", role: "alert" }, err) : null);
}

/* ----- small form pieces ----- */
function zg3Chips(list, isOn, onPick, testid) {
  return zsH("div", { className: "zg3-chips" }, list.map(function (c) { return zsH("button", { key: c[0], type: "button", className: "zg3-chip" + (isOn(c[0]) ? " on" : ""), "aria-pressed": isOn(c[0]), onClick: function () { onPick(c[0]); }, "data-testid": testid + "-" + c[0] }, c[1]); }));
}
function zg3Field(label, node, hint) { return zsH("div", { className: "zg3-f" }, zsH("b", null, label), node, hint ? zsH("small", null, hint) : null); }
function zg3Upload(label, value, onPick, onClear, testid, hint) {
  return zg3Field(label, zsH("div", { className: "zg3-up" },
    value ? zsH("img", { src: value, alt: label }) : null,
    zsH("label", { className: "btn btn-sm" }, value ? "Change" : "Upload", zsH("input", { type: "file", accept: "image/*", "data-testid": testid, onChange: function (e) { var f = e.target.files && e.target.files[0]; e.target.value = ""; if (f) onPick(f); } })),
    value ? zsH("button", { type: "button", className: "btn btn-sm", onClick: onClear }, "Remove") : null), hint);
}

function zg3Picker(sel, stock, onSet) {
  return zsH("div", { className: "zg3-wh" }, ZG3_WH.map(function (it) {
    var n = +sel[it.code] || 0, max = zg3Max(it.code, stock), size = it.k === "gate" ? "2.4 or 3.6 m wide" : it.w + " × " + it.d + " × " + it.h + " m";
    return zsH("div", { key: it.code, className: "zg3-whi" + (n ? " on" : "") },
      zsH("button", { type: "button", className: "zg3-whn", "aria-pressed": !!n, disabled: !max && !n, onClick: function () { onSet(it.code, n ? 0 : 1); }, "data-testid": "zg3-wh-" + it.code }, zsH("b", null, it.l), zsH("small", null, size + (stock && stock.length ? " · " + max + " in stock" : ""))),
      n ? zsH("span", { className: "zg3-qty" }, zsH("button", { type: "button", "aria-label": "Fewer " + it.l, onClick: function () { onSet(it.code, n - 1); } }, "−"), zsH("b", null, n), zsH("button", { type: "button", "aria-label": "More " + it.l, disabled: n >= max, onClick: function () { onSet(it.code, n + 1); } }, "+")) : null);
  }));
}

/* ----- editor ----- */
function Zg3Editor(p) {
  var c = p.concept, F = p.form, s1 = la.useState(0), tab = s1[0], setTab = s1[1], s2 = la.useState([]), hist = s2[0], setHist = s2[1], s3 = la.useState(null), view = s3[0], setView = s3[1], s4 = la.useState(false), spin = s4[0], setSpin = s4[1], s5 = la.useState(""), busy = s5[0], setBusy = s5[1], s6 = la.useState(false), sheet = s6[0], setSheet = s6[1];
  var sR = la.useState(false), real = sR[0], setReal = sR[1], poseRef = la.useRef(null);
  var cur = c.recs[Math.min(tab, c.recs.length - 1)], rec = cur.rec, o = rec.o, booth = rec.b === "zgbooth", ev = rec.b === "zgevent", merch = rec.b === "zgmerch", logo = rec.spec.logoOff ? "" : F.logo;
  function commit(next) { setHist(hist.concat([c]).slice(-30)); p.onChange(next); }
  function setRec(patch, all) { commit(Object.assign({}, c, { recs: c.recs.map(function (r, i) { return all || i === tab ? { label: r.label, rec: Object.assign({}, r.rec, patch(r.rec)) } : r; }) })); }
  function setO(k, v) { setRec(function (r) { var n = Object.assign({}, r.o); n[k] = v; return { o: n }; }); }
  function setSpec(k, v) { setRec(function (r) { var n = Object.assign({}, r.spec); n[k] = v; return { spec: n }; }, true); }
  function setColor(hex) { setRec(function (r) { var n = Object.assign({}, r.spec), pal = n.palette.slice(); pal[0] = zsMix(hex, "#0b1220", 0.75); pal[2] = hex; pal[3] = zsRot(hex, 32); n.palette = pal; return { spec: n, cs: "own" }; }, true); }
  function undo() { if (!hist.length) return; p.onChange(hist[hist.length - 1]); setHist(hist.slice(0, -1)); }
  async function exportPng(viewName) {
    setBusy("png");
    try { var blob = await zt3Queue(function () { return zt3Snap(rec, logo, "", 2400, 1700, viewName || "hero", true, 24); });
      zsDownload("MINDz-" + (F.company || "design").replace(/[^\w\u0600-\u06ff]+/g, "-") + "-" + cur.label.replace(/\W+/g, "-") + "-" + (viewName || "hero") + ".png", blob);
    } catch (e) { p.toast.push("error", "Could not export: " + zsErr(e)); }
    setBusy("");
  }
  async function exportSheet() {
    setBusy("sheet");
    try {
      var views = [["hero", "Perspective"], ["front", "Front"], ["right", "Side"], [booth ? "plan" : "top", "Top"]], W = 1200, H = 900, cv = document.createElement("canvas"); cv.width = W * 2; cv.height = H * 2 + 170; var g = cv.getContext("2d");
      g.fillStyle = "#0b1220"; g.fillRect(0, 0, cv.width, cv.height);
      for (var i = 0; i < views.length; i++) { var u = await zt3Queue(function () { return zt3Snap(rec, logo, "", W, H, views[i][0], false, 12); }), im = await zbrImg(u);
        g.drawImage(im, (i % 2) * W, 170 + ((i / 2) | 0) * H); g.fillStyle = "rgba(11,18,32,.75)"; g.fillRect((i % 2) * W + 24, 194 + ((i / 2) | 0) * H, 220, 48); g.fillStyle = "#fff"; g.font = "600 26px Segoe UI,Arial"; g.fillText(views[i][1], (i % 2) * W + 44, 227 + ((i / 2) | 0) * H); }
      var pl = booth ? zg3Plan(o) : null;
      g.fillStyle = "#fff"; g.font = "800 56px Segoe UI,Arial"; g.fillText((F.company || "Design") + " · " + c.name + (booth ? "" : " · " + cur.label), 56, 86);
      g.fillStyle = "#9fb0cc"; g.font = "500 30px Segoe UI,Arial"; g.fillText((pl ? "Booth " + pl.w + " m wide × " + pl.d + " m deep × " + pl.h + " m high · " : "") + "MINDz 3D Studio · concept, sizes to be confirmed before production", 58, 138);
      var bl = await new Promise(function (res) { cv.toBlob(res, "image/png"); }); zsDownload("MINDz-" + (F.company || "design").replace(/[^\w\u0600-\u06ff]+/g, "-") + "-sheet.png", bl);
    } catch (e) { p.toast.push("error", "Could not make the sheet: " + zsErr(e)); }
    setBusy("");
  }
  var rows = booth && sheet ? zg3Parts(rec, p.stock) : [];
  var colorNow = rec.cs === "own" ? rec.spec.palette[2] : (p.brand || rec.spec.palette[2]);
  var num = function (label, k, min, max, step) { return zg3Field(label + ": " + (o[k]) + " m", zsH("input", { type: "range", min: min, max: max, step: step, value: o[k], "data-testid": "zg3-ed-" + k, onChange: function (e) { setO(k, +e.target.value); } })); };
  return zsH("div", { className: "zg3-ed", "data-testid": "zg3-editor" },
    zsH("div", { className: "zg3-edbar" },
      zsH("button", { type: "button", className: "btn btn-sm", onClick: p.onBack, "data-testid": "zg3-back" }, "← The 5 designs"),
      zsH("h3", null, c.name),
      zsH("button", { type: "button", className: "btn btn-sm", onClick: undo, disabled: !hist.length, "data-testid": "zg3-undo" }, "Undo"),
      zsH("button", { type: "button", className: "btn btn-sm", onClick: p.onSave, "data-testid": "zg3-save" }, "Save on this device"),
      zsH("button", { type: "button", className: "btn btn-sm btn-primary", disabled: p.sharing, onClick: p.onShare, "data-testid": "zg3-share" }, p.sharing ? "Saving…" : "Save to team library")),
    c.recs.length > 1 ? zg3Chips(c.recs.map(function (r, i) { return [String(i), r.label]; }), function (k) { return +k === tab; }, function (k) { setTab(+k); }, "zg3-tab") : null,
    zsH("div", { className: "zg3-cols" },
      zsH("div", null,
        zsH(Zg3Viewer, { key: tab, rec: rec, logo: logo, spin: spin, view: view, poseRef: poseRef }),
        zsH("div", { className: "zg3-views" },
          [["hero", "Perspective"], ["front", "Front"], ["left", "Left"], ["right", "Right"], [booth ? "plan" : "top", "Top"]].map(function (v) { return zsH("button", { key: v[0], type: "button", className: "btn btn-sm", onClick: function () { setSpin(false); setView({ name: v[0], at: Date.now() }); } }, v[1]); }),
          zsH("button", { type: "button", className: "btn btn-sm" + (spin ? " btn-primary" : ""), "aria-pressed": spin, onClick: function () { setSpin(!spin); } }, "Spin")),
        zsH("div", { className: "zg3-views" },
          zsH("button", { type: "button", className: "btn btn-primary", onClick: function () { setSpin(false); setReal(!real); }, "data-testid": "zg3-real-btn" }, real ? "Close realistic render" : "Realistic render"),
          zsH("button", { type: "button", className: "btn", disabled: !!busy, onClick: function () { exportPng("hero"); }, "data-testid": "zg3-png" }, busy === "png" ? "Rendering…" : "Download HD image"),
          zsH("button", { type: "button", className: "btn", disabled: !!busy, onClick: exportSheet, "data-testid": "zg3-sheet" }, busy === "sheet" ? "Rendering 4 views…" : "Presentation sheet"),
          booth ? zsH("button", { type: "button", className: "btn", onClick: function () { setSheet(!sheet); }, "data-testid": "zg3-parts" }, sheet ? "Hide build list" : "Build list") : null,
          zsH("button", { type: "button", className: "btn", onClick: p.onFile }, "Project file")),
        real ? zsH(Zg3Real, { key: tab, rec: rec, logo: logo, toast: p.toast, pose: function () { return poseRef.current ? poseRef.current() : { az: 0.36, el: 0.14, zoom: 1 }; }, name: (F.company || "design").replace(/[^\w\u0600-\u06ff]+/g, "-") }) : null),
      zsH("aside", { className: "zg3-panel" },
        booth || ev || merch ? zg3Field("Look", zg3Chips(ZG3_ORDER.map(function (k) { return [k, ZG3_LOOKS[k].l]; }), function (k) { return (o.look || "clean") === k; }, function (k) { var K = ZG3_LOOKS[k]; setRec(function (r) { return { o: Object.assign({}, r.o, { look: k }, booth ? { floor: K.floor } : {}), cw: K.cw, sc: K.sc }; }, ev || merch); }, "zg3-look")) : null,
        merch && o.items.length === 1 ? zg3Field("Shape", zsH("select", { value: o.items[0][1], "data-testid": "zg3-variant", onChange: function (e) { setO("items", [[o.items[0][0], +e.target.value]]); } }, ZT3_B[o.items[0][0]].variants.map(function (n, i) { return zsH("option", { key: i, value: i }, n); }))) : null,
        ev ? zg3Field("Venue", zg3Chips(ZG3_VENUES, function (k) { return (o.venue || "hotel") === k; }, function (k) { setRec(function (r) { return { o: Object.assign({}, r.o, { venue: k }) }; }, true); }, "zg3-ev-venue")) : null,
        zg3Field("Brand colour", zsH("input", { type: "color", value: colorNow, "data-testid": "zg3-color", onChange: function (e) { setColor(e.target.value); } })),
        zg3Field("Colour scheme", zg3Chips([["0", "White"], ["1", "Dark"], ["2", "Brand"]], function (k) { return +k === (rec.cw || 0); }, function (k) { setRec(function () { return { cw: +k }; }); }, "zg3-cw")),
        zg3Field("Lighting", zg3Chips([["0", "Light studio"], ["1", "Dark"], ["2", "Brand"]], function (k) { return +k === (rec.sc || 0); }, function (k) { setRec(function () { return { sc: +k }; }, true); }, "zg3-sc")),
        zg3Field("Headline", zsH("input", { type: "text", maxLength: 80, defaultValue: rec.spec.headline, key: "h" + rec.spec.headline, onBlur: function (e) { var v = e.target.value.trim(); if (v !== rec.spec.headline) setSpec("headline", v || F.company); }, "data-testid": "zg3-headline" })),
        zg3Field("Artwork", zg3Chips([["auto", "Auto"], ["logo", "Logo only"], ["design", "With headline"]], function (k) { return k === (rec.art || "auto"); }, function (k) { setRec(function () { return { art: k }; }); }, "zg3-art")),
        booth ? zsH("div", null,
          zg3Field("Venue", zg3Chips(ZG3_VENUES, function (k) { return (o.venue || "hotel") === k; }, function (k) { setO("venue", k); }, "zg3-ed-venue")),
          zg3Field("Layout", zg3Chips(ZG3_LAYOUTS.map(function (L) { return [L.k, L.name]; }), function (k) { return o.layout === k; }, function (k) { setO("layout", k); }, "zg3-lay")),
          num("Width", "w", 2, 12, 0.5), num("Depth", "d", 1.5, 10, 0.5), num("Height", "h", 2.2, 5, 0.1),
          zg3Field("Open sides", zg3Chips([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]], function (k) { return +k === o.open; }, function (k) { setO("open", +k); }, "zg3-open")),
          zg3Field("Floor", zg3Chips([["light", "White"], ["wood", "Wood"], ["carpet", "Carpet"], ["dark", "Dark"]], function (k) { return o.floor === k; }, function (k) { setO("floor", k); }, "zg3-floor")),
          zg3Field("Inside the booth", zg3Chips(ZG3_NEEDS, function (k) { return k === "counter" ? o.need.counter !== false : !!o.need[k]; }, function (k) { var n = Object.assign({}, o.need); n[k] = k === "counter" ? n.counter === false : !n[k]; setO("need", n); }, "zg3-need")),
          zg3Field("Counter position", zg3Chips([["left", "Left"], ["center", "Middle"], ["right", "Right"]], function (k) { return o.counterPos === k; }, function (k) { setO("counterPos", k); }, "zg3-cpos")),
          zg3Field("Warehouse items", zg3Picker(o.stock || {}, p.stock, function (code, n) { var st = Object.assign({}, o.stock); st[code] = n; setO("stock", st); })),
          o.need.screen ? zg3Field("Screen position", zg3Chips([["left", "Left"], ["center", "Middle"], ["right", "Right"]], function (k) { return o.screenPos === k; }, function (k) { setO("screenPos", k); }, "zg3-spos")) : null)
        : ev || merch ? null : zg3Field("Shape", zsH("select", { value: rec.v, "data-testid": "zg3-variant", onChange: function (e) { var v = +e.target.value; setRec(function () { return { v: v }; }); } }, ZT3_B[rec.b].variants.map(function (n, i) { return zsH("option", { key: i, value: i }, n); }))))),
    booth && sheet ? zsH("div", { className: "zg3-parts", "data-testid": "zg3-parts-table" },
      zsH("div", { className: "zg3-edbar" }, zsH("h3", null, "Build list"), p.stockNote ? zsH("small", null, p.stockNote) : null, zsH("button", { type: "button", className: "btn btn-sm", onClick: function () { zsDownload("MINDz-build-list.csv", new Blob([zg3Csv(rows)], { type: "text/csv" })); } }, "Download CSV")),
      zsH("div", { className: "zg3-tablewrap" }, zsH("table", null, zsH("thead", null, zsH("tr", null, ["Item", "Size", "Qty", "Source", "Note"].map(function (h) { return zsH("th", { key: h }, h); }))),
        zsH("tbody", null, rows.map(function (r, i) { return zsH("tr", { key: i }, zsH("td", null, r.item), zsH("td", null, r.size), zsH("td", null, r.qty), zsH("td", null, zsH("span", { className: "zg3-src " + r.source.replace(/\W+/g, "-").toLowerCase() }, r.source)), zsH("td", null, r.note)); })))),
      zsH("p", { className: "hint" }, "Concept quantities. Production must confirm sizes on site; anything overhead or load-bearing needs the fabricator's check.")) : null);
}

/* ----- the generator screen ----- */
var ZG3_DEF = { venue: "hotel", stock: {}, what: "booth", company: "", logo: "", visual: "", color: "#0d5fb3", color2: "", color3: "", color4: "", ownColor: false, size: "auto", cw: "", cd: "", height: "auto", open: "auto", style: "mix", details: "", headline: "", tagline: "",
  need: { counter: true, screen: true, shelves: false, meeting: false, game: false, storage: false, plants: true }, items: { giveaway: { notebook: true, mug: true, tote: true, tshirt: true }, event: { backdrop: true, podium: true, rollup: true, regdesk: true } } };
function zg3Details(F) {
  var t = String(F.details || "").toLowerCase(), n = Object.assign({}, F.need), add = { screen: /screen|tv|شاش/, shelves: /shelf|shelves|product|رف|منتج/, meeting: /meeting|seating|lounge|ميتنج|قعد|اجتماع/, game: /game|wheel|quiz|activation|لعب|عجلة|مسابق/, storage: /storage|store room|مخزن|تخزين/, plants: /plant|زرع/, counter: /counter|reception|كاونتر|استقبال/ };
  Object.keys(add).forEach(function (k) { if (add[k].test(t)) n[k] = true; });
  return Object.assign({}, F, { need: n });
}
/* ----- company brand library ----- */
var ZG3_PACK_V = "64f7029370";
function zg3Bytes(b64) { var t = atob(b64), a = new Uint8Array(t.length), i = 0; for (; i < t.length; i++) a[i] = t.charCodeAt(i); return a; }
/* The starter brands ship encrypted; only workspace members can read the key. */
async function zg3Pack(ws) {
  var k = await ve.from("zs_brand_key").select("k").eq("workspace_id", ws).maybeSingle();
  if (k.error) throw k.error;
  if (!k.data) return [];
  var res = await fetch("brands.dat?v=" + ZG3_PACK_V);
  if (!res.ok) throw new Error("brand file missing");
  var buf = new Uint8Array(await res.arrayBuffer()), key = await crypto.subtle.importKey("raw", zg3Bytes(k.data.k), "AES-GCM", false, ["decrypt"]);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: buf.slice(0, 12) }, key, buf.slice(12))));
}
function zg3Same(a, b) { return String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase(); }
function Zg3Brands(p) {
  var F = p.F, s1 = la.useState(null), brands = s1[0], setBrands = s1[1], s2 = la.useState([]), prods = s2[0], setProds = s2[1], s3 = la.useState(""), pname = s3[0], setPname = s3[1], s4 = la.useState(""), pimg = s4[0], setPimg = s4[1], s5 = la.useState(false), busy = s5[0], setBusy = s5[1], s6 = la.useState(""), note = s6[0], setNote = s6[1];
  async function load() {
    var pack = [], rows = [], problem = "";
    try { pack = await zg3Pack(p.ws); } catch (e) { problem = "Some saved brands could not be loaded. Reload the page to try again."; }
    var r = await ve.from("zs_brands").select("id,name,logo,color,color2,color3,color4,created_by").eq("workspace_id", p.ws).order("name");
    if (r.error) problem = "Some saved brands could not be loaded. Reload the page to try again."; else rows = r.data || [];
    var out = pack.map(function (b) { return rows.filter(function (x) { return zg3Same(x.name, b.name); })[0] || b; });
    rows.forEach(function (x) { if (!out.some(function (b) { return zg3Same(b.name, x.name); })) out.push(x); });
    var q = await ve.from("zs_brand_products").select("id,brand,name,image,created_by").eq("workspace_id", p.ws).order("name");
    setBrands(out); setProds(q.error ? [] : q.data || []); setNote(problem);
  }
  la.useEffect(function () { load(); }, []);
  var cur = (brands || []).filter(function (b) { return zg3Same(b.name, F.company); })[0];
  function canDrop(row) { return !!row.id && (row.created_by === p.uid || !!p.isDirector); }
  function pick(b) {
    p.setF(function (f) { return Object.assign({}, f, { company: b.name, logo: b.logo, color: b.color, color2: b.color2 || "", color3: b.color3 || "", color4: b.color4 || "", ownColor: true, tagline: "", visual: "" }); });
  }
  function addNew() {
    p.setF(function (f) { return Object.assign({}, f, { company: "", logo: "", color: ZG3_DEF.color, color2: "", color3: "", color4: "", ownColor: false, tagline: "", visual: "" }); });
    p.toast.push("info", "Type the company name, upload its logo, check the colour, then press Save company.");
    setTimeout(function () { var el = document.querySelector('[data-testid="zg3-company"]'); if (el) el.focus(); }, 30);
  }
  async function saveBrand() {
    var name = F.company.trim(), color = F.ownColor ? F.color : (p.logoColor || F.color);
    if (!name || !F.logo) { p.toast.push("info", "Add the company name and its logo first."); return; }
    setBusy(true);
    var row = { name: name.slice(0, 60), logo: F.logo, color: color, color2: zsHexOk(F.color2) ? F.color2 : null, color3: zsHexOk(F.color3) ? F.color3 : null, color4: zsHexOk(F.color4) ? F.color4 : null, updated_at: new Date().toISOString() };
    var r = cur && cur.id ? await ve.from("zs_brands").update(row).eq("id", cur.id).select("id") : await ve.from("zs_brands").insert(Object.assign({ workspace_id: p.ws }, row)).select("id");
    if (r.error || !(r.data || []).length) p.toast.push("error", "Could not save the company. Only its creator or a director can change it, and the logo must be under 600 KB.");
    else { p.toast.push("success", row.name + " saved for the team"); await load(); }
    setBusy(false);
  }
  async function dropBrand() {
    if (!window.confirm("Remove the saved version of “" + cur.name + "” for the whole team?")) return;
    var r = await ve.from("zs_brands").delete().eq("id", cur.id).select("id");
    if (r.error || !(r.data || []).length) p.toast.push("error", "Could not remove it."); else load();
  }
  async function addProduct() {
    var name = pname.trim();
    if (!name) { p.toast.push("info", "Type the product name first."); return; }
    setBusy(true);
    var r = await ve.from("zs_brand_products").insert({ workspace_id: p.ws, brand: cur.name, name: name.slice(0, 80), image: pimg || null }).select("id");
    if (r.error) p.toast.push("error", r.error.code === "23505" ? "That product is already saved." : "Could not save the product. Try a smaller photo.");
    else { setPname(""); setPimg(""); await load(); }
    setBusy(false);
  }
  async function dropProduct(x) {
    if (!window.confirm("Remove “" + x.name + "” for the whole team?")) return;
    var r = await ve.from("zs_brand_products").delete().eq("id", x.id).select("id");
    if (r.error || !(r.data || []).length) p.toast.push("error", "Could not remove it."); else load();
  }
  var mine = cur ? prods.filter(function (x) { return zg3Same(x.brand, cur.name); }) : [];
  return zsH("div", { className: "zg3-brands", "data-testid": "zg3-brands" },
    zsH("b", { className: "zg3-bh" }, "Company brand library"),
    brands === null ? zsH("p", { className: "hint" }, "Loading brands…") : zsH("div", { className: "zg3-blist" },
      brands.map(function (b) { return zsH("button", { key: b.name, type: "button", className: "zg3-brand" + (cur === b ? " on" : ""), onClick: function () { pick(b); }, "data-testid": "zg3-brand", "aria-pressed": cur === b }, zsH("img", { src: b.logo, alt: "" }), zsH("span", null, b.name)); }),
      zsH("button", { type: "button", className: "zg3-brand zg3-bnew", onClick: addNew, "data-testid": "zg3-brand-new" }, zsH("b", null, "+"), zsH("span", null, "Add new company"))),
    note ? zsH("p", { className: "hint", role: "alert" }, note) : null,
    F.company.trim() || F.logo ? zsH("div", { className: "zg3-pal", "data-testid": "zg3-pal" }, zsH("b", { className: "zg3-bh" }, "Palette"),
      [["color2", "Second"], ["color3", "Accent"], ["color4", "Accent 2"]].map(function (q) { return zsH("label", { key: q[0] }, zsH("input", { type: "color", value: zsHexOk(F[q[0]]) ? F[q[0]] : "#ffffff", "data-testid": "zg3-" + q[0], onChange: function (e) { var v = e.target.value; p.setF(function (f) { var n = Object.assign({}, f, { ownColor: true, color: f.ownColor ? f.color : (p.logoColor || f.color) }); n[q[0]] = v; return n; }); } }), zsH("small", null, zsHexOk(F[q[0]]) ? q[1] : q[1] + " (auto)")); })) : null,
    F.company.trim() && F.logo && (!cur || !zg3Same(cur.logo, F.logo) || (F.ownColor && !zg3Same(cur.color, F.color)) || ["color2", "color3", "color4"].some(function (k) { return !zg3Same(cur[k], F[k]); }))
      ? zsH("button", { type: "button", className: "btn btn-sm btn-primary", disabled: busy, onClick: saveBrand, "data-testid": "zg3-brand-save" }, cur ? "Update saved company" : "Save company") : null,
    cur && canDrop(cur) ? zsH("button", { type: "button", className: "btn btn-sm", onClick: dropBrand }, "Remove saved version") : null,
    cur ? zsH("div", { className: "zg3-prods" },
      zsH("b", { className: "zg3-bh" }, "Product to feature"),
      mine.length ? zsH("div", { className: "zg3-plist" }, mine.map(function (x) { var on = zg3Same(F.tagline, x.name); return zsH("span", { key: x.id, className: "zg3-prod" + (on ? " on" : "") },
        zsH("button", { type: "button", "data-testid": "zg3-prod", "aria-pressed": on, onClick: function () { p.setF(function (f) { return Object.assign({}, f, { tagline: on ? "" : x.name, visual: on ? "" : x.image || "" }); }); } }, x.image ? zsH("img", { src: x.image, alt: "" }) : null, x.name),
        canDrop(x) ? zsH("button", { type: "button", "aria-label": "Remove " + x.name, onClick: function () { dropProduct(x); } }, "×") : null); })) : zsH("p", { className: "hint" }, "No products saved for " + cur.name + " yet."),
      zsH("div", { className: "zg3-padd" },
        zsH("input", { type: "text", value: pname, maxLength: 80, placeholder: "New product name", "data-testid": "zg3-prod-name", onChange: function (e) { setPname(e.target.value); } }),
        zsH("label", { className: "btn btn-sm" }, pimg ? "Photo added ✓" : "Product photo (optional)", zsH("input", { type: "file", accept: "image/*", hidden: true, onChange: function (e) { var f = e.target.files && e.target.files[0]; e.target.value = ""; if (f) zg3ReadImage(f, 900, "image/jpeg").then(setPimg).catch(function (er) { p.toast.push("error", er.message); }); } })),
        zsH("button", { type: "button", className: "btn btn-sm", disabled: busy, onClick: addProduct, "data-testid": "zg3-prod-add" }, "Add product"))) : null);
}

function Zg3Gen(p) {
  var s1 = la.useState(function () { return JSON.parse(JSON.stringify(ZG3_DEF)); }), F = s1[0], setF = s1[1], s2 = la.useState(null), list = s2[0], setList = s2[1], s3 = la.useState([]), thumbs = s3[0], setThumbs = s3[1], s4 = la.useState(null), sel = s4[0], setSel = s4[1], s5 = la.useState(0), round = s5[0], setRound = s5[1];
  var s6 = la.useState(function () { return zg3Load(p.ws); }), saved = s6[0], setSaved = s6[1], s7 = la.useState([]), stock = s7[0], setStock = s7[1], s8 = la.useState("Reading the warehouse…"), stockNote = s8[0], setStockNote = s8[1], s9 = la.useState(""), brand = s9[0], setBrand = s9[1];
  var job = la.useRef(0), projId = la.useRef(null), teamRef = la.useRef(null), gl = zt3HasGL();
  var ctx = ba(), sT = la.useState(null), team = sT[0], setTeam = sT[1], sN = la.useState({}), names = sN[0], setNames = sN[1], sU = la.useState(""), uid = sU[0], setUid = sU[1], sB = la.useState(false), sharing = sB[0], setSharing = sB[1];
  function loadTeam() {
    ve.from("zs_designs").select("id,created_by,company,design_name,kind,thumb,updated_at").eq("workspace_id", p.ws).order("updated_at", { ascending: false }).limit(40).then(function (r) { setTeam(r.error ? "error" : r.data || []); });
  }
  la.useEffect(function () {
    loadTeam();
    ve.auth.getSession().then(function (r) { var s = r.data && r.data.session; if (s) setUid(s.user.id); });
    ve.from("profiles").select("id,display_name").then(function (r) { var m = {}; (r.data || []).forEach(function (x) { m[x.id] = x.display_name; }); setNames(m); });
  }, []);
  function mine(row) { return row.created_by === uid || !!ctx.isDirector; }
  async function share() {
    if (sharing) return; setSharing(true);
    try {
      var rec = record(), thumb = await zt3Queue(function () { return zt3Snap(sel.recs[0].rec, F.logo, "", 240, 170, "hero", false, 2); });
      var row = { company: String(F.company || "Design").slice(0, 80), design_name: String(sel.name || "").slice(0, 80), kind: F.what, thumb: thumb, data: rec, updated_at: new Date().toISOString() };
      var cur = teamRef.current, r;
      if (cur && mine(cur)) r = await ve.from("zs_designs").update(row).eq("id", cur.id).select("id,created_by");
      if (!r || (!r.error && !(r.data || []).length)) r = await ve.from("zs_designs").insert(Object.assign({ workspace_id: p.ws }, row)).select("id,created_by");
      if (r.error) throw r.error;
      teamRef.current = r.data[0]; p.toast.push("success", "Saved to the team library"); loadTeam();
    } catch (e) { p.toast.push("error", "Could not save to the team library: " + zsErr(e) + ". Use Save on this device or Project file."); }
    setSharing(false);
  }
  async function openTeam(row) {
    var r = await ve.from("zs_designs").select("data").eq("id", row.id).single();
    if (r.error || !r.data || !zg3Valid(r.data.data)) { p.toast.push("error", "That design could not be opened."); return; }
    open(r.data.data); teamRef.current = row;
  }
  async function delTeam(row) {
    if (!window.confirm("Delete “" + row.company + " · " + row.design_name + "” from the team library? Everyone will lose it.")) return;
    var r = await ve.from("zs_designs").delete().eq("id", row.id).select("id");
    if (r.error || !(r.data || []).length) p.toast.push("error", "Could not delete it."); else loadTeam();
  }
  function set(k, v) { setF(function (f) { var n = Object.assign({}, f); n[k] = v; return n; }); }
  la.useEffect(function () {
    var live = true;
    ve.from("wh_stock").select("code,name,available,total_qty,unit,notes").eq("workspace_id", p.ws).eq("archived", false).then(function (r) { if (!live) return; if (r.error || !r.data || !r.data.length) setStockNote("Warehouse list not available to your account, so sources are a guide only."); else { setStock(r.data); setStockNote("Checked against the Z Cloud warehouse. Confirm before booking."); } });
    return function () { live = false; job.current++; };
  }, []);
  la.useEffect(function () { var live = true; if (!F.logo) { setBrand(""); return; } zbrPrep(F.logo).then(function (L) { if (live && L && L.brand) setBrand(L.brand); }).catch(function () { }); return function () { live = false; }; }, [F.logo]);
  function upload(k, max, type) { return function (file) { zg3ReadImage(file, max, type).then(function (u) { set(k, u); }).catch(function (e) { p.toast.push("error", e.message); }); }; }
  function generate(r) {
    if (!F.company.trim() && !F.logo) { p.toast.push("info", "Add the company name or upload its logo first."); return; }
    var G = zg3Details(Object.assign({}, F, { company: F.company.trim() || "Your brand" })), cons = zg3Concepts(G, r), my = ++job.current;
    setF(G); setRound(r); setSel(null); projId.current = null; teamRef.current = null; setList(cons); setThumbs([]);
    var out = [];
    cons.reduce(function (pr, c, i) { return pr.then(function () { if (my !== job.current) return; return zt3Queue(function () { return my === job.current ? zg3Thumb(c, G.logo, 640, 460) : ""; }).then(function (u) { if (my === job.current) { out[i] = u; setThumbs(out.slice()); } }, function (e) { if (my === job.current) { out[i] = "error:" + zsErr(e); setThumbs(out.slice()); } }); }); }, Promise.resolve());
    setTimeout(function () { var el = document.getElementById("zg3-results"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
  }
  function record() { return { zg3: 1, id: projId.current || zt3Rid(), at: Date.now(), company: F.company, form: F, concept: sel, thumb: "" }; }
  function save() {
    var r = record(); projId.current = r.id;
    zt3Queue(function () { return zt3Snap(sel.recs[0].rec, F.logo, "", 240, 170, "hero", false, 2); }).then(function (u) { r.thumb = u; var next = [r].concat(zg3Load(p.ws).filter(function (x) { return x.id !== r.id; })), n = zg3Store(p.ws, next); setSaved(next.slice(0, n)); p.toast.push(n ? "success" : "error", n ? "Saved on this device" : "This device is out of space. Use Project file instead."); });
  }
  function fileOut() { zsDownload("MINDz-3D-" + (F.company || "design").replace(/[^\w\u0600-\u06ff]+/g, "-") + ".json", new Blob([JSON.stringify(record())], { type: "application/json" })); }
  function open(pj) { job.current++; teamRef.current = null; projId.current = pj.id; setF(Object.assign({}, ZG3_DEF, pj.form)); setList(null); setThumbs([]); setSel(pj.concept); window.scrollTo(0, 0); }
  function fileIn(file) { if (!file) return; if (file.size > 12e6) { p.toast.push("error", "That file is too large."); return; }
    file.text().then(function (t) { var pj = JSON.parse(t); if (!zg3Valid(pj)) throw new Error("bad"); open(pj); }).catch(function () { p.toast.push("error", "That is not a MINDz 3D project file."); }); }

  var head = zsH("div", { className: "page-head" }, zsH(Zu, { title: "3D Design Generator", pose: "wave" }), zsH("div", { className: "sop-headbtn" }, zsH("a", { className: "btn btn-sm", href: "#/studio" }, "← MINZy Studio")));
  if (!gl) return zsH("div", { className: "zg3" }, head, zsH("p", { role: "alert" }, "3D is not available in this browser. Turn on hardware acceleration or try Chrome, Safari or Edge."));
  if (sel) return zsH("div", { className: "zg3" }, head, zsH(Zg3Editor, { concept: sel, form: F, brand: brand, stock: stock, stockNote: stockNote, toast: p.toast, onChange: setSel, onBack: function () { if (!list) setList(zg3Concepts(F, round)); if (!thumbs.length) setTimeout(function () { generate(round); }, 0); setSel(null); }, onSave: save, onShare: share, sharing: sharing, onFile: fileOut }));
  var isBooth = F.what === "booth";
  return zsH("div", { className: "zg3", "data-testid": "zg3" }, head,
    zsH("p", { className: "hint" }, "Upload the logo, pick a few options and get 5 designs. Choose one and change anything you like."),
    zsH("section", { className: "zg3-form" },
      zg3Field("1. What are we designing?", zg3Chips([["booth", "Booth"], ["giveaway", "Giveaways"], ["event", "Event branding"]], function (k) { return F.what === k; }, function (k) { job.current++; setList(null); setThumbs([]); set("what", k); }, "zg3-what")),
      zsH(Zg3Brands, { ws: p.ws, toast: p.toast, F: F, setF: setF, uid: uid, isDirector: !!ctx.isDirector, logoColor: brand }),
      zsH("div", { className: "zg3-row" },
        zg3Field("2. Company name", zsH("input", { type: "text", value: F.company, maxLength: 60, placeholder: "e.g. Nile Pharma", "data-testid": "zg3-company", onChange: function (e) { set("company", e.target.value); } })),
        zg3Upload("Logo", F.logo, upload("logo", 900, "image/png"), function () { set("logo", ""); }, "zg3-logo", "The logo is used exactly as uploaded."),
        zg3Upload("Campaign visual (optional)", F.visual, upload("visual", 1600, "image/jpeg"), function () { set("visual", ""); }, "zg3-visual", "Goes on the large panels.")),
      isBooth ? zsH("div", null,
        zg3Field("3. Booth size", zg3Chips(ZG3_SIZES, function (k) { return F.size === k; }, function (k) { set("size", k); }, "zg3-size"), "Leave on Auto and the generator decides."),
        F.size === "custom" ? zsH("div", { className: "zg3-row" }, zg3Field("Width (m)", zsH("input", { type: "number", min: 2, max: 12, step: 0.5, value: F.cw, onChange: function (e) { set("cw", e.target.value); } })), zg3Field("Depth (m)", zsH("input", { type: "number", min: 1.5, max: 10, step: 0.5, value: F.cd, onChange: function (e) { set("cd", e.target.value); } }))) : null,
        zsH("div", { className: "zg3-row" },
          zg3Field("Height", zg3Chips([["auto", "Auto"], ["2.5", "2.5 m"], ["3", "3 m"], ["3.5", "3.5 m"], ["4", "4 m"]], function (k) { return F.height === k; }, function (k) { set("height", k); }, "zg3-height")),
          zg3Field("Open sides", zg3Chips([["auto", "Auto"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]], function (k) { return F.open === k; }, function (k) { set("open", k); }, "zg3-sides"))),
        zg3Field("What should be inside?", zg3Chips(ZG3_NEEDS, function (k) { return !!F.need[k]; }, function (k) { var n = Object.assign({}, F.need); n[k] = !n[k]; set("need", n); }, "zg3-fneed")))
      : zg3Field("3. Pick the items", zg3Chips(ZG3_ITEMS[F.what], function (k) { return !!F.items[F.what][k]; }, function (k) { var all = Object.assign({}, F.items), n = Object.assign({}, all[F.what]); n[k] = !n[k]; all[F.what] = n; set("items", all); }, "zg3-item")),
      F.what !== "giveaway" ? zg3Field("From our warehouse (optional)", zg3Picker(F.stock || {}, stock, function (code, n) { var st = Object.assign({}, F.stock); st[code] = n; set("stock", st); }), "Pick what you want to reuse and it is placed in the design. Leave empty for an all-new build.") : null,
      F.what !== "giveaway" ? zg3Field("Where will it stand?", zg3Chips(ZG3_VENUES, function (k) { return F.venue === k; }, function (k) { set("venue", k); }, "zg3-venue")) : null,
      zg3Field("4. Style", zg3Chips(ZG3_STYLES.map(function (s) { return [s.k, s.l]; }), function (k) { return F.style === k; }, function (k) { set("style", k); }, "zg3-style")),
      zsH("div", { className: "zg3-row" },
        zg3Field("Headline (optional)", zsH("input", { type: "text", maxLength: 80, value: F.headline, placeholder: "Uses the company name if empty", onChange: function (e) { set("headline", e.target.value); } })),
        zg3Field("Brand colour", zsH("div", { className: "zg3-up" }, zsH("input", { type: "color", value: F.ownColor ? F.color : (brand || F.color), "data-testid": "zg3-fcolor", onChange: function (e) { setF(Object.assign({}, F, { color: e.target.value, ownColor: true })); } }), zsH("small", null, F.ownColor ? "Your colour" : brand ? "Taken from the logo" : "Pick, or it comes from the logo"), F.ownColor ? zsH("button", { type: "button", className: "btn btn-sm", onClick: function () { set("ownColor", false); } }, "Use logo colour") : null))),
      zg3Field("Any other details (optional)", zsH("textarea", { rows: 2, maxLength: 600, value: F.details, placeholder: "e.g. we need a screen, a game and a seating area", onChange: function (e) { set("details", e.target.value); } }), "Words like screen, game, meeting or storage are added to the booth. Other notes are kept with the project."),
      zsH("button", { type: "button", className: "btn btn-primary zg3-go", onClick: function () { generate(0); }, "data-testid": "zg3-generate" }, "Generate 5 designs")),
    list ? zsH("section", { id: "zg3-results" },
      zsH("div", { className: "zg3-edbar" }, zsH("h3", null, "Choose a design"), zsH("button", { type: "button", className: "btn btn-sm", onClick: function () { generate(round + 1); }, "data-testid": "zg3-more" }, "Show 5 other options")),
      zsH("div", { className: "zg3-grid" }, list.map(function (c, i) {
        var t = thumbs[i], bad = t && t.slice(0, 6) === "error:";
        return zsH("article", { key: i, className: "zg3-card", "data-testid": "zg3-card" },
          zsH("button", { type: "button", className: "zg3-shot", onClick: function () { setSel(c); window.scrollTo(0, 0); }, "aria-label": "Edit design " + c.name }, t && !bad ? zsH("img", { src: t, alt: c.name }) : zsH("span", null, bad ? t.slice(6) : "Rendering…")),
          zsH("b", null, (i + 1) + ". " + c.name), zsH("p", null, c.why),
          zsH("button", { type: "button", className: "btn btn-sm btn-primary", onClick: function () { setSel(c); window.scrollTo(0, 0); }, "data-testid": "zg3-pick" }, "Choose & edit"));
      }))) : null,
    zsH("section", { className: "zg3-saved", "data-testid": "zg3-team" },
      zsH("div", { className: "zg3-edbar" }, zsH("h3", null, "Team designs"), zsH("button", { type: "button", className: "btn btn-sm", onClick: loadTeam }, "Refresh")),
      team === null ? zsH("p", { className: "hint" }, "Loading…") : team === "error" ? zsH("p", { className: "hint", role: "alert" }, "The team library could not be loaded. Check your connection and press Refresh.") : team.length ? zsH("ul", null, team.map(function (row) {
        return zsH("li", { key: row.id }, row.thumb && zg3Img(row.thumb) ? zsH("img", { src: row.thumb, alt: "" }) : null, zsH("span", null, zsH("b", null, row.company), zsH("small", null, row.design_name + " · " + (names[row.created_by] || "Team member") + " · " + new Date(row.updated_at).toLocaleDateString("en-GB"))),
          zsH("button", { type: "button", className: "btn btn-sm", onClick: function () { openTeam(row); }, "data-testid": "zg3-team-open" }, "Open"),
          mine(row) ? zsH("button", { type: "button", className: "btn btn-sm", "aria-label": "Delete from team library", onClick: function () { delTeam(row); } }, "×") : null); }))
        : zsH("p", { className: "hint" }, "No shared designs yet. Open a design and press “Save to team library”.")),
    zsH("section", { className: "zg3-saved" },
      zsH("div", { className: "zg3-edbar" }, zsH("h3", null, "My saved designs"), zsH("label", { className: "btn btn-sm" }, "Open project file", zsH("input", { type: "file", accept: ".json,application/json", onChange: function (e) { var f = e.target.files && e.target.files[0]; e.target.value = ""; fileIn(f); } }))),
      saved.length ? zsH("ul", null, saved.map(function (pj) { return zsH("li", { key: pj.id }, pj.thumb ? zsH("img", { src: pj.thumb, alt: "" }) : null, zsH("span", null, zsH("b", null, pj.company || "Design"), zsH("small", null, pj.concept.name + " · " + new Date(pj.at).toLocaleDateString("en-GB"))),
        zsH("button", { type: "button", className: "btn btn-sm", onClick: function () { if (zg3Valid(pj)) open(pj); } }, "Open"),
        zsH("button", { type: "button", className: "btn btn-sm", "aria-label": "Delete saved design", onClick: function () { var next = saved.filter(function (x) { return x.id !== pj.id; }); zg3Store(p.ws, next); setSaved(next); } }, "×")); })) : zsH("p", { className: "hint" }, "Nothing saved on this device yet.")));
}

/* ----- ray traced "Realistic render": free, runs on this computer's graphics card (three-gpu-pathtracer, MIT) ----- */
var ZG3_PT = null;
function zg3PtLib() {
  if (window.ZGPT) return Promise.resolve(window.ZGPT);
  if (ZG3_PT) return ZG3_PT;
  ZG3_PT = zsMkBases().reduce(function (pr, base) {
    return pr.catch(function () {
      return fetch(base + "zs-3d/pathtracer.js", { cache: "force-cache" }).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.text(); }).then(function (t) {
        if (t.length < 100000) throw new Error("bad file");
        return new Promise(function (res, rej) { var u = URL.createObjectURL(new Blob([t + "\n;window.ZGPT=ZGPT;"], { type: "text/javascript" })), s = document.createElement("script");
          s.onload = function () { URL.revokeObjectURL(u); window.ZGPT ? res(window.ZGPT) : rej(new Error("renderer missing")); }; s.onerror = function () { URL.revokeObjectURL(u); rej(new Error("renderer blocked")); }; s.src = u; document.head.appendChild(s); });
      });
    });
  }, Promise.reject(new Error("start"))).catch(function () { ZG3_PT = null; throw new Error("Could not load the realistic renderer. Check your connection and try again."); });
  return ZG3_PT;
}
/* turn the preview scene into one a ray tracer understands: no fake reflections or shadow planes, glowing things become real lights */
function zg3PtScene(S, PT) {
  var T = S.T, sc = S.scene, drop = [];
  if (S.mir) sc.remove(S.mir);
  sc.traverse(function (o) {
    if (o.isHemisphereLight || o.isDirectionalLight) { drop.push(o); return; }
    if (o.isPointLight) { o.intensity *= 0.6; return; }
    if (!o.isMesh) return;
    var ms = Array.isArray(o.material) ? o.material : [o.material];
    if (ms.some(function (m) { return m.isShadowMaterial || m.blending === T.AdditiveBlending; }) || (o.geometry.type === "CircleGeometry" && ms[0].isMeshBasicMaterial)) { drop.push(o); return; }
    var next = ms.map(function (m) {
      if (!m.isMeshBasicMaterial) { if (m.emissiveMap && m.emissiveIntensity < 0.5) m.emissiveIntensity = 0.04; else if (m.emissive && m.emissiveIntensity >= 0.19) m.emissiveIntensity = 0.05; return m; }
      var lit = m.map ? (m.toneMapped === false ? 0.78 : 0.55) : 4;
      var n = new T.MeshStandardMaterial({ color: new T.Color(0x000000), emissive: m.map ? new T.Color(0xffffff) : m.color.clone(), emissiveMap: m.map || null, emissiveIntensity: lit, roughness: 0.4, side: m.side, transparent: m.transparent, opacity: m.opacity });
      return n;
    });
    o.material = Array.isArray(o.material) ? next : next[0];
  });
  drop.forEach(function (o) { if (o.parent) o.parent.remove(o); });
  /* one mesh = one material, its own geometry: the library's mesh merging mixes materials up otherwise */
  sc.updateMatrixWorld(true);
  var parts = [], meshes = [];
  sc.traverse(function (o) { if (o.isMesh && o.visible) meshes.push(o); });
  meshes.forEach(function (o) {
    var src = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, pos = src.attributes.position, nor = src.attributes.normal, uv = src.attributes.uv;
    var groups = Array.isArray(o.material) ? src.groups : [{ start: 0, count: pos.count, materialIndex: 0 }];
    groups.forEach(function (gr) {
      var n = Math.min(gr.count, pos.count - gr.start); if (n <= 0) return;
      var g = new T.BufferGeometry(), cut = function (at, size) { var out = new Float32Array(n * size), i, k; if (at) for (i = 0; i < n; i++) for (k = 0; k < size; k++) out[i * size + k] = k === 0 ? at.getX(gr.start + i) : k === 1 ? at.getY(gr.start + i) : at.getZ(gr.start + i); return new T.BufferAttribute(out, size); };
      g.setAttribute("position", cut(pos, 3)); g.setAttribute("normal", cut(nor, 3)); g.setAttribute("uv", cut(uv, 2)); g.applyMatrix4(o.matrixWorld);
      var m = Array.isArray(o.material) ? o.material[gr.materialIndex] : o.material;
      parts.push(new T.Mesh(g, m));
    });
  });
  meshes.forEach(function (o) { if (o.parent) o.parent.remove(o); });
  parts.forEach(function (m) { sc.add(m); });
  sc.background = new T.Color(S.look.bg);
  var env = new PT.GradientEquirectTexture(); env.topColor.set(0xfff4e6); env.bottomColor.set(0x55504c); env.exponent = 1.6; env.update();
  sc.environment = env; sc.environmentIntensity = 0.55; sc.background = env; sc.backgroundIntensity = 0.55; sc.backgroundBlurriness = 0;
  var R = S.R, c = S.ctr;
  function soft(k, col, w, h, x, y, z) { var l = new T.RectAreaLight(col, k, w, h); l.position.set(x, y, z); l.lookAt(c); sc.add(l); }
  soft(2.6, 0xfff2e2, R * 1.2, R * 0.8, c.x + R * 1.3, R * 2.2, c.z + R * 1.8);
  soft(1.4, 0xdfeaff, R, R * 0.7, c.x - R * 1.8, R * 1.6, c.z + R * 1.2);
  soft(1.2, 0xffffff, R * 1.4, R * 0.5, c.x, R * 2.6, c.z - R * 0.2);
  sc.updateMatrixWorld(true);
}
/* render into a canvas, sample by sample; onStep returns false to stop */
async function zg3Realistic(rec, logo, W, H, pose, samples, onStep) {
  var PT = await zg3PtLib(), S = await zt3Make(rec, logo, ""), T = S.T, cv = document.createElement("canvas"), r, ptr;
  /* the library expects two Scene properties that r160 does not have; it also builds a scene of its own */
  if (!T.Scene.prototype.environmentRotation) { T.Scene.prototype.environmentRotation = new T.Euler(); T.Scene.prototype.backgroundRotation = new T.Euler(); }
  try {
    r = new T.WebGLRenderer({ canvas: cv, antialias: false, preserveDrawingBuffer: true });
    if (!r.capabilities.isWebGL2) throw new Error("This device cannot run the realistic renderer. Use a laptop with Chrome or Edge.");
    r.setPixelRatio(1); r.setSize(W, H, false); r.outputColorSpace = T.SRGBColorSpace; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 0.95;
    var cam = S.cam, asp = W / H, P = zt3Autofit(S, zt3Pose(S, { az: pose.az, el: pose.el }, asp), asp, 0.86); P.dist *= pose.zoom || 1; zt3Place(S, P, asp);
    zg3PtScene(S, PT);
    ptr = new PT.WebGLPathTracer(r); ptr.renderDelay = 0; ptr.fadeDuration = 0; ptr.minSamples = 1; ptr.dynamicLowRes = false; ptr.rasterizeScene = false;
    ptr.bounces = 5; ptr.filterGlossyFactor = 0.6; ptr.textureSize.set(1024, 1024); var t = W * H > 900000 ? 3 : 2; ptr.tiles.set(t, t);
    ptr.setScene(S.scene, cam);
    var guard = 0;
    while (ptr.samples < samples && guard < samples * t * t * 4) {
      ptr.renderSample(); guard++;
      await new Promise(function (res) { requestAnimationFrame(res); });
      if (onStep && guard % (t * t) === 0 && onStep(Math.min(samples, Math.floor(ptr.samples)), cv) === false) return null;
    }
    if (ptr.samples < 1) throw new Error("The graphics card did not produce an image. Close other tabs and try again.");
    var out = document.createElement("canvas"); out.width = W; out.height = H; out.getContext("2d").drawImage(cv, 0, 0); return out;
  } finally { try { if (ptr) ptr.dispose(); } catch (_) { } try { if (r) { r.dispose(); r.forceContextLoss(); } } catch (_) { } zt3Free(S); }
}
function Zg3Real(p) {
  var s1 = la.useState(0), done = s1[0], setDone = s1[1], s2 = la.useState(""), img = s2[0], setImg = s2[1], s3 = la.useState(""), err = s3[0], setErr = s3[1], s4 = la.useState(true), busy = s4[0], setBusy = s4[1], s5 = la.useState("good"), q = s5[0], setQ = s5[1];
  var stop = la.useRef(false), job = la.useRef(0), total = q === "max" ? 500 : 180;
  function run(quality) {
    var my = ++job.current, n = quality === "max" ? 500 : 180, W = quality === "max" ? 2400 : 1600, H = Math.round(W * 0.66); stop.current = false; setQ(quality); setBusy(true); setErr(""); setImg(""); setDone(0);
    zt3Queue(function () { if (my !== job.current) return null; return zg3Realistic(p.rec, p.logo, W, H, p.pose(), n, function (k, cv) { if (my !== job.current || stop.current) return false; setDone(k); if (k === 4 || k % 30 === 0) setImg(cv.toDataURL("image/jpeg", 0.85)); return true; }); })
      .then(function (out) { if (my !== job.current) return; if (out) setImg(out.toDataURL("image/jpeg", 0.95)); setBusy(false); })
      .catch(function (e) { console.error("realistic render", e); if (my === job.current) { setErr(zsErr(e)); setBusy(false); } });
  }
  la.useEffect(function () { run("good"); return function () { job.current++; }; }, []);
  function save() { fetch(img).then(function (r) { return r.blob(); }).then(function (b) { zsDownload("MINDz-" + p.name + "-realistic.jpg", b); }).catch(function () { var a = document.createElement("a"); a.href = img; a.download = "MINDz-" + p.name + "-realistic.jpg"; a.click(); }); }
  return zsH("div", { className: "zg3-parts", "data-testid": "zg3-real" },
    zsH("div", { className: "zg3-edbar" }, zsH("h3", null, "Realistic render"),
      zsH("small", { role: "status" }, err ? "" : busy ? "Rendering light and reflections… " + done + " / " + total : "Done")),
    err ? zsH("p", { role: "alert" }, err) : null,
    img ? zsH("img", { className: "zg3-realimg", src: img, alt: "Realistic render" }) : (err ? null : zsH("p", { className: "hint" }, "Preparing… the first picture appears after a few seconds.")),
    zsH("div", { className: "zg3-views" },
      zsH("button", { type: "button", className: "btn btn-primary", disabled: !img, onClick: save, "data-testid": "zg3-real-save" }, "Download image"),
      busy ? zsH("button", { type: "button", className: "btn", onClick: function () { stop.current = true; job.current++; setBusy(false); } }, "Stop") : zsH("button", { type: "button", className: "btn", onClick: function () { run("good"); } }, "Render this view again"),
      busy ? null : zsH("button", { type: "button", className: "btn", onClick: function () { run("max"); } }, "Maximum quality (slower)")),
    zsH("p", { className: "hint" }, "Turn the 3D view to the angle you want first. It uses this computer's graphics card, so keep this tab open; a laptop is much faster than a phone."));
}
