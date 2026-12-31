/*
 * Animated ASCII animal background for Homepage.
 * Animation data and movement logic adapted from "ASCII Animals" by Pawan-webdeveloper:
 * https://github.com/Pawan-webdeveloper/Ascii-Animals-extension
 * MIT License, Copyright (c) 2026 Pawan-webdeveloper. See LICENSE in this directory.
 */
(() => {
  "use strict";

  const TAU = Math.PI * 2;
  const sq = (x) => x * x;
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  const ell = (u, v, cu, cv, ru, rv) => sq((u - cu) / ru) + sq((v - cv) / rv);
  const angleDiff = (a, b) => {
    let d = (a - b) % TAU;
    if (d > Math.PI) d -= TAU;
    if (d < -Math.PI) d += TAU;
    return d;
  };

  function hash2(i, j, s) {
    let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 1442695041)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }

  function vnoise(x, y, s) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const sx = xf * xf * (3 - 2 * xf);
    const sy = yf * yf * (3 - 2 * yf);
    const a = hash2(xi, yi, s);
    const b = hash2(xi + 1, yi, s);
    const c = hash2(xi, yi + 1, s);
    const d = hash2(xi + 1, yi + 1, s);
    return lerp(lerp(a, b, sx), lerp(c, d, sx), sy);
  }

  function segDist(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
    return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
  }

  const out = { r: 0, g: 0, b: 0, a: 1, ch: null, shine: 0 };

  function hit(c, a = 1, shine = 0, k = 1) {
    out.r = c[0] * k;
    out.g = c[1] * k;
    out.b = c[2] * k;
    out.a = a;
    out.ch = null;
    out.shine = shine;
    return true;
  }

  function glyph(chars, c, a = 1, k = 1) {
    out.r = c[0] * k;
    out.g = c[1] * k;
    out.b = c[2] * k;
    out.a = a;
    out.ch = chars;
    out.shine = 0;
    return true;
  }

  const mix = (c1, c2, t) => [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)];
  const WHITE = [240, 244, 255];
  const packColor = (r, g, b) =>
    ((clamp(Math.round(r), 0, 255) << 16) | (clamp(Math.round(g), 0, 255) << 8) | clamp(Math.round(b), 0, 255)) >>> 0;
  const colorHex = (color) => `#${color.toString(16).padStart(6, "0")}`;
  const escapeChar = (char) => (char === "&" ? "&amp;" : char === "<" ? "&lt;" : char === ">" ? "&gt;" : char);

  function parseHexColor(value) {
    const match = String(value || "")
      .trim()
      .match(/^#([\da-f]{3}|[\da-f]{6})$/i);
    if (!match) return null;
    let hex = match[1];
    if (hex.length === 3)
      hex = hex
        .split("")
        .map((part) => part + part)
        .join("");
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  }

  function readThemeRGB() {
    let seed = null;
    try {
      seed = parseHexColor(getComputedStyle(document.documentElement).getPropertyValue("--md-seed"));
    } catch {
      seed = null;
    }
    return seed || [100, 116, 139];
  }

  const ANIMALS = [
    {
      id: "butterflies",
      radius: 10,
      count: 14,
      speed: 5.2,
      turn: 3.2,
      phaseRate: 9,
      mode: "flow",
      direction: 30,
      spread: 0.3,
      trail: { chars: ".'`·", life: 1.1, at: [[-4, 0]] },
      variants: [
        { wing: [50, 135, 255], inner: [24, 64, 170], edge: [12, 22, 56] },
        { wing: [92, 176, 255], inner: [38, 92, 200], edge: [16, 30, 70] },
        { wing: [42, 96, 236], inner: [20, 46, 140], edge: [10, 15, 46] },
      ],
      prep(e) {
        const c = 0.5 + 0.5 * Math.cos(e.phase);
        e.f = 0.14 + 0.86 * Math.pow(c, 0.75);
      },
      wobble(e, t) {
        return 0.55 * Math.sin(t * 1.7 + e.seed * 5) + 0.25 * Math.sin(t * 3.3 + e.seed);
      },
      sample(u, v, e) {
        const av = Math.abs(v);
        const P = e.pal;
        if (ell(u, v, 5.0, 0, 1.15, 1.0) < 1) return hit([30, 40, 72]);
        if (av < 0.7 && u > -5.2 && u < 4.4) return hit([38, 50, 88]);
        if (u > 5.8 && u < 9.3) {
          const cv = 0.45 + (u - 5.8) * 0.5;
          if (Math.abs(av - cv) < 0.5) return glyph(u > 8.4 ? "o" : ".", [150, 180, 240], 0.9);
        }
        if (av < 0.6) return false;
        const w = (av - 0.6) / e.f;
        const d1 = sq((u - 0.8 - 0.42 * w) / 3.7) + sq((w - 4.4) / 4.7);
        const d2 = sq((u + 3.1 + 0.15 * w) / 3.1) + sq((w - 3.3) / 3.7);
        const d = Math.min(d1, d2);
        if (d >= 1) return false;
        const shade = 0.58 + 0.42 * e.f;
        if (d > 0.7) {
          if (vnoise(u * 1.1 + 3, w * 1.1, e.seed) > 0.7) return hit(WHITE, 1, 0, shade);
          return hit(P.edge, 1, 0, shade);
        }
        const c = w < 1.3 ? P.inner : mix(P.inner, P.wing, clamp((w - 1.3) / 2.4, 0, 1));
        return hit(c, 1, 0.35, shade);
      },
    },
    {
      id: "koi",
      scale: 1.2,
      radius: 13,
      count: 12,
      speed: 4.4,
      turn: 0.55,
      phaseRate: 5,
      mode: "wander",
      retarget: [2.5, 6],
      direction: 0,
      spread: 0.55,
      trail: { chars: "~-~=", life: 1.8, at: [[-10, 0]] },
      variants: [
        { base: [236, 232, 226], patch: [214, 48, 36], thr: 0.5 },
        { base: [236, 232, 226], patch: [205, 45, 35], thr: 0.55, dark: [30, 30, 34] },
        { base: [244, 196, 44], patch: [250, 150, 30], thr: 0.72 },
        { base: [240, 118, 38], patch: [255, 172, 72], thr: 0.68 },
        { base: [214, 220, 228], patch: [176, 186, 202], thr: 0.6 },
      ],
      prep(e, sway) {
        e.amp = 1.3 * (0.35 + sway);
      },
      sample(u, v, e) {
        if (u < -12.6 || u > 8.4) return false;
        const P = e.pal;
        const tw = clamp((8 - u) / 20, 0, 1);
        const vv = v - e.amp * Math.sin(e.phase - u * 0.34) * tw * tw * 1.6;
        const av = Math.abs(vv);
        let hw = 0;
        if (u > 3.6) hw = 3.0 * Math.sqrt(Math.max(0, 1 - sq((u - 3.6) / 4.7)));
        else if (u > -8) hw = 0.75 + 2.25 * Math.pow((u + 8) / 11.6, 1.25);
        if (av < hw) {
          if (u > 5.5 && u < 6.9 && av > hw - 1.15 && av < hw - 0.2) return hit([22, 22, 26]);
          const n = vnoise(u * 0.3 + e.seed * 7, vv * 0.42, e.seed);
          let c = n > P.thr ? P.patch : P.base;
          if (P.dark && vnoise(u * 0.45, vv * 0.5 + 9, e.seed + 3) > 0.68) c = P.dark;
          const k = hw - av < 0.65 ? 0.78 : av < 0.5 ? 1.05 : 1;
          return hit(c, 1, 0.2, k);
        }
        const fin = mix(P.base, WHITE, 0.25);
        if (u > 0.2 && u < 3.4 && ell(u + (av - hw) * 0.45, av, 1.6, hw + 1.1, 1.3, 1.3) < 1) return hit(fin, 0.55);
        if (u <= -7.4) {
          const t = -7.4 - u;
          const fw = 0.55 + t * 0.72;
          if (av < fw && !(t > 3.7 && av < (t - 3.7) * 1.1)) return hit(fin, 0.62);
        }
        return false;
      },
    },
    {
      id: "jellyfish",
      scale: 1.35,
      radius: 17,
      count: 9,
      speed: 3.2,
      turn: 0.6,
      phaseRate: 2.6,
      mode: "flow",
      direction: 0,
      spread: 0.12,
      trail: {
        chars: "°.o",
        life: 1.4,
        at: [
          [-15, -2],
          [-15, 2],
        ],
      },
      variants: [
        { bell: [232, 56, 182], core: [255, 172, 230], arm: [240, 112, 202] },
        { bell: [168, 78, 240], core: [226, 182, 255], arm: [190, 122, 250] },
        { bell: [255, 96, 142], core: [255, 192, 208], arm: [255, 132, 172] },
      ],
      prep(e) {
        const c = Math.pow(Math.max(0, Math.sin(e.phase)), 2);
        e.c = c;
        e.Rw = 5.4 * (1 - 0.2 * c);
        e.H = 4.6 * (1 + 0.18 * c);
        e.speedMod = 0.35 + 1.4 * c;
      },
      wobble(e, t) {
        return 0.18 * Math.sin(t * 0.4 + e.seed * 3);
      },
      sample(u, v, e) {
        const av = Math.abs(v);
        const P = e.pal;
        if (u >= -0.5) {
          const d = sq(Math.max(u, 0) / e.H) + sq(v / e.Rw);
          if (d < 1) {
            if (u < 0 && (Math.floor((v + 40) * 0.8) & 1) === 1) return false;
            const glow = 1 + 0.35 * e.c;
            if (d < 0.32) return hit(P.core, 0.95, 0.2, glow);
            if (d > 0.78) return hit(P.bell, 0.95, 0, 0.72 * glow);
            return hit(P.bell, 0.95, 0.15, glow);
          }
          return false;
        }
        const depth = -u;
        if (depth > 16) return false;
        const armW = 1.5 + 0.5 * Math.sin(e.phase * 0.8 + depth * 0.6);
        if (depth < 8.5 && av < armW * (1 - depth / 12)) return glyph("$§%&", P.arm, 0.95 - depth * 0.05);
        const pull = 1 - 0.12 * e.c;
        for (let k = -4.3; k <= 4.4; k += 2.15) {
          if (Math.abs(k) < 1) continue;
          const cx = k * pull + 0.9 * Math.sin(e.phase * 0.7 + depth * 0.42 + k) * (depth / 12);
          if (Math.abs(v - cx) < 0.6) return glyph("()|:", P.arm, 0.85 * (1 - depth / 16), 0.8);
        }
        return false;
      },
    },
    {
      id: "dragonflies",
      radius: 13,
      count: 11,
      speed: 8,
      turn: 2.4,
      phaseRate: 38,
      mode: "wander",
      retarget: [0.8, 2.6],
      direction: 60,
      spread: 0.55,
      trail: { chars: ".·", life: 0.9, at: [[-12, 0]] },
      variants: [
        { body: [50, 220, 120], band: [24, 118, 90], eye: [30, 150, 110] },
        { body: [56, 200, 150], band: [20, 96, 80], eye: [24, 130, 100] },
        { body: [62, 170, 255], band: [24, 70, 150], eye: [40, 110, 200] },
      ],
      prep(e, sway, t) {
        e.beat = 0.8 + 0.2 * Math.cos(e.phase);
        const dart = 0.5 + 0.5 * Math.sin(t * 1.3 + e.seed * 9);
        e.speedMod = 0.12 + 1.7 * dart * dart;
      },
      sample(u, v, e) {
        const av = Math.abs(v);
        const P = e.pal;
        if (ell(u, v, 2.6, 0, 1.0, 1.5) < 1) return av > 0.5 ? hit(P.eye) : hit(P.body, 1, 0, 0.8);
        if (ell(u, v, 0.4, 0, 1.9, 1.15) < 1) return hit(P.body, 1, 0.2, 0.9);
        if (u < -1 && u > -12.5 && av < (u > -3 ? 0.62 : 0.5)) {
          return hit(((-u * 0.75) | 0) & 1 ? P.band : P.body, 1, 0.15);
        }
        if (av > 0.6) {
          const w = (av - 0.6) / e.beat;
          for (let k = 0; k < 2; k++) {
            const base = k ? -0.3 : 1.1;
            const tilt = k ? -0.12 : 0.22;
            const len = k ? 5.8 : 6.4;
            const perp = u - base - tilt * w;
            const d = sq((w - len * 0.5 - 0.2) / (len * 0.55)) + sq(perp / 1.15);
            if (d < 1) {
              if (w > len * 0.86 && Math.abs(perp) < 0.6) return hit([70, 84, 98], 0.9);
              return hit([196, 232, 255], d > 0.6 ? 0.55 : 0.38);
            }
          }
        }
        return false;
      },
    },
    {
      id: "frogs",
      radius: 11,
      count: 10,
      speed: 3.4,
      turn: 1.2,
      phaseRate: 3.2,
      mode: "wander",
      retarget: [2, 5],
      direction: 0,
      spread: 1,
      trail: { chars: "o°.", life: 1.5, at: [[-6, 0]] },
      variants: [
        { skin: [104, 184, 76], spot: [52, 110, 40], eye: [196, 224, 112] },
        { skin: [150, 170, 70], spot: [82, 96, 36], eye: [214, 214, 120] },
        { skin: [72, 170, 130], spot: [30, 100, 80], eye: [170, 226, 160] },
      ],
      prep(e) {
        const s = Math.max(0, Math.sin(e.phase));
        e.ext = 0.5 + 0.5 * Math.sin(e.phase - 0.5);
        e.speedMod = 0.08 + 2.6 * s * s * s;
      },
      sample(u, v, e) {
        const av = Math.abs(v);
        const P = e.pal;
        if (ell(u, av, 3.1, 1.85, 1.0, 1.0) < 1) {
          if (ell(u, av, 3.25, 2.0, 0.48, 0.48) < 1) return hit([16, 22, 16]);
          return hit(P.eye);
        }
        const rv = 3.0 * (1 - 0.28 * Math.max(0, (u - 0.4) / 4.6));
        if (ell(u, v, 0.4, 0, 4.6, rv) < 1) {
          if (vnoise(u * 0.55 + 4, v * 0.55, e.seed) > 0.68) return hit(P.spot);
          return hit(P.skin, 1, 0.15, av < 0.6 ? 1.08 : 1);
        }
        const x = e.ext;
        const kx = lerp(-1.2, -5.2, x);
        const ky = lerp(4.8, 3.4, x);
        const fx = lerp(-4.4, -9.8, x);
        const fy = lerp(4.6, 2.9, x);
        if (segDist(u, av, -2.6, 2.0, kx, ky) < 0.95 || segDist(u, av, kx, ky, fx, fy) < 0.7)
          return hit(P.skin, 1, 0, 0.84);
        if (ell(u, av, fx - 0.6, fy, 1.3, 1.1) < 1) return hit(P.skin, 0.9, 0, 0.72);
        const hx = lerp(3.8, 3.2, x);
        const hy = lerp(4.2, 4.4, x);
        if (segDist(u, av, 2.0, 2.3, hx, hy) < 0.55) return hit(P.skin, 1, 0, 0.84);
        return false;
      },
    },
    {
      id: "cranes",
      scale: 1.15,
      radius: 15,
      count: 8,
      speed: 5.5,
      turn: 0.5,
      phaseRate: 3.4,
      mode: "flow",
      direction: 315,
      spread: 0.12,
      trail: { chars: "'`.", life: 1.0, at: [[-9, 0]] },
      variants: [
        { white: [226, 230, 240], black: [44, 46, 54], feather: [78, 82, 96], crown: [222, 42, 42] },
        { white: [214, 220, 238], black: [50, 54, 62], feather: [88, 92, 106], crown: [210, 52, 52] },
        { white: [172, 180, 196], black: [64, 68, 78], feather: [98, 104, 120], crown: [200, 56, 56] },
      ],
      prep(e) {
        e.f = 0.55 + 0.45 * Math.cos(e.phase);
        e.span = 3.5 + 9.5 * e.f;
      },
      wobble(e, t) {
        return 0.08 * Math.sin(t * 0.5 + e.seed * 2);
      },
      sample(u, v, e) {
        const av = Math.abs(v);
        const P = e.pal;
        if (u > 9.0 && u < 10.8 && av < 0.34) return hit([196, 186, 136]);
        if (ell(u, v, 8.3, 0, 0.95, 0.78) < 1) return u > 8.3 && av < 0.42 ? hit(P.crown) : hit(P.black);
        if (u > 2.3 && u <= 8.3 && av < 0.5) return hit(u > 4.6 ? P.black : P.white);
        if (ell(u, v, -1, 0, 3.8, 1.45) < 1) return hit(P.white, 1, 0.1);
        if (u < -4.4 && u > -6.0 && av < 0.9) return hit(P.black);
        if (u <= -5.6 && u > -10.5 && Math.abs(av - 0.45) < 0.32) return glyph(":|", [130, 130, 136], 0.8);
        if (av >= 1.1 && av < 1.1 + e.span) {
          const w = av - 1.1;
          const s = w / e.span;
          const uf = 1.5 - 1.7 * s - (s > 0.82 ? sq((s - 0.82) * 9) * 0.5 : 0);
          const ub = -2.5 - 1.0 * s + (s > 0.74 ? sq((s - 0.74) * 6.5) : 0);
          if (u < uf && u > ub) {
            if (u - ub < 0.55 && ((w * 1.4) | 0) & 1) return false;
            const shade = 0.72 + 0.28 * e.f;
            if (s > 0.84 || (s < 0.74 && u - ub < (uf - ub) * 0.4)) return hit(P.feather, 1, 0, shade);
            return hit(P.white, 1, 0.1, shade);
          }
        }
        return false;
      },
    },
    {
      id: "crabs",
      scale: 1.2,
      radius: 11,
      count: 10,
      speed: 2.8,
      turn: 1.1,
      phaseRate: 14,
      mode: "wander",
      retarget: [2, 6],
      direction: 90,
      spread: 1,
      facing: Math.PI / 2,
      trail: {
        chars: ":.;",
        life: 1.6,
        at: [
          [0, -5],
          [0, 5],
        ],
      },
      variants: [
        { shell: [204, 82, 52], dark: [120, 40, 26], claw: [226, 110, 70] },
        { shell: [226, 124, 48], dark: [140, 64, 26], claw: [240, 150, 80] },
        { shell: [170, 56, 50], dark: [96, 28, 26], claw: [200, 84, 70] },
      ],
      prep(e, sway, t) {
        const walk = 0.5 + 0.5 * Math.sin(t * 0.7 + e.seed * 11);
        e.walk = e.scared > 0 ? 1 : walk > 0.3 ? walk : 0;
        e.speedMod = 1.3 * e.walk;
        e.phaseMod = e.walk;
        e.open = 0.5 + 0.5 * Math.sin(t * 1.7 + e.seed * 4);
      },
      sample(u, v, e) {
        const av = Math.abs(v);
        const P = e.pal;
        const d = ell(u, v, 0, 0, 3.0, 5.0);
        if (d < 1 && u < 3.0) {
          if (vnoise(u * 0.7, v * 0.7 + 5, e.seed) > 0.72) return hit(P.dark);
          if (d > 0.75) return hit(mix(P.shell, P.dark, 0.45));
          return hit(P.shell, 1, 0.15, u > 1 && av < 2 ? 1.15 : 1);
        }
        if (u >= 3.0 && u < 4.4 && Math.abs(av - 1.3) < 0.4) return u > 3.8 ? hit([20, 20, 20]) : hit(P.dark);
        if (segDist(u, av, 2.2, 3.0, 4.2, 4.0) < 0.7) return hit(P.claw, 1, 0, 0.9);
        if (ell(u, av, 5.6, 4.1, 1.9, 1.5) < 1) {
          if (u > 5.9 && Math.abs(av - 4.1) < 0.5 * e.open) return false;
          return hit(P.claw, 1, 0.2);
        }
        const side = v > 0 ? 0 : Math.PI;
        for (let i = 0; i < 4; i++) {
          const ub = 1.0 - i * 1.2;
          const ab = 4.5 - Math.abs(i - 1.5) * 0.2;
          const jig = 0.6 * Math.sin(e.phase + i * 1.9 + side);
          const ku = ub * 1.3 + 0.3 + jig * 0.5;
          const ut = ub * 1.85 - 0.6 + jig;
          if (segDist(u, av, ub, ab, ku, 7.3) < 0.5) return hit(P.shell, 1, 0, 0.85);
          if (segDist(u, av, ku, 7.3, ut, 9.8) < 0.45) return hit(P.dark, 1, 0, 1.15);
        }
        return false;
      },
    },
  ];

  const ANIMAL_BY_ID = new Map(ANIMALS.map((animal) => [animal.id, animal]));
  const DEFAULT_ANIMALS = ANIMALS.map((animal) => animal.id);
  const THEME_ANIMALS = {
    slate: "koi",
    red: "crabs",
    amber: "butterflies",
    green: "frogs",
    teal: "cranes",
    blue: "jellyfish",
    violet: "dragonflies",
    pink: "butterflies",
  };
  const DEFAULTS = {
    enabled: true,
    animals: DEFAULT_ANIMALS,
    opacity: 0.22,
    speed: 1,
    cell: 12,
    fps: 9,
    density: 0.45,
    maxPerAnimal: 6,
    animal: "theme",
    trails: false,
    color: "",
    className: "ascii-background",
  };

  const RAMP = " .:-=+*#%@";
  const SCENE_KEY = "homepageAsciiAnimal";
  const THEME_KEY = "theme-color";
  let instance = null;

  function resolveAnimals(value) {
    let list = value;
    if (list === "all") list = ANIMALS.map((animal) => animal.id);
    else if (typeof list === "string") list = list.split(",");
    else if (!Array.isArray(list)) list = DEFAULT_ANIMALS;

    return [...new Set(list.map((id) => String(id).trim()).filter((id) => ANIMAL_BY_ID.has(id)))];
  }

  function currentTheme() {
    const match = String(document.documentElement.className).match(/(?:^|\s)theme-([a-z]+)(?=\s|$)/);
    if (match && THEME_ANIMALS[match[1]]) return match[1];
    let stored = "";
    try {
      stored = window.localStorage.getItem(THEME_KEY) || "";
    } catch {
      stored = "";
    }
    return THEME_ANIMALS[stored] ? stored : "slate";
  }

  function themeScene(pool) {
    const mapped = THEME_ANIMALS[currentTheme()] || "koi";
    if (pool.includes(mapped)) return mapped;
    return pool[0] || DEFAULT_ANIMALS[0];
  }

  function chooseScene(pool, requested) {
    if (requested && requested !== "random" && requested !== "theme" && ANIMAL_BY_ID.has(requested)) {
      return requested;
    }
    if (!pool.length) pool = DEFAULT_ANIMALS;
    if (requested !== "random") return themeScene(pool);

    let last = "";
    try {
      last = window.localStorage.getItem(SCENE_KEY) || "";
    } catch {
      last = "";
    }

    const choices = pool.length > 1 ? pool.filter((id) => id !== last) : pool;
    const scene = choices[(Math.random() * choices.length) | 0] || pool[0];
    try {
      window.localStorage.setItem(SCENE_KEY, scene);
    } catch {
      // Storage can be unavailable in private or hardened contexts.
    }
    return scene;
  }

  function makeEntity(animal) {
    const direction = (((animal.direction || 0) - 90) * Math.PI) / 180;
    const spread = animal.spread ?? 0.4;
    const baseOff = rand(-1, 1);
    const heading =
      direction + (animal.mode === "flow" ? baseOff * Math.PI * spread * 0.35 : rand(-1, 1) * Math.PI * spread);

    return {
      animal,
      x: rand(0, window.innerWidth || 1),
      y: rand(0, window.innerHeight || 1),
      z: Math.pow(Math.random(), 0.85),
      scale: rand(0.8, 1.18),
      pal: pick(animal.variants),
      phase: rand(0, TAU),
      rateMul: rand(0.85, 1.15),
      speedMul: rand(0.75, 1.25),
      baseOff,
      heading,
      target: heading,
      retargetAt: rand(0, 4),
      seed: (Math.random() * 4294967296) | 0,
      speedMod: 1,
      phaseMod: 1,
      scared: 0,
      walk: 0,
      open: 0,
      lastTrail: -1,
      trailFlip: 0,
    };
  }

  function initAsciiBackground(options = {}) {
    if (instance) return instance;
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", () => initAsciiBackground(options), { once: true });
      return null;
    }

    const config = { ...DEFAULTS, ...options };
    if (!config.enabled) return null;

    const baseCell = clamp(Number(config.cell) || DEFAULTS.cell, 8, 28);
    const fps = clamp(Number(config.fps) || DEFAULTS.fps, 4, 24);
    const root = options.container || document.body;
    const pre = document.createElement("pre");
    pre.className = config.className;
    pre.setAttribute("aria-hidden", "true");
    pre.setAttribute("role", "presentation");
    pre.style.setProperty("--ascii-bg-opacity", String(clamp(Number(config.opacity) || 0, 0, 1)));
    pre.style.setProperty("--ascii-bg-cell", `${baseCell}px`);
    if (config.color) pre.style.color = config.color;
    root.prepend(pre);

    const measureCanvas = document.createElement("canvas");
    const measureCtx = measureCanvas.getContext("2d");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let cell = baseCell;
    let charWidth = cell * 0.6;
    let cols = 1;
    let rows = 1;
    let grid = [];
    let cellColors = new Uint32Array(0);
    let trailLife = new Float32Array(0);
    let trailChars = new Uint16Array(0);
    let entities = [];
    let simTime = 0;
    let timer = 0;
    let lastNow = 0;
    let resizeFrame = 0;
    let themeRGB = readThemeRGB();

    const pool = resolveAnimals(config.animals);
    let scene = chooseScene(pool, config.animal);
    pre.dataset.animal = scene;

    function layout() {
      const nextWidth = Math.max(1, window.innerWidth);
      const nextHeight = Math.max(1, window.innerHeight);
      const oldWidth = width || nextWidth;
      const oldHeight = height || nextHeight;

      width = nextWidth;
      height = nextHeight;
      const areaScale = Math.sqrt((width * height) / (1920 * 1080));
      cell = Math.min(32, Math.max(baseCell, Math.round(baseCell * areaScale)));
      pre.style.fontSize = `${cell}px`;
      pre.style.lineHeight = `${cell}px`;
      pre.style.setProperty("--ascii-bg-cell", `${cell}px`);

      const style = window.getComputedStyle(pre);
      measureCtx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const measured = measureCtx.measureText("MMMMMMMMMM").width / 10;
      charWidth = measured > 0.1 ? measured : cell * 0.6;

      cols = Math.max(1, Math.floor(width / charWidth));
      rows = Math.max(1, Math.floor(height / cell));
      pre.style.width = `${Math.floor(cols * charWidth)}px`;
      pre.style.height = `${Math.floor(rows * cell)}px`;
      grid = new Array(cols * rows).fill(" ");
      cellColors = new Uint32Array(cols * rows);
      trailLife = new Float32Array(cols * rows);
      trailChars = new Uint16Array(cols * rows);

      if (entities.length) {
        const scaleX = width / oldWidth;
        const scaleY = height / oldHeight;
        for (const entity of entities) {
          entity.x *= scaleX;
          entity.y *= scaleY;
        }
      }
      lastNow = 0;
    }

    function spawn() {
      entities = [];
      const animal = ANIMAL_BY_ID.get(scene);
      if (!animal) return;
      const wanted = Math.max(1, Math.round((animal.count || 4) * config.density));
      const count = Math.min(Math.max(1, Number(config.maxPerAnimal) || 6), wanted);
      for (let i = 0; i < count; i++) entities.push(makeEntity(animal));
      separateEntities();
    }

    function separateEntities() {
      for (let a = 0; a < entities.length; a++) {
        for (let b = a + 1; b < entities.length; b++) {
          const first = entities[a];
          const second = entities[b];
          const firstRadius = first.animal.radius * (first.animal.scale || 1) * first.scale;
          const secondRadius = second.animal.radius * (second.animal.scale || 1) * second.scale;
          const minimum = (firstRadius + secondRadius) * cell * 0.55;
          let dx = first.x - second.x;
          let dy = first.y - second.y;
          let distance = Math.hypot(dx, dy);
          if (distance >= minimum) continue;
          if (distance < 0.001) {
            const angle = rand(0, TAU);
            dx = Math.cos(angle);
            dy = Math.sin(angle);
            distance = 1;
          }
          const push = (minimum - distance) * 0.5;
          const nx = dx / distance;
          const ny = dy / distance;
          first.x += nx * push;
          first.y += ny * push;
          second.x -= nx * push;
          second.y -= ny * push;
        }
      }
    }

    function setScene(next) {
      themeRGB = readThemeRGB();
      if (!next || next === scene || !ANIMAL_BY_ID.has(next)) return;
      scene = next;
      pre.dataset.animal = scene;
      if (instance) instance.animal = scene;
      spawn();
      lastNow = 0;
      render(0);
      start();
    }

    function syncSceneToTheme() {
      themeRGB = readThemeRGB();
      const next = themeScene(pool);
      if (next !== scene) setScene(next);
      else render(0);
    }

    function step(dt) {
      const motion = clamp(Number(config.speed) || 0, 0, 4);
      if (!motion || !entities.length) return;
      simTime += dt * motion;

      for (const entity of entities) {
        const animal = entity.animal;
        const direction = (((animal.direction || 0) - 90) * Math.PI) / 180;
        const spread = animal.spread ?? 0.4;

        entity.speedMod = 1;
        entity.phaseMod = 1;
        if (animal.prep) animal.prep(entity, 0.5, simTime);
        entity.phase += dt * animal.phaseRate * entity.rateMul * entity.phaseMod * (0.55 + 0.45 * motion);

        if (animal.mode === "flow") {
          entity.target =
            direction +
            entity.baseOff * Math.PI * spread * 0.35 +
            (animal.wobble ? animal.wobble(entity, simTime) * (0.4 + 0.8) : 0);
        } else if (simTime >= entity.retargetAt) {
          entity.target = direction + rand(-1, 1) * Math.PI * spread;
          const retarget = animal.retarget || [2, 5];
          entity.retargetAt = simTime + rand(retarget[0], retarget[1]);
        }

        const turn = animal.turn * dt * motion;
        entity.heading += clamp(angleDiff(entity.target, entity.heading), -turn, turn);

        const scale = (animal.scale || 1) * entity.scale;
        const parallax = 0.55 + 0.45 * entity.z;
        const velocity = animal.speed * entity.speedMul * entity.speedMod * motion * parallax * cell * scale * 1.1;
        entity.x += Math.cos(entity.heading) * velocity * dt;
        entity.y += Math.sin(entity.heading) * velocity * dt;

        const margin = animal.radius * scale * cell * 0.45 + 2 * cell;
        if (entity.x < -margin) {
          entity.x = width + margin;
          entity.y = rand(0, height);
        } else if (entity.x > width + margin) {
          entity.x = -margin;
          entity.y = rand(0, height);
        }
        if (entity.y < -margin) {
          entity.y = height + margin;
          entity.x = rand(0, width);
        } else if (entity.y > height + margin) {
          entity.y = -margin;
          entity.x = rand(0, width);
        }

        if (config.trails && animal.trail && Math.random() < 0.34) emitTrail(entity);
      }
      separateEntities();
    }

    function emitTrail(entity) {
      const animal = entity.animal;
      const trail = animal.trail;
      if (!trail || !trail.at.length) return;

      const scale = (animal.scale || 1) * entity.scale;
      const angle = entity.heading + (animal.facing || 0);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      entity.trailFlip = (entity.trailFlip + 1) % trail.at.length;
      const [tu, tv] = trail.at[entity.trailFlip];
      const x = entity.x + (tu * cos - tv * sin) * scale * cell;
      const y = entity.y + (tu * sin + tv * cos) * scale * cell;
      const i = Math.floor(x / charWidth);
      const j = Math.floor(y / cell);
      if (i < 0 || j < 0 || i >= cols || j >= rows) return;

      const index = j * cols + i;
      if (index === entity.lastTrail) return;
      entity.lastTrail = index;
      trailLife[index] = trail.life;
      trailChars[index] = trail.chars.charCodeAt((Math.random() * trail.chars.length) | 0);
    }

    function rasterize(entity) {
      const animal = entity.animal;
      const scale = (animal.scale || 1) * entity.scale;
      const cx = entity.x / charWidth;
      const cy = entity.y / cell;
      const radius = animal.radius * scale;
      const radiusX = (radius * cell) / charWidth;
      const i0 = Math.max(0, Math.floor(cx - radiusX));
      const i1 = Math.min(cols - 1, Math.ceil(cx + radiusX));
      const j0 = Math.max(0, Math.floor(cy - radius));
      const j1 = Math.min(rows - 1, Math.ceil(cy + radius));
      if (i0 > i1 || j0 > j1) return;

      const widthInCells = i1 - i0 + 1;
      const heightInCells = j1 - j0 + 1;
      if (widthInCells <= 0 || heightInCells <= 0) return;

      const mask = new Uint8Array(widthInCells * heightInCells);
      const glyphs = new Array(widthInCells * heightInCells);
      const tones = new Float32Array(widthInCells * heightInCells);
      const cellTints = new Uint32Array(widthInCells * heightInCells);
      const angle = entity.heading + (animal.facing || 0);
      const cos = Math.cos(angle) / scale;
      const sin = Math.sin(angle) / scale;

      for (let j = j0; j <= j1; j++) {
        const dy = j + 0.5 - cy;
        for (let i = i0; i <= i1; i++) {
          const dx = ((i + 0.5 - cx) * charWidth) / cell;
          const u = dx * cos + dy * sin;
          const v = -dx * sin + dy * cos;
          if (!animal.sample(u, v, entity)) continue;

          const local = (j - j0) * widthInCells + (i - i0);
          mask[local] = 1;
          const tint = 0.2 + (1 - entity.z) * 0.22;
          const colored = mix([out.r, out.g, out.b], themeRGB, tint);
          const shine = out.shine * 16;
          cellTints[local] = packColor(colored[0] + shine, colored[1] + shine, colored[2] + shine);
          const tone = (out.r * 0.299 + out.g * 0.587 + out.b * 0.114) / 255;
          tones[local] = Math.pow(clamp(tone, 0, 1), 0.75);
          if (out.ch) {
            glyphs[local] = out.ch.length > 1 ? out.ch[(hash2(i, j, entity.seed) * out.ch.length) | 0] : out.ch;
          }
        }
      }

      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          const local = (j - j0) * widthInCells + (i - i0);
          if (!mask[local]) continue;

          let char = glyphs[local];
          if (!char) {
            const value = tones[local] * (RAMP.length - 1);
            const base = Math.floor(value);
            const bump = hash2(i, j, entity.seed) < value - base ? 1 : 0;
            char = RAMP[clamp(base + bump, 1, RAMP.length - 1)];
          }
          grid[j * cols + i] = char;
          cellColors[j * cols + i] = cellTints[local];
        }
      }
    }

    function render(dt) {
      grid.fill(" ");
      cellColors.fill(0);

      for (let index = 0; index < trailLife.length; index++) {
        let life = trailLife[index];
        if (life <= 0) continue;
        life = Math.max(0, life - dt);
        trailLife[index] = life;
        if (life > 0.02) {
          grid[index] = String.fromCharCode(trailChars[index]);
          cellColors[index] = packColor(themeRGB[0] * 0.72, themeRGB[1] * 0.72, themeRGB[2] * 0.72);
        }
      }

      const sorted = entities.slice().sort((a, b) => a.z - b.z);
      for (const entity of sorted) rasterize(entity);

      const lines = new Array(rows);
      for (let j = 0; j < rows; j++) {
        let html = "";
        let run = "";
        let runColor = -1;
        const flush = () => {
          if (run) {
            html += `<span style="color:${colorHex(runColor)}">${run}</span>`;
            run = "";
          }
        };

        for (let i = 0; i < cols; i++) {
          const index = j * cols + i;
          const char = grid[index];
          if (char === " ") {
            flush();
            html += " ";
            continue;
          }
          const color = cellColors[index] || packColor(themeRGB[0], themeRGB[1], themeRGB[2]);
          if (color !== runColor) {
            flush();
            runColor = color;
          }
          run += escapeChar(char);
        }
        flush();
        lines[j] = html;
      }
      pre.innerHTML = lines.join("\n");
    }

    function tick() {
      if (document.hidden) return;
      const now = performance.now();
      const dt = lastNow ? clamp((now - lastNow) / 1000, 0, 0.2) : 1 / fps;
      lastNow = now;
      step(dt);
      render(dt);
    }

    function stop() {
      if (!timer) return;
      window.clearInterval(timer);
      timer = 0;
    }

    function start() {
      stop();
      if (motionQuery.matches || !(Number(config.speed) > 0)) {
        step(0);
        render(0);
        return;
      }
      lastNow = 0;
      timer = window.setInterval(tick, Math.max(1000 / 12, 1000 / fps));
    }

    function onVisibility() {
      if (document.hidden) stop();
      else start();
    }

    function onMotionChange() {
      start();
    }

    function onResize() {
      if (resizeFrame) return;
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        layout();
        render(0);
      });
    }

    layout();
    spawn();
    step(0);
    render(0);
    start();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize, { passive: true });
    if (motionQuery.addEventListener) motionQuery.addEventListener("change", onMotionChange);
    else motionQuery.addListener(onMotionChange);

    const themeObserver = new MutationObserver(syncSceneToTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    instance = {
      config,
      animal: scene,
      element: pre,
      get entities() {
        return entities;
      },
      setAnimal: setScene,
      refresh: () => {
        layout();
        render(0);
      },
      destroy: () => {
        stop();
        if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("resize", onResize);
        if (motionQuery.removeEventListener) motionQuery.removeEventListener("change", onMotionChange);
        else motionQuery.removeListener(onMotionChange);
        themeObserver.disconnect();
        pre.remove();
        instance = null;
      },
    };
    return instance;
  }

  window.initAsciiBackground = initAsciiBackground;

  function autoInit() {
    if (instance) return;
    const config = { ...DEFAULTS, ...(window.ASCII_BG_CONFIG || {}) };
    initAsciiBackground(config);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoInit, { once: true });
  } else {
    autoInit();
  }
})();
