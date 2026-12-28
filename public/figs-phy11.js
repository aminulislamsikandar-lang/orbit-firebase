// Redrawn diagrams for Class 11 Physics, used by physics11.js (questions) and answers-phy11.js (answers).
(function (g) {
  'use strict';
  const T = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="#111">${s}</text>`;
  const L = (x1, y1, x2, y2, c = '#111', d) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.2"${d ? ' stroke-dasharray="4 3"' : ''}/>`;
  const P = d => `<path d="${d}" fill="none" stroke="#0369a1" stroke-width="2"/>`;
  const S = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Arial" font-size="12"><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;
  // axes through origin (ox, oy) inside a w x h box
  const AX = (w, h, ox, oy, xl, yl) => L(12, oy, w - 14, oy) + L(ox, h - 8, ox, 14) + `<path d="M${w - 14} ${oy - 4}l8 4-8 4zM${ox - 4} 14l4-8 4 8z" fill="#111"/>` + T(w - 8, oy + 15, xl) + T(ox + 8, 14, yl, 'start');
  const G = (w, h, ox, oy, xl, yl, body) => S(w, h, AX(w, h, ox, oy, xl, yl) + body);
  const band = (x, y, n) => `<rect x="${x}" y="${y}" width="12" height="${140 - y}" fill="#94a3b8" opacity=".35"/>` + T(x + 6, 154, n);
  // line graph of data points [t, x] with value labels
  const data = (pts, sx, sy, xl, yl) => {
    const X = t => 34 + t * sx, Y = v => 170 - v * sy;
    return G(300, 200, 34, 170, xl, yl, P('M' + pts.map(p => X(p[0]) + ' ' + Y(p[1])).join(' L')) +
      pts.slice(1).map(p => L(X(p[0]), Y(p[1]), X(p[0]), 170, '#94a3b8', true) + T(X(p[0]), 184, p[2] || p[0]) + T(28, Y(p[1]) + 4, p[1], 'end')).join(''));
  };
  const wave = (() => { let d = ''; for (let i = -22; i <= 33; i++) { const t = i / 10; d += (d ? ' L' : 'M') + (110 + t * 40) + ' ' + (80 + 30 * Math.sin(Math.PI * t)).toFixed(1); } return d; })();

  const F = {
    'ch11p2-2': G(240, 180, 30, 150, 't', 'x', P('M30 150 L215 45') + P('M95 150 L180 25') + L(30, 45, 180, 45, '#94a3b8', true) + L(30, 85, 139, 85, '#94a3b8', true) + T(20, 49, 'Q') + T(20, 89, 'P') + T(20, 163, 'O') + T(75, 116, 'A') + T(130, 120, 'B')),
    'ch11p2-12': S(440, 320,
      '<g>' + AX(220, 150, 110, 80, 't', 'x') + P('M65 120 C45 110 95 75 110 80 C130 85 180 40 160 35 C140 25 130 80 110 80 C90 90 85 130 65 120') + T(110, 148, '(a)') + '</g>' +
      '<g transform="translate(220 0)">' + AX(220, 150, 80, 80, 't', 'v') + '<circle cx="130" cy="80" r="34" fill="none" stroke="#0369a1" stroke-width="2"/>' + T(130, 148, '(b)') + '</g>' +
      '<g transform="translate(0 165)">' + AX(220, 150, 100, 80, 't', 'Speed') + P('M25 65 C45 35 60 120 90 90 C120 30 140 30 160 80 S185 110 195 90') + T(110, 150, '(c)') + '</g>' +
      '<g transform="translate(220 165)">' + AX(220, 150, 40, 120, 't', 'Total path length') + P('M40 120 L90 55 L135 120 L190 55') + T(110, 150, '(d)') + '</g>'),
    'ch11p2-13': G(240, 170, 100, 140, 't', 'x', P('M15 140 L100 140 Q160 135 200 30') + T(90, 154, 'O')),
    'ch11p2-15': S(540, 180,
      AX(180, 150, 80, 90, 't', 'x') + P('M15 90 L55 90 L85 62 L135 115 L165 115') + T(72, 62, 'A') + T(120, 128, 'B') + T(90, 170, '(a)') +
      '<g transform="translate(180 0)">' + AX(180, 150, 40, 80, 't', 'v') + P('M40 30 L75 130') + P('M75 45 L102 115') + P('M102 58 L124 102') + P('M124 68 L140 92') + T(90, 170, '(b)') + '</g>' +
      '<g transform="translate(360 0)">' + AX(180, 150, 35, 110, 't', 'a') + P('M35 110 L70 110 C80 110 80 30 88 30 S96 110 106 110 L160 110') + T(90, 170, '(c)') + '</g>'),
    'ch11p2-16': G(260, 160, 110, 80, 't (s)', 'x', P(wave) + [-2, -1, 1, 2, 3].map(t => T(110 + t * 40, 134, t) + L(110 + t * 40, 77, 110 + t * 40, 83)).join('') + T(102, 94, '0')),
    'ch11p2-17': G(260, 210, 28, 140, 't', 'x', band(62, 85, '1') + band(115, 59, '2') + band(168, 62, '3') + P('M28 115 C55 105 68 72 95 62 S140 52 155 50 C175 50 175 175 205 185 S230 165 240 150')),
    'ch11p2-18': G(260, 180, 28, 140, 't', 'Speed', band(62, 96, '1') + band(125, 57, '2') + band(197, 33, '3') + P('M35 110 C65 110 85 90 98 60 C105 40 112 38 118 40 C135 45 130 108 155 108 C190 108 190 30 215 30 Q228 30 238 55') +
      '<g>' + T(36, 103, 'A') + T(112, 32, 'B') + T(156, 123, 'C') + T(215, 22, 'D') + '</g>'),
    // answer graphs (3, 4 and 8)
    a3: data([[0, 0], [0.5, 2.5, '9:30'], [3.5, 2.5, '17:00'], [4.3, 0, '17:06']], 52, 50, 'time', 'x (km)') ,
    a4: data([[0, 0], [5, 5], [8, 2], [13, 7], [16, 4], [21, 9], [24, 6], [29, 11], [32, 8], [37, 13]], 6.3, 11, 't (s)', 'x (m)'),
    a8: data([[0, 0], [4.29, 42], [4.29, 37.8], [8.14, 0], [12, 37.8], [12, 34]], 19, 3.4, 't (s)', 'speed (m/s)')
  };
  // chapter 3
  const ar = (x1, y1, x2, y2, c = '#0369a1') => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`; return L(x1, y1, x2, y2, c) + `<path d="M${x2} ${y2}L${p(.4)}L${p(-.4)}z" fill="${c}"/>`; };
  const ring = '<circle cx="110" cy="100" r="80" fill="none" stroke="#111"/>';
  F['ch11p3-8'] = S(220, 200, ring + P('M110 180 C40 160 85 120 60 90 C45 60 90 35 110 20') + ar(110, 180, 110, 20) + P('M110 180 C160 170 130 130 170 105 C200 70 130 70 110 20') + T(58, 122, 'A') + T(122, 110, 'B') + T(175, 82, 'C') + T(110, 195, 'P') + T(110, 14, 'Q'));
  F['ch11p3-9'] = S(220, 200, ring + ar(110, 100, 190, 100) + P('M190 100 A80 80 0 0 0 110 20') + ar(110, 20, 110, 100) + T(100, 114, 'O') + T(202, 104, 'P') + T(110, 14, 'Q'));
  F.b6 = S(260, 130, ar(20, 100, 150, 100) + ar(150, 100, 215, 30) + ar(20, 100, 215, 30, '#b91c1c') + T(85, 116, 'a') + T(196, 76, 'b') + T(105, 55, 'a + b'));
  F.b10 = S(230, 220, P('M60 200 L140 200 L180 131 L140 61 L60 61 L20 131 Z') + ar(60, 200, 138, 200) + ar(60, 200, 140, 63, '#b91c1c') + ar(60, 200, 178, 132, '#15803d') + T(60, 214, 'start (6th turn)') + T(156, 212, '1st') + T(204, 134, '2nd (8th)') + T(156, 55, '3rd') + T(44, 55, '4th') + T(18, 148, '5th') + T(112, 128, '1 km') + T(128, 176, '866 m'));
  F.b12 = G(280, 150, 30, 125, 'x', 'y', P('M30 125 Q130 -5 230 125') + L(30, 60, 250, 60, '#b91c1c', true) + T(215, 52, 'ceiling 25 m') + T(130, 140, 'R = 150.5 m') + T(62, 118, 'θ'));
  F.b19 = G(220, 200, 40, 110, 'x', 'y', ar(40, 110, 90, 60) + ar(40, 110, 90, 160) + ar(40, 110, 140, 35, '#b91c1c') + T(112, 66, 'i + j') + T(112, 165, 'i − j') + T(155, 34, 'A'));
  F.b22 = S(260, 170, L(20, 150, 240, 150) + L(130, 150, 95, 30) + L(130, 150, 165, 30) + ar(95, 30, 165, 30, '#b91c1c') + L(130, 150, 130, 30, '#94a3b8', true) + T(130, 20, 'distance in 10 s') + T(166, 115, '3400 m') + T(130, 105, '30°') + T(130, 164, 'observer'));
  g.PHY11_FIGS = F;
  if (typeof module !== 'undefined') module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
