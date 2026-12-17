function paint(canvas, mode) {
  const c = canvas.getContext('2d');
  c.scale(canvas.width / 600, canvas.height / 600);
  let seed = 70 + mode;
  const roll = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const box = (color, x, y, w, h) => { c.fillStyle = color; c.fillRect(x, y, w, h); };
  const path = (color, d) => { c.fillStyle = color; c.fill(new Path2D(d)); };
  const line = (color, w, d) => { c.strokeStyle = color; c.lineWidth = w; c.stroke(new Path2D(d)); };
  const dot = (color, x, y, r, ry = r, a = 0) => { c.fillStyle = color; c.beginPath(); c.ellipse(x, y, r, ry, a, 0, Math.PI * 2); c.fill(); };
  function wash(y, h, colors) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    box(g, 0, y, 600, h);
  }
  function grain(amount) {
    const bitmap = c.getImageData(0, 0, canvas.width, canvas.height);
    const data = bitmap.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (roll() + roll() - 1) * amount;
      for (let j = 0; j < 3; j++) data[i + j] += noise;
    }
    c.putImageData(bitmap, 0, 0);
  }
  function birds(x, y, count, color) {
    for (let i = 0; i < count; i++) {
      c.save(); c.translate(x + roll() * 108, y + roll() * 55); c.rotate(roll() * 0.7 - 0.3);
      const b = 0.33 + roll() * 0.76; c.scale(b, b);
      path(color, 'M-13 -2Q-6 -4 0 2Q5 -4 15 -5Q6 -2 0 5Q-5 0 -13 -2Z');
      c.restore();
    }
  }
  function streaks(top, depth, light, dark, num) {
    for (let i = 0; i < num; i++) {
      const t = roll(), y = top + depth * t;
      box(roll() > 0.5 ? light : dark, roll() * 620 - 20, y, (2 + roll() * 56) * (0.3 + t), 0.5 + roll() * 2);
    }
  }
  if (mode >= 3) {
    bonusCover(c, mode, roll);
    grain(mode === 3 ? 12 : 30);
    return;
  }
  if (mode === 0) {
    wash(0, 292, ['#265989', '#719eb5', '#e5b1a4', '#ffbd85', '#ffe194']);
    const glow = c.createRadialGradient(388, 218, 45, 388, 218, 198);
    glow.addColorStop(0, '#ffbb68d0'); glow.addColorStop(1, '#ffd69a00');
    box(glow, 0, 0, 600, 290);
    function cloud(x, y, s, top, shade) {
      c.save(); c.translate(x, y); c.scale(s, s);
      for (let i = 0; i < 48; i++) {
        const a = roll() * 230, extent = 10 + Math.sin((a / 230) * Math.PI) * 15;
        const t = y > 135 ? a * 0.018 : -a * 0.038;
        const b = t + roll() * extent;
        dot(top, a, b, roll() * 35 + 10, roll() * 12 + 2);
        dot(shade, a - 5, b - 4, roll() * 31 + 12, roll() * 8 + 1);
      }
      c.restore();
    }
    cloud(-65, 66, 1.3, '#ffceaa8c', '#c5929e87');
    cloud(412, 106, 0.88, '#ffddb488', '#e7a18a99');
    cloud(-15, 153, 0.98, '#ffdd9c90', '#e49787b3');
    cloud(170, 200, 0.52, '#ffd78595', '#fda779a3');
    for (let i = 0; i < 80; i++) dot('#ffe2ae73', 600 * roll(), 120 + roll() * 148, 4 + 60 * roll(), 0.2 + roll() * 1.4, -0.018);
    dot('#fff7ca', 388, 220, 50);
    for (let y = 215; y < 265; y += 10) dot('#ffb36356', 418, y, 45 + 20 * roll(), 1 + roll() * 1.8);
    path('#b48682', 'M0 246L41 233L62 236L97 217L111 215L135 201L171 209L200 225L242 242L280 251L305 258L321 260L344 270L392 276L0 285Z');
    path('#726c81', 'M0 270L54 244L104 229L145 242L165 249L204 259L255 268L295 278L0 289Z M423 279L453 274L481 260L509 264L567 241L604 238V286Z');
    path('#355164', 'M0 235L75 255L121 260L154 274L197 282H0Z M518 286L552 271L600 263V287Z');
    for (let i = 0; i < 130; i++) {
      const x = roll() * 600; if (x > 290 && x < 470) continue;
      box(roll() > 0.7 ? '#395267' : '#6b6571', x, 276 - roll() * 10, 1 + roll() * 9, 18);
    }
    wash(279, 151, ['#e8a583', '#8493a4', '#477886', '#2c5365', '#264153']);
    streaks(282, 125, '#ffe1a15e', '#27406158', 930);
    for (let i = 0; i < 270; i++) {
      const t = roll(), w = 16 + 88 * t;
      dot(i % 2 ? '#ffcc84bc' : '#fff2b3c2', 388 + (roll() - 0.5) * w * 2, 280 + t * 130, 1 + roll() * w * 0.37, 0.28 + roll() * 1.65);
    }
    path('#494350', 'M282 308h42l-4 4h-31Z M299 305h10v3h-10Z');
    line('#414151', 1.3, 'M302 305v-17');
    path('#fbe4b9', 'M300 301v-14l-13 14Z');
    birds(250, 109, 4, '#343540');
    box('#1d2c3c', 0, 427, 600, 173);
    for (let i = 0; i < 46; i++) { box('#172638', roll() * 600, 415, 3, 18); }
    line('#25364a', 2.4, 'M0 418H600 M0 409H600');
    function carriage(left) {
      c.save(); c.translate(left, 0);
      for (let i = 0; i < 4; i++) { const a = i * 73 + 23; box('#3d4451', a, 340, 47, 7); box('#a19791', a + 1, 339, 45, 2); }
      path('#1a2a39', 'M0 422V359Q0 344 15 344H289Q305 344 305 356V422Z');
      path('#fee0aa', 'M1 414V358Q1 348 12 348H289Q302 348 303 359V414Z');
      box('#c2563e', 1, 388, 302, 24); box('#ec8352', 1, 389, 302, 4);
      for (let i = 0; i < 12; i++) {
        const a = 8 + 24 * i;
        if ([1, 5, 9].includes(i)) {
          box('#aa836a', a - 1, 354, 23, 58); box('#cfac86', a, 356, 21, 54);
          box('#a7533e', a, 389, 21, 21); box('#4b4d52', a + 10, 355, 1, 57);
          for (let z = 0; z < 2; z++) box('#313b49', a + 2 + z * 10, 360, 7, 22);
        } else {
          box('#233648', a, 357, 20, 26); box('#fa9a5f', a + 1, 358, 18, 21);
          box('#ffde91', a + 1, 359, 18, 4); box('#774b43', a + 9, 358, 1, 24);
          if (roll() > 0.38) { dot('#413b46', a + 7, 371, 3.6); dot('#413b46', a + 7, 379, 5, 6); }
          box('#494250', a, 378, 20, 5);
        }
      }
      box('#ffce8a', 2, 412, 299, 2); box('#1d2535', 37, 416, 47, 14); box('#1d2535', 213, 416, 47, 14);
      c.restore();
    }
    carriage(-223); carriage(87); carriage(397);
    line('#2c3443', 3, 'M198 339l29-16 -28-14h-16 M224 309h-50 M549 340l-23-15 23-16M527 309h42');
    for (const x of [93, 530]) {
      c.save(); c.translate(x, 0);
      box('#1e2b3a', -5, 172, 10, 271); box('#465064', -5, 179, 2, 247); box('#213040', -37, 184, 74, 5);
      box('#243447', -22, 265, 44, 5); box('#243447', -22, 272, 44, 2);
      for (let i = -1; i <= 1; i += 2) { box('#253242', i * 30 - 2, 175, 4, 11); box('#202f3c', i * 30 - 4, 176, 8, 3); }
      line('#222f3f', 2.5, 'M-33 188L0 220L33 188 M-20 267L0 296L20 267');
      c.restore();
    }
    line('#232e42', 1.7, 'M-5 162Q60 197 123 176Q297 226 500 177Q555 194 610 153 M-5 251L72 265Q301 315 552 265L605 258 M0 308H606');
    line('#403843', 1, 'M0 174L63 176Q298 208 560 175L605 166 M0 262Q290 351 604 258 M0 302H604 M178 282V308 M298 290V308 M423 283V308');
    line('#192634', 7, 'M0 444H600 M0 459H600');
    line('#e99e61', 1.5, 'M80 444H550');
    for (let i = 0; i < 500; i++) {
      const x = roll() * 600, y = 505 + roll() * 70, h = 35 + roll() * 63 + Math.abs(x - 300) * 0.32;
      const dx = (roll() - 0.6) * 48;
      line(i % 4 ? '#142630' : '#284451', 0.6 + roll() * 2.6, 'M' + x + ' ' + y + ' q2 -42 ' + dx + ' ' + -h);
      if (i % 4 === 2) dot(i % 8 === 2 ? '#926357' : '#414649', x + dx, y - h, 1.6, roll() * 10 + 4, dx * 0.008);
    }
  } else if (mode === 1) {
    wash(0, 600, ['#071337', '#182e6b', '#3859a4', '#3f6994', '#0c1b42']);
    for (let i = 0; i < 365; i++) dot('#f7ead6a8', roll() * 600, roll() * 310, 0.25 + roll() * 0.95);
    dot('#f6e5bb', 283, 232, 165);
    path('#394c93', 'M0 294Q100 317 217 294Q292 277 378 285Q507 290 610 250V600H0Z');
    wash(303, 297, ['#7796c8', '#1d4d8c', '#132554', '#101635']);
    for (let i = 0; i < 320; i++) { const t = roll(); dot('#eddab4a1', 270 + (roll() - 0.5) * (280 - 180 * t), 305 + t * 188, 3 + roll() * 26, 0.3 + roll() * 1.1); }
    streaks(307, 212, '#eee6e938', '#191e5b70', 1440);
    path('#0b2043', 'M0 358Q131 272 230 354T430 361T605 314V600H0Z');
    for (let i = 0; i < 24; i++) { c.save(); c.translate(0, i * 6); line(i % 5 === 0 ? '#efdaa7' : '#437ea2', 1.4, 'M-8 365Q120 270 232 357T425 365T612 312'); c.restore(); }
    path('#111637', 'M-10 405Q112 467 235 391T446 384T612 429V605H0Z');
    for (let i = 0; i < 17; i++) { c.save(); c.translate(0, i * 6); line(i % 6 === 0 ? '#f6dfb8' : '#3165ab', 1.35, 'M-10 405Q112 467 235 391T446 384T612 429'); c.restore(); }
    birds(298, 144, 6, '#112144');
    path('#0b1834', 'M152 320L218 320L209 329H162ZM181 317V213L152 317ZM185 233L216 317H185Z');
  } else {
    wash(0, 600, ['#f3e5c7', '#edc58a', '#e6a45f', '#773929', '#301723']);
    function flower(x, y, r, ang, tint, shade) {
      c.save(); c.translate(x, y); c.rotate(ang); c.scale(r / 110, r / 110);
      for (let i = 0; i < 8; i++) {
        c.rotate(0.79);
        const g = c.createLinearGradient(0, 0, 0, -138);
        g.addColorStop(0, shade); g.addColorStop(0.65, tint); g.addColorStop(1, '#f59445');
        path(g, 'M0 0C-36 -18 -107 -119 -52 -136C-12 -155 25 -115 49 -124C89 -118 31 -29 0 0');
        for (let j = 0; j < 17; j++) { const xx = roll() * 90 - 45; line('#ffda902d', roll() * 1.5 + 0.2, 'M0 0 Q' + xx * 0.75 + ' -36 ' + xx + ' ' + (-76 - roll() * 40)); }
      }
      dot('#35241e', 0, 0, 22);
      for (let i = 0; i < 125; i++) { c.rotate(0.75); dot(i % 5 ? '#251c24' : '#dea647', 0, 10 + roll() * 23, 1.1, 3.8); }
      dot('#141a1c', 0, 0, 10); c.restore();
    }
    line('#27372b', 8, 'M-6 600Q238 320 459 170 M86 605Q258 491 102 225 M279 622Q367 405 554 319');
    path('#1f493a', 'M190 524Q212 222 -30 257Q42 394 190 524 M256 479Q467 132 642 239Q425 254 256 479 M331 532Q428 298 631 351Q592 463 331 532 M130 342Q70 143 226 -39Q264 54 130 342');
    flower(446, 121, 125, -0.66, '#c7411e', '#5e1a28');
    flower(100, 182, 96, 0.52, '#f68b29', '#702529');
    flower(340, 339, 151, 0.29, '#df3921', '#631728');
    flower(36, 519, 108, -0.53, '#ed7424', '#5f1629');
  }
  grain(mode === 0 ? 23 : 31);
}
function bonusCover(c, id, r) {
  const path = (col, d) => { c.fillStyle = col; c.fill(new Path2D(d)); };
  if (id === 3) {
    c.fillStyle = '#f8f6ef'; c.fillRect(0, 0, 600, 600);
    c.fillStyle = '#df4e32'; c.beginPath(); c.arc(347, 227, 98, 0, Math.PI * 2); c.fill();
    for (let i = 0; i < 75; i++) {
      c.lineWidth = 0.7 + r(); c.strokeStyle = i % 14 === 0 ? '#191c29' : '#565656aa';
      c.stroke(new Path2D('M-30 ' + (370 + i * 0.75) + ' Q80 ' + (280 + i * 1.4) + ' 193 ' + (332 + i) + ' T378 ' + (330 + i * 1.7) + ' T638 ' + (295 + i * 2)));
    }
    path('#22232a', 'M103 205L164 215L253 333L155 232L108 217L59 233Z M183 240L89 88L270 314L428 269L252 335Z');
    path('#50525b', 'M168 116L251 247L253 300Z');
    path('#908d84', 'M189 243L138 261L244 316Z');
    return;
  }
  const wash = c.createLinearGradient(0, 0, 0, 600);
  ['#020f2f', '#095a82', '#82d3c7', '#ffcab3', '#092942'].forEach((v, i) => wash.addColorStop(i / 4, v));
  c.fillStyle = wash; c.fillRect(0, 0, 600, 600);
  for (let i = 0; i < 850; i++) { c.fillStyle = 'rgba(240,255,248,' + r() * 0.83 + ')'; c.fillRect(r() * 600, r() * 320, 1 + r() * 1.6, 0.5 + r() * 1.85); }
  for (let j = 0; j < 21; j++) {
    c.beginPath(); c.moveTo(-10, 214 + j * 10);
    for (let x = -12; x < 633; x += 4) c.lineTo(x, 201 + j * 11 + Math.sin(x / 84 + j * 0.11) * 28 - Math.sin(x / 43) * 9 + r() * 4);
    c.lineTo(638, 612); c.lineTo(-10, 612); c.closePath();
    c.fillStyle = 'rgba(25,236,204,' + (0.05 + r() * 0.124) + ')'; c.fill();
  }
  path('#0e3e5c', 'M0 356L84 313L147 356L201 335L378 395L550 277L618 260V610H0Z');
  path('#092942', 'M0 390L113 347L344 423L573 323L614 306V610H0Z');
  path('#5aafa8', 'M-10 490Q332 434 222 415Q319 393 538 371Q308 398 257 416Q408 454 224 477Q64 494 404 587H0Z');
  for (let i = 0; i < 550; i++) { c.fillStyle = r() > 0.55 ? '#c0e7d93b' : '#002f4c94'; c.fillRect(r() * 600, 380 + 220 * r(), 1 + r() * 38, 1 + r() * 2); }
  c.lineWidth = 1.4; c.strokeStyle = '#eaffea';
  c.stroke(new Path2D('M347 119L550 24M389 199L470 154'));
}
