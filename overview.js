// A route can appear at several pieces of equipment. The register owns its detail sheets.
const mapTopics = {
  PV1: ['PV1 · Solar panel', 'H10', 'Offgridtec V2 roof panel, 120 W and 18.8 V.'],
  RG1: ['RG1 · Solar controller', 'H10 H11 H12 H13', 'Sunwind Duo MPPT, 20 A. Neither output has a bank assignment.'],
  TS1: ['TS1 · Temperature probe', 'H13', 'Remote probe RTS300R47K3.81A.'],
  GEN: ['GEN · Alternator', 'H06 H07 J10', 'Two-pole alternator, 12 V and 70 A. Charge point and return unknown.'],
  helm: ['Helm instruments', 'J01 J02 J03 J04 J05 J06 J07 J08 J09 J10 J11 J12 J13', 'Seven gauges with lighting, warning lamps and an audible alarm.'],
  K2: ['K2 · Start controls', 'H14 H15', 'Key, start button, shift interlock and start relay.'],
  BP2: ['BP2 · Automatic bilge', 'H16', 'Automatic pump with manual override and a separate panel.'],
  B1: ['B1 · House bank', 'H01 H02', 'Two 12 V, 70 Ah lead-acid batteries. Internal links are not shown.'],
  K1: ['K1 · Split-charge relay', 'H07 H08', 'D+ controlled BSR. Its control and bank functions are separate.'],
  S3: ['S3 · Emergency link', 'H09', 'Separate emergency combine switch. No switching procedure is implied.'],
  B2: ['B2 · Start battery', 'H03 H04', 'One 12 V, 70 Ah lead-acid battery. AGM is unconfirmed.'],
  S2: ['S2 · Start isolator', 'H03', 'Start bank master switch. Source protection needs design review.'],
  ST: ['ST · Starter and solenoid', 'H15 H03 H04', 'Single-pole starter with solenoid Y1. The return path is unknown.'],
  HT1: ['HT1 · Cabin heater', 'H17 H18', 'Cabin heater with inline fuse. WH1 water heater is separate and unconnected.'],
  CP2: ['CP2 · Heater controls', 'H18', 'Cabin heater control panel on the fore cabin bulkhead.'],
  S1: ['FH / S1 · House feed', 'H01', 'Dual MRBF arrangement and house master switch. No specific fuse allocation.'],
  DB1: ['DB1 · Distribution', 'H01 H02', 'One 12-way blade fuse box. The 24 proposed groups exceed its capacity.'],
  DB2: ['DB2 · Optional panel', 'H05', 'Second 12-way box only if needed. Not assumed fitted.'],
};

// Title, functional proposal, facts for the owner, checks for the marine electrician.
// The key is the route tag (or tags for a group), not a physical wire or a pin.
const mapConnections = {
  H01: ['House supply', 'B1 feeds distribution through the dual MRBF arrangement and S1. No fuse ways are allocated.',
    'Bank layout and intended positions of the panel and master switch.',
    'Design bank links, source and feeder protection, isolation and panel capacity.'],
  H02: ['House return', 'RH collects house returns for B1 only. No hull, engine or start-bank bond is implied.',
    'Any existing return bar or battery monitor.',
    'Check the return network, monitoring, shared current and voltage drop.'],
  H03: ['Cranking supply', 'B2 supplies the starter via S2 and solenoid Y1. The protection arrangement is undecided.',
    'Start battery type and starter model.',
    'Design source protection and isolation for cranking duty and available fault current.'],
  H04: ['Starter return', 'The return stops at an unknown endpoint. A single-pole starter does not establish the bonding scheme.',
    'Availability of the engine wiring diagram and any isolation records.',
    'Establish the actual return, isolation and bonding before specifying conductors.'],
  H05: ['Optional feeder', 'Reserve a possible second fuse box. Its source is not assigned and no link to DB1 is assumed.',
    'Whether a second box is available and where it could fit.',
    'Check the way count, feeder origin, protection and isolation.'],
  H06: ['Alternator output', 'GEN has separate output and return functions. Neither destination is assigned.',
    'Alternator model and any existing charging diagram.',
    'Establish charge and return points, switching, backfeed and protection at all live ends.'],
  H07: ['D+ control', 'D+ provides the charging signal for K1. A direct coil connection is not assumed.',
    'BSR model and any existing interface.',
    'Check D+ loading, charge-lamp interaction, coil drive and suppression.'],
  H08: ['Split charging', 'K1 represents charge sharing between B1 and B2. No tap points or relay state are shown.',
    'Battery types and intended charging priorities.',
    'Verify relay compatibility, cable duty and protection against faults from either bank.'],
  H09: ['Emergency link', 'S3 represents a separate emergency function between banks, not a closed circuit or operating instruction.',
    'Switch model and whether this function is still wanted.',
    'Assess feasibility, isolation, switch duty and fault protection at both ends.'],
  H10: ['Solar input', 'PV1 supplies the RG1 solar input with a dedicated panel return. The output banks are a separate decision.',
    'Exact panel and controller models from their labels.',
    'Verify cold open-circuit voltage, short-circuit current, input limits and protection.'],
  H11: ['Solar output A', 'The first controller output has no assigned bank. A is a drawing reference, not a terminal.',
    'Which bank, if any, should output A serve?',
    'Verify the output role, battery profile, return arrangement and protection at both ends.'],
  H12: ['Solar output B', 'The second output has no assigned bank. Equal output capacity or a common return is not assumed.',
    'Should a second bank receive solar charging, and which one?',
    'Check the secondary output limit, battery compatibility, isolation and backfeed.'],
  H13: ['Temperature signal', 'TS1 provides battery temperature feedback to RG1, subject to compatibility.',
    'Probe model and intended sensing location.',
    'Verify the controller accepts this probe and check lead-length limits.'],
  H14: ['Start request', 'The key, start button and neutral interlock govern the K2 request. The control feed is not specified.',
    'Shift-control interlock and control panel models.',
    'Verify permissive logic, control supply protection, coil load and return.'],
  H15: ['Solenoid drive', 'K2 operates Y1. This control function is separate from the high-current cranking feed.',
    'Relay and starter model numbers.',
    'Check solenoid pull-in and hold currents, relay contacts, return and drive protection.'],
  H16: ['Automatic bilge', 'CP1 serves BP2 in automatic and manual modes. The dedicated protected battery source is unassigned.',
    'Which bank is intended to keep automatic pumping available?',
    'Check source protection, isolation boundaries, float logic, override and pump current.'],
  H17: ['Cabin heat', 'B1 supplies HT1 through its dedicated fuse FHt. The take-off and isolation side are not specified.',
    'Cabin heater model and the shutdown requirements in its manual.',
    'Review source coverage, inline fuse placement, start demand and cooling run-down.'],
  H18: ['Heater control', 'CP2 controls the cabin heater only. This signal is independent of the WH1 water heater.',
    'Panel model and harness route to the forward bulkhead.',
    'Check harness compatibility, control type and permitted lead length.'],
  'J08 J09': ['Helm feeds', 'The seven instruments and their lighting need supplies. Feed origins and returning conductors are unassigned.',
    'Preferred key and illumination behaviour.',
    'Review individual feeds, sensing references, lamp current and protection.'],
  J10: ['Charge indication', 'The charge lamp at the helm relates to GEN excitation. No splice into the K1 control is shown.',
    'Charge lamp and instrument panel type.',
    'Check excitation current, lamp specification and interaction with D+ control.'],
};

const mapLoads = [
  ['M1', 'Nav & deck lights', 'Group navigation and deck lighting for reference. The deck light remains a separate function.',
    'Light locations and desired helm controls.', 'Review required light combinations, visibility and protection of each branch.'],
  ['M2', 'Lights & wipers', 'Work lights and the two independently switched wipers share this drawing, not a single fuse.',
    'Motor models, park features and lighting controls.', 'Check stall and park feeds, LED tails and individual protection.'],
  ['M3', 'Horn & pumps', 'Group the horn load, relay control and two water pumps. They remain separate circuits.',
    'Pump models and horn button illumination.', 'Review motor inrush, relay duty, suppression and each branch fuse.'],
  ['F1', 'Fore cabin', 'Group the forward lighting and USB loads. RH is a proposed return, not a hull connection.',
    'Reading-light USB ratings and locations of local controls.', 'Check wet-area loads, cable runs, each split and smaller tails.'],
  ['A1', 'Aft cabin', 'Group the aft lights and USB readers. Rudder feedback J07 is a separate signal.',
    'Reading-light models and switch locations.', 'Check simultaneous USB demand, return drop and protection at splits.'],
];
for (const [id, name, ...review] of mapLoads) {
  const loads = partsOn(id);
  const tags = loads.map(b => b.tag).join(' ');
  mapTopics[id] = [`${id} · ${name}`, tags, `${loads.length} proposed branch groups. Fuse ways and switches are not assigned.`];
  mapConnections[tags] = [name, ...review];
}

function mapItem(key, x, y, w, h, body, related = '') {
  const [name, tags] = mapTopics[key];
  return `<g class="equipment" data-item="${key}" data-routes="${tags} ${related}"
      tabindex="0" role="button" aria-pressed="false" aria-label="Trace ${escapeText(name)}">
    ${rect(x, y, w, h, 'target')}${body}</g>`;
}

function routeRange(tags) {
  const ids = tags.split(' ');
  return ids.length > 3 ? `${ids[0]}–${ids.at(-1)}` : ids.join(' · ');
}

function mapWire(tags, body) {
  const title = `${routeRange(tags)} · ${mapConnections[tags][0]}`;
  return `<g class="connection" data-wire="${tags}" data-routes="${tags}" role="button"
      tabindex="0" aria-pressed="false" aria-label="Trace ${escapeText(title)}">
    ${body}</g>`;
}

// A continuous transparent stroke catches hits between the printed dashes.
function proposal(d, role = 'feed') {
  return line(d, 'hit') + line(d, `proposal ${role}`);
}

function unknownEnd(x, y) {
  return ring(x, y, 4.3, 'white unknown-end');
}

// Pictorial shapes have no terminal numbering. Wire ends identify functions, not physical posts.
function solarPanel() {
  const cells = Array.from({ length: 24 }, (_, i) => part(8 + (i % 6) * 18, 7 + Math.floor(i / 6) * 15,
    line('M0 3L3 0H13L16 3V10L13 13H3L0 10Z', 'solid') + line('M8 1V12', 'glint'))).join('');
  return rect(0, 0, 122, 72, 'metal') + rect(4, 3, 114, 66, 'white fine') + cells +
    line('M0 72L5 76H127V4L122 0V72Z', 'shadow fine');
}

function solarRegulator() {
  const fins = Array.from({ length: 7 }, (_, i) => line(`M0 ${8 + i * 9}h104`, 'bold')).join('');
  return fins + rect(8, 0, 88, 72, 'metal') + rect(14, 5, 76, 47, 'white fine') +
    rect(21, 13, 41, 21, 'solid') + line('M28 23H55M28 28H42', 'glint') +
    ring(76, 24, 7, 'shadow') + line('M75 20L79 24', 'glint') +
    [26, 39, 52].map(x => ring(x, 43, 2, 'solid')).join('') +
    Array.from({ length: 6 }, (_, i) => part(22 + i * 12, 63,
      rect(-5, -6, 10, 12, 'white fine') + ring(0, 0, 2.5, 'fine'))).join('');
}

function alternator() {
  const slots = Array.from({ length: 10 }, (_, i) =>
    `<g transform="rotate(${i * 36})">${line('M-4 -24L-2 -17H3L5 -24Z', 'solid fine')}</g>`).join('');
  return line('M-15 -27V-36H4V-28M-17 24L-23 35H-6L0 28M29 21L38 32H53V21', 'metal') +
    line('M0 -28H43Q63 -27 63 0T43 28H0Z', 'metal') +
    line('M11 -24H51M17 23H51M37 -28V28M48 -20V20M54 -14V14', 'fine') +
    ring(0, 0, 30, 'white') + slots + ring(0, 0, 15, 'shadow') + ring(0, 0, 11) +
    line('M-6 0L-3 -5H3L6 0L3 5H-3Z', 'solid');
}

function gaugePanel() {
  const dial = (x, r, angle) => part(x, 27, ring(0, 0, r, 'solid') + ring(0, 0, r - 3) +
    `<g transform="rotate(${angle})">${line(`M0 3V${5 - r}`, 'bold')}</g>` + ring(0, 0, 2, 'solid'));
  return line('M0 54V12L12 0H118L130 12V54Z', 'metal') +
    dial(28, 20, 38) + dial(73, 16, -39) + dial(108, 12, 18) +
    line('M14 26L17 27M19 16L21 19M28 12V15M40 26L43 25', 'fine') +
    ring(65, 48, 2, 'solid') + ring(79, 48, 2, 'solid') + line('M94 46H120', 'bold');
}

function relayCase(id) {
  return rect(-22, -19, 44, 34, 'metal') + line('M-22 -19L-16 -25H17L22 -19Z', 'white') +
    line('M-15 15V24M-5 15V24M6 15V24M15 15V24', 'bold') +
    label(0, 4, id, 'heavy');
}

function rotary() {
  return rect(-23, -23, 46, 46, 'metal') +
    ring(0, 0, 19) + ring(0, 0, 14, 'shadow') +
    line('M-5 4L9 -15L17 -9L4 9Z', 'solid') +
    line('M5 -1L11 -9', 'glint') + ring(-17, -17, 2, 'fine') + ring(17, 17, 2, 'fine');
}

function batteryCase(id, positiveRight = false) {
  const post = x => part(x, 0, rect(-8, -15, 16, 14, 'metal') +
    rect(-11, -6, 22, 6, 'shadow fine') + line('M-5 -15V-7M-7 -10H7', 'fine'));
  return post(17) + post(89) +
    line('M1 9H105V69L101 73H5L1 69Z', 'metal') +
    line('M4 63H102M9 19V60M97 19V60', 'fine') + rect(-2, 0, 110, 13, 'solid') +
    line('M1 4H104M30 8H76', 'glint') + rect(25, 19, 56, 41, 'white fine') +
    label(53, 36, id, 'heavy') + label(53, 55, '70 Ah', 'small') +
    label(17, 31, positiveRight ? '−' : '+', 'heavy') + label(89, 31, positiveRight ? '+' : '−', 'heavy');
}

function starter() {
  return rect(45, 1, 51, 21, 'metal') + rect(38, 6, 8, 11, 'solid') +
    rect(55, 22, 19, 5, 'shadow') + line('M76 2V20M80 2V20', 'fine') +
    line('M0 42H14L36 27H103Q115 27 115 51T103 75H36L14 59H0Z', 'metal') +
    rect(35, 24, 9, 54, 'white') + rect(94, 27, 8, 48, 'shadow') +
    line('M4 43V59M10 43V59M17 41V62M46 32H93M46 69H93M106 35V68', 'fine') +
    line('M30 22H45M30 80H45M59 46H78M59 52H78M59 58H78', 'bold');
}

function fusePanel(optional = false) {
  const slots = Array.from({ length: 12 }, (_, i) => part(12 + (i % 6) * 18, 9 + Math.floor(i / 6) * 20,
    rect(0, 0, 12, 15, optional ? 'fine white' : 'solid') +
    (optional ? '' : line('M3 4V10H9V4', 'glint')))).join('');
  return rect(0, 0, 126, 53, optional ? 'fine white' : 'metal') + slots +
    (optional ? '' : ring(6, 26, 2.5) + ring(120, 26, 2.5));
}

function mainFuses() {
  const link = x => part(x, 0, rect(-10, -13, 20, 26, 'solid') +
    ring(0, -5, 4, 'white fine') + line('M-5 6H5', 'glint'));
  return rect(-32, -18, 64, 36, 'metal') + link(-15) + link(15);
}

function bilgePump() {
  return line('M-23 23V-1Q-23 -22 0 -22T23 -1V23Z', 'metal') +
    line('M8 0V-14H21V-30H31V0Z', 'white') + line('M18 -29H34M18 -24H34', 'bold') +
    rect(-28, 13, 56, 13, 'solid') + line('M-19 16V23M-10 16V23M0 16V23M10 16V23M19 16V23', 'glint') +
    line('M-17 -10H3M-17 -4H3', 'fine');
}

function heater() {
  return rect(-46, -14, 92, 28, 'solid') + line('M-39 18V-18L-32 -24H31L39 -18V18Z', 'metal') +
    rect(-29, -14, 58, 24, 'white fine') + line('M-23 -8H23M-23 -2H23M-23 4H23', 'bold') +
    line('M-34 19V24H-19V19M19 19V24H34V19', 'solid');
}

function loadPicture(id) {
  switch (id) {
    case 'M1':
      return [-21, 21].map(x => part(x, 0, rect(-15, -14, 30, 30, 'metal') +
        line('M-19 -14L-11 -22H11L19 -14ZM-18 16H18V22H-18Z', 'solid') +
        line('M-14 -6H14M-14 1H14M-14 8H14', 'fine') + rect(-10, -13, 6, 27, 'white fine'))).join('');
    case 'M2':
      return line('M-42 17L-34 -23H35L43 17Z', 'metal') +
        line('M-35 11L-29 -17H29L35 11Z', 'white fine') +
        line('M-22 19L8 -4M-3 -18L21 6M-22 -8L-13 -16M-22 -2L-8 -16', 'bold') + ring(-22, 19, 3, 'solid');
    case 'M3':
      return line('M-40 -6H-21L9 -22V12L-21 -2H-40Z', 'metal') + line('M8 -24V14M-34 -8V2', 'bold') +
        rect(-8, 11, 48, 14, 'metal') + ring(24, 18, 9) + ring(24, 18, 3, 'solid') +
        line('M-3 10V26M36 10V26M17 9V0H36', 'bold');
    case 'F1':
      return line('M-39 22H-14L-18 16H-36ZM-28 16V-1L-5 -18', 'solid') +
        ring(-28, -1, 3.5) + line('M-7 -16Q4 -30 18 -15L-2 4Q-16 -5 -7 -16Z', 'metal') +
        line('M-4 5L19 -17M11 -6L17 0M5 2L8 9', 'bold') +
        rect(20, 6, 20, 17, 'white') + rect(24, 12, 12, 5, 'solid fine');
    case 'A1':
      return line('M-35 -9Q-27 20 0 20Q27 20 35 -9Z', 'metal') +
        rect(-40, -17, 80, 10, 'solid') + line('M-25 -3Q-17 10 -4 12M-21 20L-26 25M21 20L26 25', 'fine');
  }
}

function sourceRow() {
  return mapItem('PV1', 16, 2, 140, 107,
    label(88, 19, 'PV1   Solar · P3', 'heavy') + part(25, 32, solarPanel())) +
    mapItem('RG1', 233, 2, 110, 106,
      label(289, 19, 'RG1   MPPT · P3', 'heavy') + part(236, 34, solarRegulator())) +
    mapWire('H10', proposal('M152 54H244') + proposal('M152 88H244', 'back') +
      label(195, 43, 'H10   +', 'small heavy') + label(195, 81, '−', 'heavy')) +
    mapWire('H11', proposal('M332 54H410') + unknownEnd(410, 54) +
      label(374, 43, 'H11   +', 'small heavy') + left(422, 59, 'Bank ?', 'small heavy')) +
    mapWire('H12', proposal('M332 92H410') + unknownEnd(410, 92) +
      label(374, 81, 'H12   +', 'small heavy') + left(422, 97, 'Bank ?', 'small heavy')) +
    mapItem('TS1', 100, 110, 78, 25, rect(152, 118, 26, 8, 'metal') + right(143, 127, 'TS1', 'small')) +
    mapWire('H13', proposal('M178 122H284V106', 'signal') + label(212, 114, 'H13   S', 'small heavy')) +
    mapItem('GEN', 491, 2, 116, 103,
      label(552, 19, 'GEN   Alternator · P2', 'heavy') + part(538, 67, alternator())) +
    mapWire('H06', proposal('M598 43H666') + proposal('M599 77H666', 'back') +
      unknownEnd(666, 43) + unknownEnd(666, 77) + label(682, 19, 'H06', 'small heavy') +
      left(677, 48, '+ Charge ?', 'small heavy') + left(677, 82, '− Return ?', 'small heavy')) +
    mapItem('helm', 761, 2, 148, 88,
      label(835, 19, 'Helm · E2 / E3', 'heavy') + part(770, 34, gaugePanel())) +
    mapWire('J10', proposal('M586 95V119H803V88', 'signal') + label(689, 110, 'J10   S   Charge lamp', 'small heavy')) +
    mapWire('J08 J09', proposal('M865 88V131') + unknownEnd(865, 131) +
      left(880, 113, 'J08 / 09   +', 'small heavy') + left(880, 136, 'Feeds ?', 'small heavy')) +
    mapItem('K2', 924, 2, 144, 104,
      label(996, 19, 'Start · E1', 'heavy') + ring(944, 59, 15, 'metal') +
      ring(944, 59, 8) + line('M939 55L949 63L940 82L932 77Z', 'solid') + part(1033, 60, relayCase('K2'))) +
    mapWire('H14', proposal('M959 60H1011', 'signal') + label(984, 48, 'H14 S', 'small heavy')) +
    mapWire('H15', proposal('M1033 83V165', 'signal') + right(1016, 124, 'H15 S', 'small heavy'));
}

function bankRow() {
  return mapItem('BP2', 10, 134, 167, 98,
      label(96, 153, 'BP2   Bilge · M4', 'heavy') + part(39, 202, bilgePump()) +
      rect(126, 174, 48, 55, 'metal') + label(150, 193, 'CP1', 'small heavy') +
      rect(141, 200, 18, 20, 'solid') + line('M144 206H156', 'glint')) +
    mapWire('H16', proposal('M70 202H126M150 229V248H112') + unknownEnd(112, 248) +
      label(98, 190, 'H16 +', 'small heavy') + right(100, 253, 'Bank ?', 'small heavy')) +
    mapItem('B1', 189, 137, 264, 130,
      label(320, 153, 'B1   House bank · P1', 'heavy') + rect(189, 163, 264, 104, 'bank-frame') +
      part(199, 186, batteryCase('B1a', true)) + part(336, 186, batteryCase('B1b')), 'H08 H09 H17') +
    mapItem('K1', 521, 158, 62, 65, part(552, 186, relayCase('K1')) + label(552, 224, 'Split relay · P2', 'small heavy')) +
    mapItem('S3', 521, 230, 62, 68, part(552, 256, rotary()) + label(552, 298, 'S3   Emergency · P2', 'small heavy')) +
    mapItem('B2', 659, 137, 126, 130,
      label(722, 153, 'B2   Start · P1', 'heavy') + rect(659, 163, 126, 104, 'bank-frame') +
      part(669, 186, batteryCase('B2', true)), 'H08 H09') +
    mapWire('H07', proposal('M552 94V161', 'signal') +
      right(537, 131, 'H07   S', 'small heavy') + left(563, 147, 'D+', 'small heavy')) +
    mapWire('H08', proposal('M453 186H530M574 186H659') +
      label(490, 175, 'H08 +', 'small heavy') + label(616, 175, '+', 'heavy')) +
    mapWire('H09', proposal('M453 256H529M575 256H659') +
      label(490, 245, 'H09 +', 'small heavy') + label(616, 245, '+', 'heavy')) +
    mapItem('S2', 835, 143, 70, 89, part(870, 174, rotary()) + label(870, 219, 'S2 · P1', 'small heavy')) +
    mapItem('ST', 944, 165, 129, 106, part(950, 164, starter()) + label(1007, 265, 'Y1 / ST · E1', 'heavy')) +
    mapWire('H03', proposal('M785 174H847M893 174H988') + label(935, 162, 'H03 +', 'small heavy')) +
    mapWire('H04', proposal('M984 239H843', 'back') + unknownEnd(843, 239) +
      label(862, 263, 'H04   − Return ?', 'small heavy'));
}

const distributionBar = y => rect(107, y - 9, 932, 18, 'solid') + rect(112, y - 5, 922, 10, 'metal fine');

function distributionRow() {
  return mapWire('H02', proposal('M216 267V282H18V550H108', 'back') +
      label(52, 274, 'H02  −', 'small heavy') + distributionBar(550) + label(62, 535, 'RH −', 'heavy')) +
    mapItem('HT1', 31, 291, 104, 78, part(82, 345, heater()) + left(33, 309, 'HT1   Cabin heat · M4', 'small heavy')) +
    mapItem('CP2', 302, 314, 58, 58, rect(307, 320, 48, 49, 'metal') +
      rect(315, 327, 32, 12, 'solid') + label(331, 360, 'CP2', 'small heavy')) +
    mapWire('H17', proposal('M286 267V345H128') + label(243, 333, 'H17 +', 'small heavy') +
      rect(157, 337, 51, 16, 'white') + rect(168, 337, 29, 16, 'solid') + label(182, 326, 'FHt', 'small heavy')) +
    mapWire('H18', proposal('M106 363V378H331V369', 'signal') + label(220, 370, 'H18   S', 'small heavy')) +
    mapItem('S1', 406, 301, 170, 85, part(439, 345, mainFuses()) + label(439, 314, 'FH   MRBF', 'small heavy') +
      part(552, 345, rotary()) + label(552, 383, 'S1 · P1', 'small heavy')) +
    mapItem('DB1', 664, 268, 160, 85, label(743, 287, 'DB1   12 ways · P1', 'heavy') +
      part(680, 297, fusePanel())) +
    mapWire('H01', proposal('M382 267V345H407M471 345H529M575 345H680M743 350V389') +
      label(626, 332, 'H01 +', 'small heavy') + distributionBar(398) + label(62, 403, 'DB +', 'heavy') +
      left(758, 376, 'Groups, not slots', 'sub')) +
    mapItem('DB2', 907, 270, 155, 94, label(983, 287, 'DB2   Option · P1', 'heavy') +
      part(920, 297, fusePanel(true))) +
    mapWire('H05', proposal('M853 324H920') + unknownEnd(853, 324) +
      label(884, 312, 'H05 +', 'small heavy') + label(862, 348, 'Source ?', 'small heavy'));
}

function branchGroups() {
  return mapLoads.map(([id, name], i) => {
    const x = 180 + i * 189;
    const parts = partsOn(id);
    const range = `${parts[0].tag}–${parts.at(-1).tag.slice(1)}`;
    const route = rect(-64, 417, 12, 25, 'white') +
      proposal('M-58 398V462H-17') + proposal('M17 462H82V550', 'back') +
      ring(-58, 398, 4) + ring(82, 550, 4) + label(-40, 432, '+', 'heavy') +
      label(65, 484, '−', 'heavy') + label(0, 529, range, 'small');
    return part(x, 0, mapWire(mapTopics[id][1], route) +
      mapItem(id, -44, 436, 88, 73, part(0, 462, loadPicture(id)) +
        label(0, 507, `${name} · ${id}`, 'small heavy')));
  }).join('');
}

function electricalDrawing() {
  return `<svg class="diagram electrical" viewBox="0 0 1080 570" role="group" aria-labelledby="g3-title g3-desc">
    <title id="g3-title">Knobben Starke · Electrical overview</title>
    <desc id="g3-desc">Solar and engine systems above the two house batteries and one start battery.
      Dashes show proposals, plus and minus distinguish supply and return, S means signal.
      Open circles with a question mark indicate unknown endpoints. Select equipment or a route for details.</desc>
    ${sourceRow()}${bankRow()}${distributionRow()}${branchGroups()}
  </svg>`;
}

function electricalOverview() {
  const equipment = Object.entries(mapTopics).map(([key, [name]]) =>
    `<option value="${key}">${escapeText(name)}</option>`).join('');
  const connections = Object.entries(mapConnections).map(([tags, [name]]) =>
    `<option value="${tags}">${routeRange(tags)} · ${escapeText(name)}</option>`).join('');
  return `<div class="map-tools screen">
      <select id="trace-item" aria-label="Trace a connection or equipment">
        <option value="">All routes and equipment</option>
        <optgroup label="Connections">${connections}</optgroup>
        <optgroup label="Equipment and loads">${equipment}</optgroup>
      </select>
      <div id="trace-note" role="status"></div>
      <nav id="trace-links" aria-label="Detail sheets for this selection"></nav>
      <button type="button" id="trace-reset">Reset</button>
      <div id="trace-checks" aria-live="polite" aria-atomic="true"></div>
    </div>
    <div class="plot" tabindex="0" role="region" aria-label="Interactive overview. Scroll sideways when enlarged.">
      ${electricalDrawing()}
    </div>
    <div class="map-key">
      <span><svg class="diagram" aria-hidden="true" viewBox="0 0 57 18">${line('M1 9H56', 'proposal')}</svg>Proposed route</span>
      <span><b>+</b> Supply</span><span><b>−</b> Return</span><span><b>S</b> Signal / control</span>
      <span><svg class="diagram" aria-hidden="true" viewBox="0 0 57 18">${line('M1 9H33', 'proposal') +
        unknownEnd(33, 9) + label(48, 15, '?', 'heavy')}</svg>Unknown endpoint</span>
      <span>WH1 unconnected · ${ref('M4')}</span>
      <p><strong>Marine electrician:</strong> review cable sizes and source protection, including the B2 starter feed and both ends of the bank links.</p>
    </div>`;
}

function centreMapItem() {
  const plot = byId('G3').querySelector('.plot.enlarged');
  const item = plot?.querySelector('[aria-pressed="true"]');
  if (!item) return;
  // The full-width busbar would centre a house route far from its feeder.
  const target = item.getBoundingClientRect().width > plot.clientWidth ? item.querySelector('.proposal') : item;
  (target || item).scrollIntoView({ block: 'center', inline: 'center' });
}

function enableOverview() {
  const map = byId('G3').querySelector('.electrical');
  const picker = byId('trace-item');
  const reset = byId('trace-reset');
  const links = byId('trace-links');
  const note = byId('trace-note');
  const checks = byId('trace-checks');
  const routesBox = byId('trace-routes');
  const choice = node => node.dataset.wire || node.dataset.item;
  function select(key) {
    picker.value = key;
    reset.disabled = !key;
    const topic = mapTopics[key];
    const tags = key ? (topic ? topic[1] : key).split(' ') : [];
    const path = tags[0]?.startsWith('W') ? [...tags, 'H01', 'H02'] : tags;
    map.classList.toggle('tracing', !!key);
    for (const node of map.querySelectorAll('[data-routes]')) {
      const match = node.dataset.routes.split(' ').some(id => path.includes(id));
      node.classList.toggle('traced', match);
      node.setAttribute('aria-pressed', String(choice(node) === key));
    }
    checks.replaceChildren();
    if (!key) {
      note.textContent = 'Select a dashed line to see the proposal and checks. Use Enlarge drawing for easier selection.';
      links.replaceChildren();
      routesBox.replaceChildren();
      if (map.closest('.enlarged')) {
        scaleDrawing(false);
        window.scrollTo(0, 0);
      }
      return;
    }
    const records = tags.map(id => allRoutes.find(([tag]) => tag === id));
    const details = new Set(records.flatMap(([, ids]) => ids.split(' ')));
    if (topic) {
      const status = key === 'DB2' ? 'Optional' : tags[0].startsWith('W') ? 'Grouped loads' : 'Listed';
      note.innerHTML = `<strong>${status}</strong> ${escapeText(topic[2])} <b>${routeRange(topic[1])}</b>`;
    } else {
      const [, proposal, owner, electrician] = mapConnections[key];
      const status = map.querySelector('[aria-pressed="true"] .unknown-end') ? 'Open endpoint' : 'Proposed';
      note.innerHTML = `<strong>${status}</strong> ${escapeText(proposal)}`;
      checks.innerHTML = `<p><strong>Owner to confirm:</strong> ${escapeText(owner)}</p>
        <p><strong>Marine electrician:</strong> ${escapeText(electrician)}</p>`;
    }
    links.innerHTML = [...details].map(id =>
      `<a href="#${id}" aria-label="Open ${id}: ${escapeText(sheets.find(s => s.id === id).name)}">Open ${id}</a>`).join('');
    routesBox.innerHTML = traces('G3', records);
    centreMapItem();
  }
  function clear() {
    select('');
    picker.focus({ preventScroll: true });
  }
  function activate(item) {
    const key = choice(item);
    select(picker.value === key ? '' : key);
  }
  picker.addEventListener('change', () => select(picker.value));
  reset.addEventListener('click', clear);
  map.addEventListener('click', event => {
    const item = event.target.closest('[data-routes]');
    if (item) activate(item);
  });
  map.addEventListener('keydown', event => {
    const item = event.target.closest('[data-routes]');
    if (item && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      activate(item);
      (links.firstElementChild || picker).focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.value && byId('G3').classList.contains('active') &&
        !byId('index').classList.contains('expanded') && event.target !== byId('query')) clear();
  });
  select('');
}
