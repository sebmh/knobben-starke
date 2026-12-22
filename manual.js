const ref = (id, title = id) => `<a href="#${id}">${escapeText(title)}</a>`;
const refs = ids => ids.split(' ').map(id => ref(id)).join(' ');
const tag = value => `<b class="code">${escapeText(value)}</b>`;
const partsOn = id => branches.filter(b => b.sheet === id);
const branchRange = b => b.symbol === 'pair' ? `${b.load}A/B` : b.load;

function drawing(id, body, description, height = 444) {
  return `<div class="plot" tabindex="0" role="region" aria-label="Drawing; scroll horizontally when enlarged">
    <svg class="diagram" viewBox="0 0 1080 ${height}" role="img" aria-labelledby="description-${id}">
      <title id="description-${id}">${escapeText(description)}</title>${body}
    </svg></div>`;
}

function overview() {
  return `${drawing('G1', boatPlan(),
    'Locator plan looking down. From stern at left: A aft cabin, M helm and engine, F fore cabin and heads. Starboard is below.', 388)}
    <div class="plan-links">
      ${[
        ['Drawing set', ['G3', 'Electrical overview'], ['G2', 'Index and symbols'], ['P1', 'Banks and charging'], ['E1', 'Starting and gauges']],
        ['On board', ['A1', 'Aft cabin and deck'], ['M1', 'Midships and cockpit'], ['F1', 'Fore cabin and heads']],
        ['Field records', ['D1', 'Component lists'], ['C1', 'Cables and fuses'], ['R2', 'Onboard checklist']],
      ].map(([heading, ...links]) => `<section><h3>${heading}</h3>
        ${links.map(([id, name]) => `<a href="#${id}">${tag(id)} ${name}</a>`).join('')}</section>`).join('')}
    </div>
    <p class="notice"><strong>Proposed rewire.</strong> No existing circuit is verified. A qualified marine electrician must review the design before any work.</p>`;
}

function drawingKey() {
  const symbols = [
    ['feed', 'Positive feed +'], ['back', 'Return −'], ['signal', 'Signal / function'], ['hold', 'Open decision'],
    ['joined', 'Joined wires'], ['cross', 'Crossing only'], ['switch', 'Contact'], ['fuse', 'Fuse, rating open'],
    ['lamp', 'Lamp'], ['motor', 'Motor'], ['relay', 'Coil'], ['meter', 'Instrument'],
  ];
  return `<div class="reading-key">
    <section><h3>Drawing index</h3>
      <div class="directory" style="--rows:${Math.ceil(sheets.length / 2)}">${sheets.map(item =>
        `<a href="#${item.id}">${tag(item.id)}<span>${item.name}</span></a>`).join('')}</div>
    </section>
    <section><h3>Symbols and lines</h3>
      <div class="symbols">${symbols.map(([name, text]) =>
        `<span>${keySymbol(name)}${text}</span>`).join('')}</div>
      <p>A dot joins wires. A jump crosses without joining. Thin dashed outlines group items; a dashed mechanical link pairs a coil with its contact.</p>
      <p><strong>Open decision:</strong> a question mark leaves a connection or value unresolved. It is not a link to bridge. R ? means the return is unknown. Colours do not specify insulation.</p>
      <p><strong>Listed</strong> means reported equipment, not surveyed. IDs, branch groups and lines are proposals. No line defines a terminal, cable size or safe switching sequence.</p>
    </section>
  </div>
  <p class="notice"><strong>Trace a route:</strong> start at ${ref('F1', 'F1 · W17')}, find L17 and SW17 on ${ref('D5')}, then read FU17 and the cable fields on ${ref('C7')}. Marking example: ${ref('R1')}.</p>`;
}

const plates = [
  {
    id: 'P1', name: 'Battery banks and isolation', draw: banks,
    intro: '24 proposed branches exceed DB1 alone. Even with DB2, separate services may need more ways. No slots assigned.',
    notes: [
      ['House supply', 'B1 is a pair of lead-acid units. FH represents the listed dual MRBF arrangement, not a single fuse or a specific allocation. Locations and feeder protection are open.'],
      ['Start supply on hold', 'B2 is described without a main fuse. That is not a recommendation. Review source protection, cranking duty and the single-pole starter return before design.'],
    ],
    see: 'P2 E1 D1 C1',
  },
  {
    id: 'P2', name: 'Alternator and bank links', draw: charging,
    intro: 'The two-pole alternator, D+ relay and emergency switch have distinct functions. No bank links are approved.',
    notes: [
      ['Alternator interface', 'Confirm the charge destination, negative path and load-dump protection. Check the D+ excitation circuit against both the lamp and the BSR coil.'],
      ['Two live ends', 'H08 and H09 are separate review paths, not wiring instructions. Check fault contribution, backfeed, contact duty and protection at each end.'],
    ],
    see: 'P1 E3 D1 C1 C4',
  },
  {
    id: 'P3', name: 'Solar charging', draw: solar,
    intro: 'Listed ratings are not design limits. A and B are drawing references, not terminal names or bank selections.',
    notes: [
      ['Panel and controller', 'Verify the semi-flexible panel model and “EFTE” spelling. Check cold open-circuit voltage, short-circuit current and input limits against both manuals.'],
      ['Outputs on hold', 'Confirm supported batteries, output priority, profiles, probe match, isolation, backfeed protection and all live ends. No common return is assumed.'],
    ],
    see: 'P1 D1 C2',
  },
  {
    id: 'E1', name: 'Starter and interlock', draw: starting,
    intro: 'Volvo Penta MD17D · 36 hp at 3,000 rpm · MS2 2.37:1 gearbox · straight 30 mm shaft.',
    notes: [
      ['Start request', 'The key enables a separate pushbutton and neutral interlock at the shift control. K2 operates solenoid Y1. Confirm logic and returns from the engine manual.'],
      ['Starboard helm', 'RP1 has 14 unassigned rockers. No rocker is allocated to a start or branch function. Validate crank protection and the single-pole starter arrangement.'],
    ],
    see: 'P1 E2 D2 C1 C2',
  },
  {
    id: 'E2', name: 'Gauges and senders', draw: instruments,
    intro: 'Seven helm instruments. Dotted paths show the quantity being measured, not pinouts or common references.',
    notes: [
      ['Electrical measurements', 'Verify the tachometer signal, voltmeter sense point and protected current-sensing method. No high-current feed through the ammeter is shown.'],
      ['Separate functions', 'Check fuel and oil senders against the gauges. T1 has a separate temperature alarm output. I7 receives rudder position from T2 aft.'],
    ],
    see: 'A1 E3 D2 C3',
  },
  {
    id: 'E3', name: 'Warnings and illumination', draw: warnings,
    intro: 'The charge lamp, oil lamp and audible alarm are independent functions. Lighting covers all seven gauges.',
    notes: [
      ['Audible warning', 'J11 is repeated to show two oil warning functions, not a splice. The oil and temperature signals must be reviewed for isolation, polarity and alarm behaviour.'],
      ['Lighting and excitation', 'Confirm LC against the alternator and K1. Verify the J09 lighting source, controls, branch protection and individual lamp returns.'],
    ],
    see: 'P2 E2 D2 C4',
  },
  {
    id: 'M1', name: 'Navigation and deck lights',
    intro: 'Six LED functions. DB + denotes a proposed protected distribution source; RH − denotes the house return review point.',
    notes: [
      ['Modes pending', 'Separate rungs identify loads, not legal light combinations. Verify visibility, operating modes, switching logic and applicable navigation rules.'],
      ['Control functions', 'SW01–06 do not allocate six rockers. Check switching and grouping before assigning any DB1 or optional DB2 ways. FU references are not slot numbers.'],
    ],
    see: 'P1 M2 D4 C5',
  },
  {
    id: 'M2', name: 'Work lights and wipers',
    intro: 'Cockpit, galley, engine room and under-roof lighting. Each wiper has its own two-position switch.',
    notes: [
      ['Paired lamps', 'W09 serves two engine room LEDs. W10 serves the port (A) and starboard (B) strips under the roof. Check the smaller tails and any extra protection at each split.'],
      ['Wipers', 'SW11 and SW12 represent the two separate switches. Verify park circuits, stall current, motor protection and any additional supply from the manuals.'],
    ],
    see: 'P1 M3 D4 C5 C6',
  },
  {
    id: 'M3', name: 'Horn and water pumps',
    intro: 'The horn load and relay control use separate route references. The illuminated pushbutton has its own lamp review.',
    notes: [
      ['Roof horn', 'PB1 is momentary. W14 represents the K3 coil; W13 shows its contact. Confirm relay, contact, suppression and lamp requirements before grouping feeds.'],
      ['Water service', 'MP1 supplies the galley and heads. MP2 provides seawater washdown for the aft shower. Review controls, pressure switching, inrush and duty.'],
    ],
    see: 'M4 D3 D5 C4 C6',
  },
  {
    id: 'M4', name: 'Bilge pumps and heating', draw: dedicatedServices,
    intro: 'Dedicated functions, not assumed to be switched distribution loads. Verify all feeds that could remain live.',
    notes: [
      ['Automatic pump', 'A direct battery supply via CP1 is described for BP2. Confirm the bank, protection, automatic operation and manual override. No unfused path is proposed.'],
      ['Two different heaters', 'HT1 has a listed direct house feed and inline fuse. Verify protection location and shutdown needs. WH1 stays off the circuit list. Shore power and inverter are unknown.'],
    ],
    see: 'P1 F1 D3 C2',
  },
  {
    id: 'F1', name: 'Fore cabin and heads',
    intro: 'Forward lighting and USB loads. The cabin heater panel is a separate control harness to midships.',
    notes: [
      ['Forward pairs', 'W18 includes two reading lamps with USB. W20 has port (A) and starboard (B) LED strips. W22 groups the heads ceiling lamp (A) and shelf LED strip (B) for review.'],
      ['Bow and bulkhead', 'L21 sits below the bow platform. Check wet-area fittings and both branch tails. CP2 on the fore cabin bulkhead is shown on M4, route H18.'],
    ],
    see: 'P1 M4 D5 C2 C7',
  },
  {
    id: 'A1', name: 'Aft cabin and deck',
    intro: 'Two lighting groups and a separate rudder signal. The seawater pump serving the aft shower is on M3.',
    notes: [
      ['Cabin loads', 'W24 is a proposed pair. Record each reader and USB maximum, branch length and any integral switching before deciding whether to share protection.'],
      ['Rudder position', 'T2 is listed at the rudder stock. J07 is the same signal shown at I7 on E2. Verify travel, calibration, cable type and reference; no hull return is implied.'],
    ],
    see: 'P1 M3 E2 D5 C3 C7',
  },
];

function plateBody(plate) {
  const body = plate.draw ? plate.draw() : branchDrawing(plate.id);
  const notes = plate.notes.map(([head, text]) => `<section><h3>${head}</h3><p>${text}</p></section>`).join('');
  return `${drawing(plate.id, body, plate.name + '. ' + plate.intro)}
    <div class="plate-notes">${notes}</div>
    <div class="connections">
      <div class="line-key">${[['feed', 'Positive'], ['back', 'Return'], ['signal', 'Signal'], ['hold', 'Pending']].map(
        ([mark, name]) => `<span>${keySymbol(mark)}${name}</span>`).join('')}</div>
      <div class="see">See ${refs(plate.see)}</div>
    </div>`;
}

function grid(headers, rows, cls) {
  return `<table class="${cls}"><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr>${row.map((cell, i) =>
      `<td data-label="${headers[i]}">${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function componentList(list) {
  return grid(['ID', 'Qty', 'Component', 'Sheet', 'Listed detail or open decision'],
    list.rows.map(([id, qty, name, see, detail]) =>
      [tag(id), escapeText(qty), escapeText(name), refs(see), escapeText(detail)]), 'parts') +
    `<p class="notice">Equipment is listed unless marked <strong>Plan</strong> or <strong>Option</strong>. All IDs are proposed. Check nameplates and manuals before selection.</p>`;
}

function branchList(rows) {
  return grid(['ID', 'Qty', 'Load', 'Control', 'Fuse ID', 'Route', 'Drawing', 'Cable list'],
    rows.map(b => [
      tag(branchRange(b)), b.symbol === 'pair' ? 2 : 1, escapeText(b.name), tag(b.control),
      tag(b.fuse), tag(b.tag), ref(b.sheet), ref(cablePage(b.tag)),
    ]), 'loads') +
    `<p class="notice">A/B identifies distinct loads. SW marks a control function, not an assigned rocker. K3 is one relay, shown as a contact and a coil. ${ref('D3', 'Other controls')}</p>`;
}

// Keep related routes together so existing sheet references survive ordinary edits.
const cableLists = [
  ['Banks and links', 'H01', 'H09'],
  ['Solar, start and services', 'H10', 'H19'],
  ['Instrument paths', 'J01', 'J08'],
  ['Alarms and lighting', 'J09', 'J14'],
  ['Lighting circuits', 'W01', 'W08'],
  ['Equipment circuits', 'W09', 'W16'],
  ['Cabin circuits', 'W17', 'W24'],
];

const allRoutes = routes.concat(branches.map(b => [
  b.tag, b.sheet, `DB / ${b.control} / ${branchRange(b)} / RH`, `${b.fuse} at DB take-off`, b.check,
]));

function cablePage(id) {
  const page = cableLists.findIndex(([, start, end]) => id >= start && id <= end);
  if (page === -1) throw new Error(`No cable sheet for ${id}`);
  return `C${page + 1}`;
}

function cableList(id) {
  const records = allRoutes.filter(([route]) => cablePage(route) === id);
  const rows = records.map(([route, sheet, path, protection, check]) => {
    const data = measurements[route] ?? {};
    const values = ['out', 'back', 'area', 'fuse'].map(k => data[k] == null ? '<span class="unknown">?</span>' : escapeText(data[k]));
    return [tag(route), refs(sheet), escapeText(path), escapeText(protection), ...values, escapeText(check)];
  });
  const group = records[0][0][0];
  const scope = {
    H: 'H identifies a functional route, not one wire. Record each segment, return and independently fed end separately on R1.',
    J: 'J denotes a signal, sense or auxiliary function. Verify harness pinouts, cable type and supply protection from the manuals.',
    W: 'DB is the distribution function on P1, not a box assignment. Review each split and protect every smaller conductor as required.',
  };
  return grid(['Tag', 'Sheet', 'Functional route', 'Protection review', 'Out m', 'Back m', 'mm²', 'Fuse A', 'Confirm before sizing'], rows, 'routes') +
    `<div class="register-note"><p>${scope[group]}</p>
    <p><strong>? = pending, including applicability.</strong> No fuse is implied in a return or signal line. Record the actual protection point, device and rating on ${ref('R1')}. Never infer length from the hull.</p></div>`;
}

function sizingRecord() {
  const steps = [
    ['Measure the route', 'Record the actual outgoing and return paths, including shared sections. Use the full loop, not twice the hull length. Identify the smallest tail at every split.'],
    ['Check voltage drop', 'Set the allowable drop from the equipment limits and applicable rules. Check ΔV = I × (R out + R back + R connections) at operating temperature and during starts.'],
    ['Review cable capacity', 'Check continuous, simultaneous and peak loads, duty, insulation, terminals, heat, bundling and moisture. Review both drop and derated current capacity.'],
    ['Review source protection', 'Identify every fault source, including backfeed. Confirm protection location, distance, DC voltage and interrupt ratings, trip curve and coordination with cable and inrush.'],
  ];
  return `<div class="sizing">${steps.map(([head, body]) =>
    `<section><h3>${head}</h3><p>${body}</p></section>`).join('')}</div>
    <div class="label-guide"><h3>Proposed conductor marks</h3>
      <p>${ref('F1', 'W17')} example: ${tag('W17.1+')} FU17 to SW17, ${tag('W17.2+')} SW17 to L17, ${tag('W17.3−')} L17 to RH.
      Repeat the mark at both ends. Add A or B for paired tails, e.g. ${tag('W18.A2+')}. Reserve H/J core numbers until interfaces are verified.</p></div>
    <div class="record"><h3>One copy per segment or protection point</h3>
      ${['Sheet / tag', 'From / to', 'Out / return (m)', 'Run / peak (A)', 'Drop limit / result (V)', 'Cable / area (mm²)',
        'Device / DC rating (A)', 'Location / source distance', 'Basis / review date'].map(name =>
        `<div><span>${name}</span><i></i></div>`).join('')}</div>`;
}

function survey() {
  const items = [
    ['Hull and layout', 'Resolve 7.60 m versus 8 m. Record the actual locations of banks, switches, protection, panels and returns.'],
    ['Battery details', 'Read all labels. Confirm B1 interlinks, B2 chemistry, dual MRBF arrangement, isolators and available fault-current data.'],
    ['Engine system', 'Obtain the MD17D diagram. Identify starter and alternator models, return and bonding design, D+ loads, K1 and S3.'],
    ['Helm and controls', 'List all 14 rocker positions, wiper modes, interlock, horn control, gauge models, sender types and alarm functions.'],
    ['Pumps and heating', 'Confirm BP1 type, BP2 bank, modes and panel. Identify HT1 feed, shutdown requirements, CP2 and the separate WH1 nameplate.'],
    ['Solar and other sources', 'Record PV1, RG1 and TS1 model data and both output roles. Establish whether any shore supply or inverter exists.'],
    ['Loads and runs', 'For each tag, record voltage, steady and peak current, duty, manual limits, actual out and back lengths, splits, heat and bundling.'],
    ['Design review', 'Reconcile DB capacity and switching. Request a qualified marine electrician’s review of sizing, isolation, protection and the test plan.'],
  ];
  return `<div class="survey-top"><span>Survey date</span><i></i><span>Area / sheet</span><i></i>
    <span class="screen">Ticks last until reload.</span></div>
    <div class="survey">${items.map(([title, detail]) => `<label>
      <input type="checkbox"><span><strong>${title}.</strong> ${detail}</span><i></i></label>`).join('')}</div>
    <p class="notice"><strong>Record observations only.</strong> Do not open live equipment or operate switches for this survey. Keep photos, serial numbers and field notes private.</p>`;
}

const sheets = [
  { id: 'G1', group: 'General', name: 'Whole-boat plan',
    intro: 'Swedish snipa · 3.20 m beam · 0.80 m draught · 1,800 kg listed · Area locator, not a scale drawing.', body: overview },
  { id: 'G2', group: 'General', name: 'Index and symbols',
    intro: 'The line styles below apply to detail drawings. G3 has its own key: all dashed routes on G3 are proposals.', body: drawingKey },
  { id: 'G3', group: 'General', name: 'Electrical overview',
    intro: 'Equipment as listed, not surveyed. Dashed routes link functions, not terminals. Each load symbol groups several branches.',
    body: () => electricalOverview() },
  ...plates.map(plate => ({
    ...plate, group: { P: 'Power', E: 'Engine and helm', M: 'Midships', F: 'Cabins', A: 'Cabins' }[plate.id[0]],
    body: () => plateBody(plate),
  })),
  ...equipment.map((list, i) => ({
    id: `D${i + 1}`, group: 'Component lists', name: list.name,
    intro: 'Component register. Quantities describe the reported equipment, not an order or an inspection result.',
    body: () => componentList(list),
  })),
  ...['Lighting and wipers', 'Horn, pumps and cabins'].map((name, i) => ({
    id: `D${i + 4}`, group: 'Component lists', name,
    intro: 'Listed branch loads with proposed control and protection references. No terminal or fuse-box way is assigned.',
    body: () => branchList(branches.slice(i * 12, i * 12 + 12)),
  })),
  ...cableLists.map(([name, start, end], i) => ({
    id: `C${i + 1}`, group: 'Cable and fuse lists', name,
    intro: `${start}–${end} · Proposed routes and protection review points. All unverified cable and fuse values remain open.`,
    body: () => cableList(`C${i + 1}`),
  })),
  { id: 'R1', group: 'Field records', name: 'Sizing and marking',
    intro: 'Review worksheet for a qualified marine electrician. No cable size, fuse or installation method is approved.', body: sizingRecord },
  { id: 'R2', group: 'Field records', name: 'Onboard checklist',
    intro: 'Take this sheet aboard. Record missing facts here and use a separate R1 sheet for each cable segment.', body: survey },
];
