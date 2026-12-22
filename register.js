// Revision for the whole set. References are stable; never renumber old tags to close a gap.
const revision = 'A + G3 review';

// Approved survey values, by route. Omitted fields stay visibly pending.
// Keys: out (m), back (m), area (mm²), fuse (A). Use separate records for unequal legs.
const measurements = {};

// Route tag, drawing, functional path, protection review point, missing evidence.
// These are route groups, not a claim that each group is a single cable or fuse.
const routes = [
  ['H01', 'P1', 'B1 / FH / S1 to DB1', 'B1 sources + feeder take-off', 'MRBF allocation, bank links and feeder duty'],
  ['H02', 'P1', 'RH return collection to B1−', 'Review with each feed', 'Return layout, load sum and monitoring'],
  ['H03', 'P1 E1', 'B2 / S2 / Y1 to ST', 'B2 source: decision on hold', 'Crank and stall current, duty and fault study'],
  ['H04', 'P1 E1', 'ST return to B2−: open', 'Engine design review', 'Single-pole path, isolation and bonding'],
  ['H05', 'P1', 'Optional supply to DB2', 'Origin of new feeder', 'Need, source, capacity and isolation'],
  ['H06', 'P2', 'GEN to charge point unknown', 'All live ends incl. battery', 'Output and return, switching and backfeed'],
  ['H07', 'P2', 'GEN D+ function to K1', 'Excitation / control source', 'D+ loading, interface, coil and suppression'],
  ['H08', 'P2', 'K1 split-charge link', 'Both bank ends', 'Tap points, contact duty and fault sources'],
  ['H09', 'P2', 'S3 emergency link: open', 'Both bank ends', 'Fault current, isolation and switch duty'],

  ['H10', 'P3', 'PV1 to RG1 input', 'Array + controller review', 'Cold Voc, Isc, limits and disconnection'],
  ['H11', 'P3', 'RG1 output A to bank unknown', 'Battery end + RG1 review', 'Output role, current and charge profile'],
  ['H12', 'P3', 'RG1 output B to bank unknown', 'Battery end + RG1 review', 'Output role, current and charge profile'],
  ['H13', 'P3', 'TS1 to RG1 sensor input', 'Controller specification', 'Supported probe, location and lead length'],
  ['H14', 'E1', 'S4 / S5 / S6 to K2 coil', 'Control supply origin', 'Neutral logic, coil current and return'],
  ['H15', 'E1', 'K2 contact to Y1 solenoid', 'Drive supply origin', 'Pull-in, hold current and return'],
  ['H16', 'M4', 'Bank unknown / CP1 to BP2', 'Chosen battery + branches', 'Always-live feed, modes and pump data'],
  ['H17', 'M4', 'B1 / FHt to HT1', 'B1 end + inline fuse review', 'Start peak, run-down and isolation side'],
  ['H18', 'M4', 'CP2 to HT1 control', 'Heater specification', 'Panel harness, length and control type'],
  ['H19', 'M4', 'BP1 manual duty: type open', 'If electric: supply origin', 'Hand or electric, controls and stall duty'],

  ['J01', 'E2', 'Speed source unknown to I1', 'Source / instrument loom', 'Pulse source and calibration'],
  ['J02', 'E2', 'Voltage sense point to I2', 'Each live sense take-off', 'Bank selection, sense protection and return'],
  ['J03', 'E2', 'Current sensing to I3', 'Sensor / instrument loom', 'Meter model, sensing method and range'],
  ['J04', 'E2', 'Oil pressure signal to I4', 'Sender / instrument loom', 'Sender match, range and reference'],
  ['J05', 'E2', 'T1 gauge output to I5', 'Sender / instrument loom', 'Gauge curve and reference'],
  ['J06', 'E2', 'Fuel level signal to I6', 'Sender / instrument loom', 'Sender type and tank-area constraints'],
  ['J07', 'E2 A1', 'T2 at rudder stock to I7', 'Sender / instrument loom', 'Travel, calibration and return type'],
  ['J08', 'E2', 'Instrument supply and returns', 'Supply origin + fan-out', 'Power needs and key logic per gauge'],

  ['J09', 'E3', 'Illumination of I1 to I7', 'Light feed + fan-out', 'Total current, controls and separate returns'],
  ['J10', 'E3 P2', 'GEN excitation / LC function', 'Excitation supply origin', 'Lamp type, D+ load and K1 interaction'],
  ['J11', 'E3', 'Oil warning to LO and alarm logic', 'Warning supply origin', 'Warning contact, polarity and isolation'],
  ['J12', 'E3', 'T1 alarm output to alarm logic', 'Warning supply origin', 'Alarm contact, threshold and isolation'],
  ['J13', 'E3', 'Alarm logic to BZ1', 'Sounder supply origin', 'Logic, drive rating and return'],
  ['J14', 'M3', 'PB1 lamp function', 'Lamp supply origin', 'Illumination mode and return'],
];

// Tag, sheet, load ID, description, symbol, control function, design check.
// "pair" denotes two parallel loads proposed for review, not an installed splice.
const branches = [
  ['W01', 'M1', 'L01', 'Masthead LED', 'lamp', 'SW01', 'Navigation modes and visibility'],
  ['W02', 'M1', 'L02', 'Starboard LED', 'lamp', 'SW02', 'Sidelight control and modes'],
  ['W03', 'M1', 'L03', 'Port LED', 'lamp', 'SW03', 'Sidelight control and modes'],
  ['W04', 'M1', 'L04', 'Stern LED', 'lamp', 'SW04', 'Navigation modes and visibility'],
  ['W05', 'M1', 'L05', 'Anchor LED', 'lamp', 'SW05', 'Anchor mode and interlocks'],
  ['W06', 'M1', 'L06', 'Deck LED', 'lamp', 'SW06', 'Independent work-light control'],

  ['W07', 'M2', 'L07', 'Cockpit overhead LED', 'lamp', 'SW07', 'Control point and duty'],
  ['W08', 'M2', 'L08', 'Galley LED', 'lamp', 'SW08', 'Control point and duty'],
  ['W09', 'M2', 'L09', 'Engine room LEDs', 'pair', 'SW09', 'Heat, environment and both tails'],
  ['W10', 'M2', 'L10', 'Roof LED strips, P / S', 'pair', 'SW10', 'Strip length and drivers'],
  ['W11', 'M2', 'MW1', 'Wiper 1', 'motor', 'SW11', 'Own two-position switch; park and stall'],
  ['W12', 'M2', 'MW2', 'Wiper 2', 'motor', 'SW12', 'Own two-position switch; park and stall'],

  ['W13', 'M3', 'HN1', 'Roof horn', 'horn', 'K3', 'Relay contacts and horn peak'],
  ['W14', 'M3', 'K3', 'Horn relay coil', 'coil', 'PB1', 'Momentary button; coil and suppression'],
  ['W15', 'M3', 'MP1', 'Fresh water pressure pump', 'motor', 'SW15', 'Pressure control, stall and duty'],
  ['W16', 'M3', 'MP2', 'Seawater washdown pump', 'motor', 'SW16', 'Start, stall and aft shower duty'],

  ['W17', 'F1', 'L17', 'Cabin overhead LED', 'lamp', 'SW17', 'Local or helm control'],
  ['W18', 'F1', 'L18', 'Reading lights with USB', 'pair', 'SW18', 'Combined USB and lamp maximum'],
  ['W19', 'F1', 'L19', 'Chart lamp', 'lamp', 'SW19', 'Rated voltage and local control'],
  ['W20', 'F1', 'L20', 'Under-shelf strips, P / S', 'pair', 'SW20', 'Strip length and drivers'],
  ['W21', 'F1', 'L21', 'Bow platform spotlight', 'lamp', 'SW21', 'LED under platform; exposure'],
  ['W22', 'F1', 'L22', 'Heads ceiling / shelf strip', 'pair', 'SW22', 'Separate controls, moisture and tails'],

  ['W23', 'A1', 'L23', 'Cabin overhead LED', 'lamp', 'SW23', 'Local or helm control'],
  ['W24', 'A1', 'L24', 'Reading lights with USB', 'pair', 'SW24', 'Combined USB and lamp maximum'],
].map(([tag, sheet, load, name, symbol, control, check]) => ({
  tag, sheet, load, name, symbol, control, check, fuse: `FU${tag.slice(1)}`,
}));

// Component ID, quantity, description, drawing, listed facts or explicit proposal.
const equipment = [
  {
    name: 'Banks and charging',
    rows: [
      ['B1a / B1b', '2', 'House bank B1', 'P1', 'Each 12 V, 70 Ah lead-acid. Links not specified.'],
      ['B2', '1', 'Start battery', 'P1', '12 V, 70 Ah lead-acid. AGM not confirmed.'],
      ['FH', '1 set', 'Dual MRBF main fusing', 'P1', 'House bank. Number of protected paths unresolved.'],
      ['S1 / S2', '2', 'Bank master switches', 'P1', 'One per bank. Ratings and isolation boundaries pending.'],
      ['S3', '1', 'Emergency combine switch', 'P2', 'Separate from K1. Connection design on hold.'],
      ['DB1', '1', '12-way blade fuse box', 'P1', 'Branch assignments, common feed and rating pending.'],
      ['DB2', 'Option', 'Second 12-way box', 'P1', 'Up to 24 ways total. Not assumed fitted.'],
      ['RH', 'Plan', 'House return collection', 'P1', 'Proposed function only. No bonding implied.'],
      ['GEN', '1', 'Two-pole alternator', 'P2', '12 V, 70 A. Independent verification of return essential.'],
      ['K1', '1', 'BSR split-charge relay', 'P2', 'D+ control described. Compatibility not established.'],
      ['PV1', '1', 'Offgridtec V2 roof panel', 'P3', 'Semi-flexible, 120 W, 18.8 V. Verify “EFTE” and model.'],
      ['RG1', '1', 'Sunwind Duo MPPT', 'P3', 'Dual solar controller, 20 A. Check both output limits.'],
      ['TS1', '1', 'Remote temperature probe', 'P3', 'RTS300R47K3.81A. Match to actual controller.'],
    ],
  },
  {
    name: 'Engine and helm',
    rows: [
      ['ST / Y1', '1 set', 'Single-pole starter and solenoid', 'E1', 'Engine return, terminal scheme and current pending.'],
      ['S4 / S5', '2', 'On/off key and start button', 'E1', 'Separate functions. Check switch ratings.'],
      ['S6', '1', 'Neutral interlock', 'E1', 'At shift control. Verify logic from engine drawings.'],
      ['K2', '1', 'Start relay', 'E1', 'Solenoid drive. Coil and contact details pending.'],
      ['RP1', '14', 'Helm rockers', 'E1', 'Functions, current ratings and spare positions unknown.'],
      ['I1/I2/I3', '3', 'Tachometer, voltmeter, ammeter', 'E2', 'In order. Sensing and scaling not specified.'],
      ['I4 / I5', '2', 'Oil pressure and water temperature', 'E2', 'Gauges. Oil sender details not supplied.'],
      ['I6 / I7', '2', 'Fuel and rudder indicators', 'E2', 'Fuel sender unspecified. Rudder sender T2 on A1.'],
      ['T1', '1', 'Water temperature sender', 'E2 E3', 'Gauge and separate alarm output. Do not combine.'],
      ['T2', '1', 'Rudder sender', 'A1 E2', 'At rudder stock. Travel and reference pending.'],
      ['LC / LO', '2', 'Charge and oil warning lamps', 'E3', 'Separate indications. Verify lamp types.'],
      ['BZ1', '1', 'Audible warning', 'E3', 'Oil pressure and temperature. Isolation logic pending.'],
      ['J09', '7 loads', 'Gauge lighting provision', 'E3', 'All gauges. Lamp count and total current unknown.'],
    ],
  },
  {
    name: 'Pumps, heating and controls',
    rows: [
      ['BP1', '1', 'Manual bilge pump', 'M4', 'Confirm whether hand-operated or electrically switched.'],
      ['BP2', '1', 'Automatic bilge pump', 'M4', 'Manual override. Bank, float logic and protection open.'],
      ['CP1', '1', 'Bilge control panel', 'M4', 'Own panel for BP2. No bypass arrangement assumed.'],
      ['HT1', '1', 'Cabin heater', 'M4', 'Dedicated house supply described. Not the water heater.'],
      ['FHt', '1', 'Heater inline fuse', 'M4', 'Type, position, rating and upstream coverage pending.'],
      ['CP2', '1', 'Heater control panel', 'M4', 'Forward cabin bulkhead. Control harness unknown.'],
      ['WH1', '1', 'Water heater', 'M4', 'Unconnected. No voltage, wattage or energy source known.'],
      ['PB1', '1', 'Illuminated horn pushbutton', 'M3', 'Momentary. Lamp circuit J14 unresolved.'],
      ['SW11/SW12', '2', 'Two-position wiper switches', 'M2', 'One per motor. No rocker positions allocated.'],
      ['SW…', 'Plan', 'Other branch control functions', 'D4 D5', 'Proposed functions, not extra physical switch counts.'],
      ['FU01–24', 'Plan', 'Branch protection references', 'D4 D5', 'Proposed IDs only. Not a fuse purchase list.'],
    ],
  },
];
