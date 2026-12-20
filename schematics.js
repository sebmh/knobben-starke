function banks() {
  return rect(14, 15, 232, 196, 'white') +
    label(130, 41, 'B1   House bank', 'heavy') +
    battery(68, 83) + left(117, 88, 'B1a   12 V  70 Ah', 'sub') +
    battery(68, 135) + left(117, 140, 'B1b   12 V  70 Ah', 'sub') +
    label(130, 187, 'Bank links pending', 'pending') +
    left(251, 54, '+', 'plus') + held(246, 551, 69, 302) +
    fuse(418, 69) + label(418, 43, 'FH   Dual MRBF', 'heavy') +
    label(418, 102, 'Allocation and ratings ?', 'sub') +
    contact(571, 69) + label(571, 43, 'S1', 'tag') +
    held(591, 847, 69, 770) + label(682, 51, 'H01', 'tag') +
    label(735, 102, 'Feeder protection ?', 'sub') +
    rect(847, 27, 219, 73) + label(957, 55, 'DB1   12 ways', 'heavy') +
    label(957, 80, 'Blade fuse box', 'sub') +
    left(547, 148, 'H05   Supply ?', 'tag') + held(692, 847, 143, 770) +
    rect(847, 115, 219, 55, 'ghost') + label(957, 149, 'DB2   +12 optional', 'heavy') +
    left(251, 177, '−', 'minus') + held(246, 896, 192, 459, 'back') +
    label(349, 180, 'H02', 'tag') + ring(896, 192, 4) + left(910, 198, 'RH −   Returns', 'minus') +
    rule(230) +
    rect(14, 251, 232, 165) + label(130, 279, 'B2   Start battery', 'heavy') +
    battery(69, 322) + left(118, 327, '12 V  70 Ah') +
    label(130, 386, 'AGM unconfirmed', 'sub') +
    left(251, 308, '+', 'plus') + held(246, 551, 322, 411) +
    label(411, 293, 'Source protection ?', 'pending') + contact(571, 322) +
    label(571, 293, 'S2', 'tag') + wire(591, 892, 322) +
    label(733, 307, 'H03', 'tag') + ring(892, 322, 4) +
    jump('E1', left(907, 327, 'Y1 / ST    E1', 'ref')) +
    left(251, 381, '−', 'minus') + held(246, 892, 395, 411, 'back') +
    label(609, 378, 'H04   No return path selected', 'tag') + ring(892, 395, 4) +
    jump('E1', left(907, 400, 'ST    E1', 'ref'));
}

function charging() {
  function bankLink(y, ref, id, name) {
    return rect(15, y - 25, 173, 50, 'ghost') + label(101, y + 6, 'B1 side  ?', 'heavy') +
      held(188, 520, y, 294) + label(407, y - 13, ref, 'tag') + contact(540, y) +
      held(560, 892, y, 786) + left(603, y - 14, `${id}   ${name}`, 'heavy') +
      rect(892, y - 25, 173, 50, 'ghost') + label(978, y + 6, 'B2 side  ?', 'heavy');
  }
  return rect(15, 15, 200, 186) + machine(115, 72, 'G', 34) +
    label(115, 131, 'GEN   Two-pole', 'heavy') + label(115, 161, '12 V    70 A', 'tag') +
    left(221, 37, '+', 'plus') + held(215, 708, 48, 486) + ring(708, 48, 4) +
    label(342, 36, 'H06', 'tag') + left(724, 53, 'Charge point and protection ?', 'pending') +
    left(221, 103, '−', 'minus') + held(215, 708, 112, 486, 'back') + ring(708, 112, 4) +
    left(724, 117, 'Separate return path pending', 'heavy') +
    left(221, 164, 'D+', 'heavy') + held(215, 518, 178, 396, 'signal') +
    label(315, 165, 'H07', 'tag') + coil(540, 178) + label(540, 154, 'K1', 'tag') +
    held(562, 708, 178, 644, 'signal') + ring(708, 178, 4) +
    left(724, 170, 'K1 control return ?', 'pending') +
    jump('E3', left(724, 193, 'Separate D+ review: LC / J10    E3', 'ref')) +
    line('M540 190V266', 'ghost') +
    left(15, 237, 'BANK LINKS', 'caption') +
    right(1065, 237, 'All source ends, tap points and protection on hold', 'pending') +
    bankLink(281, 'H08', 'K1', 'Split charge') +
    rule(334) + bankLink(384, 'H09', 'S3', 'Emergency');
}

function solar() {
  function output(y, id, port) {
    return right(671, y + 4, '+', 'plus') + right(671, y + 55, '−', 'minus') +
      held(680, 911, y, 814) + held(680, 911, y + 51, 814, 'back') +
      label(744, y - 15, id, 'tag') + rect(911, y - 23, 152, 96, 'ghost') +
      label(987, y + 12, `Output ${port}`, 'heavy') + label(987, y + 48, 'Bank ?', 'pending');
  }
  return rect(19, 21, 212, 201) +
    rect(58, 44, 134, 75, 'shade') + line('M91 44V119M125 44V119M159 44V119M58 69H192M58 94H192', 'fine') +
    label(125, 147, 'PV1   Roof array', 'heavy') +
    label(125, 172, 'Offgridtec V2', 'sub') + label(125, 199, '120 W   18.8 V', 'tag') +
    left(237, 61, '+', 'plus') + held(231, 443, 78, 336) +
    label(336, 48, 'H10', 'tag') + left(237, 137, '−', 'minus') +
    held(231, 443, 150, 336, 'back') + label(336, 190, 'Limits / protection ?', 'sub') +
    rect(443, 21, 237, 381) + label(561, 57, 'RG1', 'tag') +
    label(561, 96, 'Sunwind Duo', 'large') + label(561, 125, 'MPPT    20 A', 'heavy') +
    line('M481 169H641V253H481ZM481 253L641 169', 'fine') +
    line('M502 194H550M502 203H550M571 224H619M571 233H619', 'fine') +
    label(561, 295, 'Dual controller', 'sub') + label(561, 328, 'Output roles and', 'sub') +
    label(561, 351, 'limits unverified', 'sub') +
    output(91, 'H11', 'A') + output(293, 'H12', 'B') +
    rect(19, 289, 231, 114) + label(134, 319, 'TS1   Remote probe', 'heavy') +
    label(134, 351, 'RTS300R47K3.81A', 'tag') + label(134, 380, 'Location pending', 'sub') +
    held(250, 443, 348, 346, 'signal') + label(346, 320, 'H13', 'tag') +
    label(873, 222, 'No bank assignment', 'pending');
}

function starting() {
  const supply = (y, title, tag) => left(18, y + 5, title, 'heavy') +
    held(186, 300, y, 241) + label(241, y - 23, tag, 'tag');
  const openReturn = (x, y) => held(x, 1057, y, 1008, 'back') +
    ring(1057, y, 4) + label(1008, y - 25, 'Return ?', 'minus');
  const keyed = (x, y, id, type, push = false) =>
    contact(x, y, push) + label(x, y - 32, id, 'tag') + label(x, y + 35, type, 'sub');
  return left(17, 24, 'START PERMISSIVES', 'caption') +
    right(1063, 24, 'Functional order only. Supply and protection pending.', 'pending') +
    supply(85, 'Control source ?', 'H14') +
    wire(300, 321, 85) + keyed(341, 85, 'S4', 'Key on/off') +
    wire(361, 437, 85) + keyed(457, 85, 'S5', 'Start', true) +
    wire(477, 565, 85) + keyed(585, 85, 'S6', 'Neutral') +
    wire(605, 700, 85) + coil(722, 85) + label(722, 53, 'K2', 'tag') +
    left(765, 119, 'Start relay', 'sub') + openReturn(744, 85) +
    line('M722 97V204', 'ghost') + left(17, 165, 'SOLENOID DRIVE', 'caption') +
    supply(222, 'Drive source ?', 'H15') +
    wire(300, 702, 222) + contact(722, 222) + left(748, 205, 'K2', 'tag') +
    wire(742, 821, 222) + coil(843, 222) + label(843, 196, 'Y1', 'tag') +
    left(867, 258, 'Solenoid', 'sub') + openReturn(865, 222) + line('M843 234V348', 'ghost') +
    left(17, 305, 'CRANKING CIRCUIT', 'caption') +
    jump('P1', left(18, 371, 'B2 / S2    P1', 'ref')) +
    supply(366, '', 'H03') + wire(300, 823, 366) +
    label(508, 348, 'Main protection decision on P1', 'pending') +
    contact(843, 366) + left(856, 344, 'Y1', 'tag') +
    wire(863, 911, 366) + machine(931, 366, 'M', 20) + label(931, 334, 'ST', 'tag') +
    label(907, 414, 'Single-pole starter', 'sub') +
    label(1010, 348, 'H04', 'tag') + gap(1010, 366) +
    left(17, 416, 'H04 is a survey reference only. No engine, hull or bank return is drawn.', 'sub');
}

function instruments() {
  const inputs = [
    ['Speed source ?', 'Tachometer'],
    ['Voltage sense point ?', 'Voltmeter'],
    ['Current sensing method ?', 'Ammeter'],
    ['Oil pressure sender ?', 'Oil pressure gauge'],
    ['T1   Gauge output', 'Water temperature gauge'],
    ['Fuel sender ?', 'Fuel gauge'],
    ['T2   Rudder stock · A1', 'Rudder indicator'],
  ];
  return left(21, 27, 'INPUT FUNCTION', 'caption') + label(522, 27, 'SIGNAL OR SENSE ROUTE', 'caption') +
    left(729, 27, 'HELM INDICATOR', 'caption') + rule(40) +
    inputs.map(([source, name], i) => {
      const y = 72 + i * 49;
      const sourceText = left(21, y + 6, source, i === 6 ? 'ref' : 'heavy');
      return (i === 6 ? jump('A1', sourceText) : sourceText) +
        ring(288, y, 4) + held(292, 681, y, 457, 'signal') +
        label(572, y - 9, `J0${i + 1}`, 'tag') + meter(698, y) +
        left(732, y + 6, `I${i + 1}`, 'tag') + left(791, y + 6, name, 'heavy');
    }).join('') + rule(393) +
    left(21, 424, 'J08', 'tag') + left(81, 424, 'Gauge supplies, sense protection and returns pending for every instrument.', 'pending') +
    jump('E3', right(1057, 424, 'Illumination    E3', 'ref'));
}

function warnings() {
  return jump('P2', left(17, 61, 'GEN D+    P2', 'ref')) +
    held(192, 537, 56, 370, 'signal') + label(276, 42, 'J10', 'tag') + lamp(551, 56) +
    label(551, 28, 'LC   Charge lamp', 'heavy') +
    held(565, 830, 56, 725, 'signal') + right(1059, 61, 'Excitation circuit ?', 'pending') +
    left(17, 142, 'Oil warning input', 'heavy') +
    held(192, 537, 137, 370, 'signal') + label(276, 123, 'J11', 'tag') + lamp(551, 137) +
    label(551, 109, 'LO   Oil lamp', 'heavy') +
    held(565, 830, 137, 725, 'signal') + right(1059, 142, 'Warning supply ?', 'pending') + rule(175) +
    left(17, 220, 'Oil warning input', 'heavy') + held(192, 454, 215, 370, 'signal') +
    label(276, 202, 'J11', 'tag') +
    left(17, 297, 'T1   Alarm output', 'heavy') + held(192, 454, 292, 370, 'signal') +
    label(276, 279, 'J12', 'tag') + rect(454, 190, 218, 126, 'ghost') +
    label(563, 225, 'Interface ?', 'pending') + label(563, 257, 'Isolation and logic', 'sub') +
    label(563, 283, 'not selected', 'sub') +
    held(672, 880, 253, 778, 'signal') + label(778, 226, 'J13', 'tag') +
    sounder(900, 253) + left(952, 248, 'BZ1', 'tag') + left(952, 272, 'Audible', 'sub') + rule(335) +
    left(17, 393, 'Lighting source ?', 'heavy') + held(192, 477, 388, 370) +
    label(276, 375, 'J09', 'tag') + rect(477, 354, 385, 69, 'ghost') +
    Array.from({ length: 7 }, (_, i) => lamp(509 + 53 * i, 388, 12)).join('') +
    held(862, 1006, 388, 931, 'back') + right(1061, 393, 'R ?', 'minus');
}

function dedicatedServices() {
  return left(14, 24, 'AUTOMATIC BILGE', 'caption') +
    left(14, 75, 'Battery ?', 'pending') + held(124, 342, 69, 223) +
    label(223, 43, 'Protection ?', 'pending') +
    rect(342, 31, 224, 75) + label(454, 60, 'CP1   Own panel', 'heavy') +
    label(454, 86, 'Auto / manual override', 'sub') +
    held(566, 796, 69, 680) + label(680, 43, 'H16', 'tag') +
    machine(814, 69, 'M') + label(814, 38, 'BP2', 'tag') +
    held(832, 995, 69, 916, 'back') + left(1005, 74, 'R ?', 'minus') + rule(125) +
    left(14, 150, 'MANUAL BILGE', 'caption') +
    left(14, 189, 'H19   Reserved', 'tag') + line('M192 184H228', 'signal') + gap(245, 184) +
    rect(342, 145, 224, 62, 'ghost') + label(454, 181, 'BP1   Manual pump', 'heavy') +
    left(595, 174, 'Hand or electric operation ?', 'pending') +
    left(595, 197, 'No electrical connection assigned.', 'sub') + rule(225) +
    left(14, 252, 'CABIN HEAT', 'caption') + jump('P1', left(14, 296, 'B1    P1', 'ref')) +
    held(124, 404, 291, 219) + label(219, 267, 'Feed point ?', 'pending') +
    fuse(325, 291) + label(325, 267, 'FHt', 'tag') + label(368, 320, 'H17', 'tag') +
    rect(404, 254, 195, 79) + label(502, 286, 'HT1', 'tag') + label(502, 312, 'Cabin heater') +
    held(599, 767, 276, 682, 'back') + left(775, 281, 'R ?', 'minus') +
    held(599, 845, 323, 745, 'signal') + label(666, 312, 'H18', 'tag') +
    rect(845, 254, 220, 91) + label(955, 281, 'CP2   Controls', 'heavy') +
    jump('F1', label(955, 306, 'Fore cabin    F1', 'ref')) + label(955, 330, 'Bulkhead', 'sub') +
    rect(14, 367, 1051, 62, 'ghost') + left(29, 404, 'WH1   Water heater', 'heavy') +
    left(248, 404, 'UNCONNECTED', 'pending') +
    left(442, 404, 'Obtain the nameplate. Voltage, power and energy source unknown.', 'sub');
}
