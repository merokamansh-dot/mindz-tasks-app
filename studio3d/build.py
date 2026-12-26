#!/usr/bin/env python3
"""Put studio3d/generator.js and generator.css into main.js / main.css (idempotent)."""
import pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
js_path, css_path = root / "main.js", root / "main.css"
js = js_path.read_text(encoding="utf8")
css = css_path.read_text(encoding="utf8")
gen = (root / "studio3d" / "generator.js").read_text(encoding="utf8")
style = (root / "studio3d" / "generator.css").read_text(encoding="utf8")


def once(text, old, new):
    if new in text:
        return text
    assert text.count(old) == 1, f"expected exactly one: {old[:60]!r} ({text.count(old)})"
    return text.replace(old, new)


block = "/*ZG3_START*/\n" + gen + "/*ZG3_END*/\n"
if "/*ZG3_START*/" in js:
    a, b = js.index("/*ZG3_START*/"), js.index("/*ZG3_END*/\n") + len("/*ZG3_END*/\n")
    js = js[:a] + block + js[b:]
else:
    mark = "/* ---------- MINZy Studio: illustrated concept scenes, part 1"
    assert js.count(mark) == 1
    js = js.replace(mark, block + mark)

# route
js = once(js, "(?:\\/(new|s|manage|insp))?", "(?:\\/(new|s|manage|insp|design))?")
js = once(js, 'else if (route.view === "insp") main =',
          'else if (route.view === "design") main = zsH(Zg3Gen, { ws: ws, toast: toast });\n  else if (route.view === "insp") main =')
# Studio home: the generator is the main button
js = once(js, 'zsH("a", { className: "btn btn-sm", href: "#/studio/insp", "data-testid": "zs-insp-link" }, "Inspiration")',
          'zsH("a", { className: "btn btn-sm btn-primary", href: "#/studio/design", "data-testid": "zg3-link" }, "3D Design Generator"), zsH("a", { className: "btn btn-sm", href: "#/studio/insp", "data-testid": "zs-insp-link" }, "Inspiration")')
js = once(js, 'zsH("section", { className: "zs-hero" },\n      zsH("div", null, zsH("h2", null, "Brainstorm any brief',
          'zsH("a", { className: "zg3-promo", href: "#/studio/design" }, zsH("b", null, "3D Design Generator"), zsH("span", null, "Booths, giveaways and event branding: upload a logo, get 5 designs, edit the one you like."), zsH("em", null, "Start")),\n    zsH("section", { className: "zs-hero" },\n      zsH("div", null, zsH("h2", null, "Brainstorm any brief')
# the old 3D mockups tab now leads to the generator
js = once(js, 'zsH("div", { className: "zt3-topbtn" },\n        zsH("button", { type: "button", className: "btn btn-primary", onClick: function () { setLib(true); }',
          'zsH("div", { className: "zt3-topbtn" },\n        zsH("a", { className: "btn btn-primary", href: "#/studio/design" }, "3D Design Generator"),\n        zsH("button", { type: "button", className: "btn", onClick: function () { setLib(true); }')
# hidden models stay out of the library; an uploaded campaign visual replaces the drawn key visual
js = once(js, "Object.keys(ZT3_B).forEach(function (b) { if (cat !== \"all\"",
          "Object.keys(ZT3_B).forEach(function (b) { if (ZT3_B[b].hidden) return; if (cat !== \"all\"")
js = once(js, ': await zbrArt(X, p);\n      var tx',
          ': X.o && X.o.visual && p.role !== "plate" && !p.decal && !p.kind && !p.glow ? await zg3VisualPanel(X, p) : await zbrArt(X, p);\n      var tx')
# the venue is added around the finished stand, outside the camera's framing box
js = once(js, "S.def = { az: cm.az != null ? cm.az : 0.62, el: cm.el != null ? cm.el : 0.2, fit: cm.fit || 1, ty: cm.ty != null ? cm.ty : 0.5 };\n  return S;",
          "S.def = { az: cm.az != null ? cm.az : 0.62, el: cm.el != null ? cm.el : 0.2, fit: cm.fit || 1, ty: cm.ty != null ? cm.ty : 0.5 };\n  if (B.venue) B.venue(S, X, rec);\n  return S;")
# logos that come on their own colour card keep it: never swap them for a one-colour silhouette
js = once(js, "if (!L) return null; var lb = zsLum(bg);\n", "if (!L) return null; var lb = zsLum(bg);\n  if (L.boxed) return L.cv;\n")
js = once(js, "return { cv: out, w: tw, h: th, ar: tw / th, brand: brand,", "var solid = 0; for (i = 3; i < od.length; i += 4) if (od[i] > 200) solid++;\n    return { boxed: solid > tw * th * 0.9, cv: out, w: tw, h: th, ar: tw / th, brand: brand,")
js = once(js, "pe.decal = decal; pe.bg = o.bg;", "pe.decal = decal; pe.bg = o.bg || (X.perItem ? X.surf : undefined);")
# every giveaway carries the logo: bottles, USB drives, power bank and closed gift box
js = once(js, 'X.art((r * 2.4) / (h * 0.5), { role: "hero", rough: 0.3 })', 'X.art((r * 2.4) / (h * 0.5), { role: "plate", rough: 0.3 })')
js = once(js, 'X.panel(0.02, 0.05, X.art(0.4, { role: "plate" }), i * 0.07, 0.02, 0, 0.2 * i, { d: 0.001 }).rotation.x = -Math.PI / 2; }', 'var un = new X.T.Mesh(new X.T.PlaneGeometry(0.052, 0.021), X.art(2.5, { role: "plate" })); un.rotation.order = "YXZ"; un.rotation.y = Math.PI / 2 + 0.2 * i; un.rotation.x = -Math.PI / 2; un.position.set(i * 0.07, 0.0228, 0); X.g.add(un); }')
js = once(js, 'var tp = new T.Mesh(new T.PlaneGeometry(0.3, 0.2), X.art(1.5, { role: "plate" })); tp.rotation.x = -Math.PI / 2; tp.position.set(0, 0.2205, 0); X.g.add(tp);', 'var tp = new T.Mesh(new T.PlaneGeometry(0.15, 0.1), X.art(1.5, { role: "plate" })); tp.rotation.x = -Math.PI / 2; tp.position.set(-0.097, 0.2205, 0.065); X.g.add(tp); var fp = new T.Mesh(new T.PlaneGeometry(0.15, 0.1), X.art(1.5, { role: "plate" })); fp.position.set(-0.097, 0.078, 0.1312); X.g.add(fp);')
js_path.write_text(js, encoding="utf8")

block = "/*ZG3_CSS_START*/\n" + style + "/*ZG3_CSS_END*/\n"
if "/*ZG3_CSS_START*/" in css:
    a, b = css.index("/*ZG3_CSS_START*/"), css.index("/*ZG3_CSS_END*/\n") + len("/*ZG3_CSS_END*/\n")
    css = css[:a] + block + css[b:]
else:
    css = css.rstrip("\n") + "\n" + block
css_path.write_text(css, encoding="utf8")
print("ok", len(js), len(css))
