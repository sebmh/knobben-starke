// All dimensions are in drawing units. A 1080-unit frame spans about 267 mm on A4.
const drawingStyles = `
  .diagram { --ink:#152e3b; --feed:#96371b; --back:#164d7c; --sig:#334c59;
    --hold:#934110; --link:#06635e; --rule:#8b9da1; --wash:#edf3f3; --paper:#fff; }
  .diagram text { font:16px Arial, sans-serif; fill:var(--ink) }
  .diagram .heavy { font-weight:700 }
  .diagram .tag { font:700 16px 'Courier New', monospace }
  .diagram .small { font-size:14px }
  .diagram .sub { font-size:15px; fill:var(--sig) }
  .diagram .caption { font-size:14px; font-weight:700; letter-spacing:.7px }
  .diagram .pending { fill:var(--hold); font-weight:700 }
  .diagram .ref { fill:var(--link); font-weight:700 }
  .diagram .plus { fill:var(--feed); font-weight:700 }
  .diagram .minus { fill:var(--back); font-weight:700 }
  .diagram .large { font-size:22px; font-weight:700 }
  .diagram .line { fill:none; stroke:var(--ink); stroke-width:2; stroke-linejoin:round }
  .diagram .feed { stroke:var(--feed); stroke-width:2.5 }
  .diagram .back { stroke:var(--back); stroke-width:2.5; stroke-dasharray:10 5 }
  .diagram .signal { stroke:var(--sig); stroke-width:2.5; stroke-dasharray:2.5 5 }
  .diagram .node { stroke:none; fill:var(--ink) }
  .diagram .fine { stroke-width:1.35 }
  .diagram .rule { stroke:var(--rule); stroke-width:1 }
  .diagram .ghost { stroke-dasharray:6 4; stroke-width:1.4 }
  .diagram .warn { stroke:var(--hold); stroke-width:2 }
  .diagram .white { fill:var(--paper) }
  .diagram .shade { fill:var(--wash) }
  .diagram .cut { fill:var(--paper); stroke:none }
  .diagram a { cursor:pointer }
  .diagram a text.ref { text-decoration:underline; text-underline-offset:3px }
  .diagram a:hover text.ref, .diagram a:focus text.ref { fill:var(--hold) }
  @media print {
    .diagram { --ink:#111; --feed:#111; --back:#111; --sig:#222; --hold:#111;
      --link:#111; --rule:#888; --wash:#f0f0f0 }
    .diagram a text.ref { text-decoration:none }
  }
`;

function escapeText(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

const line = (d, cls = '') => `<path class="line ${cls}" d="${d}"/>`;
const ring = (x, y, r, cls = 'white') =>
  `<circle class="line ${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
const rect = (x, y, w, h, cls = 'white') =>
  `<rect class="line ${cls}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const label = (x, y, value, cls = '', anchor = 'middle') =>
  `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${escapeText(value)}</text>`;
const left = (x, y, value, cls) => label(x, y, value, cls, 'start');
const right = (x, y, value, cls) => label(x, y, value, cls, 'end');
const node = (x, y) => ring(x, y, 4.5, 'node');
const part = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`;
const jump = (id, body) => `<a href="#${id}" aria-label="Open sheet ${id}">${body}</a>`;
const rule = y => line(`M12 ${y}H1068`, 'rule');
const wire = (x, end, y, cls = 'feed') => line(`M${x} ${y}H${end}`, cls);

// Two open terminals with a question mark are an intentional break, never a splice.
function gap(x, y) {
  return part(x, y, ring(-17, 0, 4, 'white warn') + ring(17, 0, 4, 'white warn') +
    label(0, 6, '?', 'pending'));
}

function held(x, end, y, at, cls = 'feed') {
  return wire(x, at - 17, y, cls) + gap(at, y) + wire(at + 17, end, y, cls);
}

function fuse(x, y) {
  return part(x, y, rect(-21, -8, 42, 16) + wire(-21, 21, 0));
}

function contact(x, y, push = false) {
  const blade = push ? 'M-25 -9H25M0 -9V-20M-9 -20H9' : 'M-20 0L17 -14';
  return part(x, y, line(blade) + ring(-20, 0, 3.4) + ring(20, 0, 3.4));
}

function lamp(x, y, r = 14) {
  const k = r * 0.71;
  return part(x, y, ring(0, 0, r) + line(`M${-k} ${-k}L${k} ${k}M${-k} ${k}L${k} ${-k}`, 'fine'));
}

function machine(x, y, letter, r = 18) {
  return ring(x, y, r) + label(x, y + 6, letter, 'heavy');
}

function coil(x, y) {
  return part(x, y, rect(-22, -12, 44, 24) + line('M-14 12L14 -12', 'fine'));
}

function sounder(x, y) {
  return part(x, y, rect(-20, -10, 20, 20) + line('M0 -7L15 -17V17L0 7Z', 'white') +
    line('M20 -9Q26 0 20 9M26 -12Q34 0 26 12', 'fine'));
}

function battery(x, y) {
  return part(x, y, line('M-37 0H-12M-12 -8V8M-4 -16V16M4 -8V8M12 -16V16M12 0H37') +
    label(-27, -7, '−', 'minus') + label(27, -7, '+', 'plus'));
}

function meter(x, y) {
  return part(x, y, ring(0, 0, 17) + line('M-11 -3Q0 -15 11 -3M-5 7L6 -8M1 -7L6 -8L6 -3', 'fine'));
}

function keySymbol(symbol) {
  const marks = {
    feed: wire(4, 70, 18),
    back: wire(4, 70, 18, 'back'),
    signal: wire(4, 70, 18, 'signal'),
    hold: held(4, 70, 18, 37),
    joined: wire(4, 70, 18) + line('M37 2V34', 'feed') + node(37, 18),
    cross: line('M37 2V6M37 15V34') + line('M4 18H29A8 8 0 0 1 45 18H70', 'feed'),
    switch: wire(4, 17, 24) + contact(37, 24) + wire(57, 70, 24),
    fuse: wire(4, 70, 18) + fuse(37, 18),
    lamp: lamp(37, 18),
    motor: machine(37, 18, 'M', 16),
    relay: coil(37, 18),
    meter: meter(37, 18),
  };
  return `<svg class="diagram" aria-hidden="true" viewBox="0 0 74 36">${marks[symbol]}</svg>`;
}

// The plan is a locator, not a cable route or a dimensioned construction drawing.
function boatPlan() {
  const frames = [165, 204, 245, 288, 333, 395, 447, 493, 553, 614, 662, 710, 753, 795, 834, 871, 907];
  const outer = 'M57 194C105 91 236 43 464 43H609C815 43 945 91 1025 194C945 297 815 345 609 345H464C236 345 105 297 57 194Z';
  const inner = 'M83 194C126 111 251 60 464 60H609C807 60 923 104 998 194C923 284 807 328 609 328H464C251 328 126 277 83 194Z';
  const wheel = Array.from({ length: 6 }, (_, i) =>
    `<path class="line fine" transform="rotate(${i * 60})" d="M0 -5V-26"/>`).join('');
  return `
    <defs><clipPath id="frames"><path d="${outer}"/></clipPath></defs>
    ${line(outer, 'shade')}
    <g clip-path="url(#frames)">${frames.map(x => line(`M${x} 40V347`, 'rule')).join('')}</g>
    ${line(inner, 'white fine')}
    ${line('M113 194C162 112 268 83 437 83H626C781 83 889 112 960 194C889 276 781 305 626 305H437C268 305 162 276 113 194Z', 'fine')}
    ${line('M167 147Q221 105 338 96V132H246Q213 132 194 157Z M167 241Q221 283 338 292V256H246Q213 256 194 231Z', 'shade fine')}
    ${line('M360 84V160M360 226V304M697 83V159M697 229V306')}
    ${line('M361 160H421M361 226A66 66 0 0 0 427 160M697 159H763M697 229A70 70 0 0 0 767 159', 'rule')}
    ${line('M382 97H484V137H382ZM388 104H432V129H388ZM440 104H477V129H440Z', 'shade fine')}
    ${ring(456, 116, 8, 'fine') + ring(466, 120, 4, 'fine')}
    ${line('M705 96Q874 103 947 194Q874 285 705 292V253H845L907 194L845 135H705Z', 'shade fine')}
    ${line('M746 100V135M746 253V289M907 194H946M911 158L892 179M911 230L892 209', 'rule')}
    ${line('M385 255H485V291H385ZM613 242H684V293H613Z', 'shade fine')}
    ${part(639, 266, ring(0, 0, 20) + wheel + ring(0, 0, 5))}
    ${line('M127 161V227M118 168L136 177V211L118 220Z', 'shade fine')}
    ${ring(127, 194, 5)}
    ${line('M24 194H119M137 194H174M322 194H469M610 194H689M953 194H1056', 'rule ghost')}
    ${line('M149 190H172M149 198H172M322 190H471M322 198H471', 'ghost')}
    ${line('M150 194C135 171 158 164 150 194C165 217 142 224 150 194Z', 'fine')}
    ${rect(465, 151, 146, 86, 'ghost')}
    ${line('M455 180H489V165H582V175H594V213H582V223H489V208H455Z', 'shade fine')}
    ${[503, 532, 561].map(x => rect(x, 171, 20, 46, 'fine white')).join('')}
    ${line('M598 180V208M477 176V211M496 218H576', 'fine')}
    ${left(10, 169, 'AFT', 'caption') + right(1070, 169, 'BOW', 'caption')}
    ${label(540, 28, 'PORT', 'caption') + label(540, 376, 'STARBOARD', 'caption')}
    ${line('M127 221V317H52M639 291V370H690M540 151V126', 'fine')}
    ${left(51, 338, 'T2   Rudder stock', 'sub')}
    ${left(699, 376, 'Helm', 'heavy')}
    ${label(577, 116, 'Engine below deck', 'heavy')}
    ${label(431, 154, 'Galley', 'sub')}
    ${jump('A1', rect(172, 162, 151, 65, 'cut') + label(248, 189, 'Aft cabin', 'large') + label(248, 215, 'A1', 'ref'))}
    ${jump('M1', rect(496, 241, 110, 60, 'cut') + label(551, 264, 'Midships', 'heavy') + label(551, 287, 'M1–M4', 'ref'))}
    ${jump('F1', label(816, 189, 'Fore cabin', 'large') + label(816, 215, 'F1  /  Heads', 'ref'))}
    ${line('M360 17V79M697 17V80M360 308V372M697 308V352', 'rule ghost')}
    ${left(46, 29, 'A', 'large') + line('M73 22H341M406 22H482M600 22H678M716 22H1008', 'rule')}
    ${left(376, 29, 'M', 'large') + right(1038, 29, 'F', 'large')}`;
}

function branchRow(b, y) {
  const isPair = b.symbol === 'pair';
  const push = b.control === 'PB1';
  let drawing = wire(48, 281, y) + fuse(148, y) + contact(301, y, push) +
    node(48, y) + node(1032, y) +
    label(148, y - 19, b.fuse, 'tag') + label(301, y - (push ? 27 : 22), b.control, 'tag') +
    jump(cablePage(b.tag), label(452, y - 12, b.tag, 'tag ref')) +
    left(722, y - 11, `${b.load}${isPair ? 'A/B' : ''}   ${b.name}`, 'heavy');
  if (isPair) {
    drawing += wire(321, 563, y) +
      line(`M636 ${y - 16}H563V${y + 16}H636`, 'feed') + node(563, y) +
      line(`M636 ${y - 16}H694V${y + 16}H636M694 ${y}H1032`, 'back') + node(694, y) +
      lamp(636, y - 16, 11.5) + lamp(636, y + 16, 11.5) +
      label(603, y - 21, 'A', 'small') + label(603, y + 12, 'B', 'small');
  } else {
    const marks = {
      motor: () => machine(636, y, 'M'), lamp: () => lamp(636, y),
      coil: () => coil(636, y),
      horn: () => part(636, y, rect(-15, -7, 30, 14) + line('M-6 -7L-17 -19H17L6 -7Z', 'white') +
        line('M-8 -23Q0 -29 8 -23M-12 -28Q0 -36 12 -28', 'fine')),
    };
    drawing += wire(321, 636, y) + wire(636, 1032, y, 'back') + marks[b.symbol]();
  }
  return drawing;
}

function branchDrawing(sheet) {
  const rows = branches.filter(b => b.sheet === sheet);
  const ys = { M3: [86, 165, 302, 386], A1: [91, 175] }[sheet] || [81, 145, 209, 273, 337, 401];
  const end = ys.at(-1) + 16;
  let body = jump('P1', left(16, 23, 'DB +', 'plus') + right(1064, 23, 'RH −', 'minus')) +
    label(148, 23, 'FUSE · A ?', 'caption') + label(301, 23, 'CONTROL', 'caption') +
    label(452, 23, 'ROUTE', 'caption') + label(636, 23, 'LOAD', 'caption') +
    left(722, 23, 'EQUIPMENT', 'caption') + rule(34) +
    line(`M48 47V${end}`, 'feed') + line(`M1032 47V${end}`, 'back') +
    rows.map((b, i) => branchRow(b, ys[i])).join('');
  if (sheet === 'M3') {
    body += rect(87, 193, 909, 59, 'ghost') + left(106, 227, 'PB1 lamp', 'heavy') +
      held(211, 434, 222, 276) + lamp(434, 222) + held(448, 595, 222, 528, 'back') +
      label(353, 213, 'J14', 'tag') + left(616, 228, 'Illumination feed and return pending', 'sub');
  }
  if (sheet === 'A1') {
    body += rule(224) + left(26, 253, 'RUDDER FEEDBACK', 'caption') +
      line('M90 325L69 399H111Z', 'shade') + ring(90, 324, 10) +
      line('M47 375A67 67 0 0 0 133 375M100 324H215', 'ghost') +
      rect(215, 289, 178, 72) + label(304, 317, 'T2', 'tag') + label(304, 343, 'Rudder sender') +
      held(393, 838, 324, 624, 'signal') + label(507, 311, 'J07', 'tag') +
      label(623, 355, 'Interface and return open', 'sub') +
      meter(855, 324) + jump('E2', left(887, 330, 'I7  /  Helm · E2', 'ref')) +
      left(200, 401, 'Rudder stock', 'sub') + right(1047, 401, 'No steering power circuit implied.', 'sub');
  }
  return body;
}
