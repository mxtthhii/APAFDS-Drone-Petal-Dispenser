import dims from './dims.json'

export const REPO = 'https://github.com/mxtthhii/APAFDS-Drone-Petal-Dispenser'
export const FIRMWARE_URL = `${REPO}/blob/main/firmware/APAFDS_Gate_Controller/APAFDS_Gate_Controller.ino`
export const DRIVE_ID = '18mVeud-22SDxMVjZ5cGxqIF6tUuyjD_w'

export type ImageName = keyof typeof dims
export const size = (n: ImageName) => dims[n] as [number, number]
export const src = (n: ImageName, small = false) => `/assets/img/${n}${small ? '-sm' : ''}.webp`

export const nav = [
  ['Overview', 'overview'], ['How it works', 'how-it-works'], ['Hardware', 'hardware'],
  ['Technology', 'technology'], ['Gallery', 'gallery'], ['Documentation', 'documentation'], ['Team', 'team'],
] as const

export type Video =
  | { kind: 'file'; tab: string; title: string; text: string; src: string; poster: string; chapters: [number, string][] }
  | { kind: 'youtube' | 'vimeo' | 'drive'; tab: string; title: string; text: string; id: string; poster: string }

// To add a video: put the MP4 in public/assets/video/ or add a YouTube / Vimeo ID.
export const videos: Video[] = [
  {
    kind: 'file', tab: 'Gate mechanism', title: 'Rotary gate on the bench',
    text: 'The push button is pressed, the MG995 swings the acrylic plate clear of the hopper, holds it, then closes it again. This clip shows the button trigger on an empty hopper, off the drone.',
    src: '/assets/video/apafds-gate-bench.mp4', poster: src('bench-open'),
    chapters: [[0, 'Button pressed'], [1.25, 'Gate swings open'], [3, 'Held open'], [8, 'Gate closes']],
  },
  {
    kind: 'drive', tab: 'Project showcase', title: 'Project showcase video',
    text: 'The demonstration video linked from the project repository, hosted on Google Drive.',
    id: DRIVE_ID, poster: src('t12-gate-open'),
  },
]

export type Part = { name: string; spec: string; purpose: string; image?: ImageName; note?: string }
export const parts: Part[] = [
  { name: 'Holybro X500 V2', spec: '500 mm carbon frame, 2216 920 KV motors, 1045 propellers, BLHeli_S 20 A ESCs', purpose: 'The multirotor that carries the payload.', image: 'crop-drone' },
  { name: 'Skydroid T12 and R12', spec: '12 channel, 2.4 GHz transmitter and receiver', purpose: 'Pilot control. A toggle on channel 7 is the dispense switch.', image: 'crop-t12', note: 'T12 transmitter shown' },
  { name: 'CUAV Pixhawk V6X', spec: 'Flight controller running ArduPilot (ArduCopter)', purpose: 'Flies the drone and passes channel 7 through to an AUX output.' },
  { name: 'Arduino Nano', spec: 'ATmega328P, 16 MHz, Type-C', purpose: 'Reads the RC pulse and drives the servo.', image: 'crop-nano' },
  { name: 'TowerPro MG995', spec: 'Metal gear servo, about 9 kg·cm at 4.8 V', purpose: 'Rotates the gate plate through 90°.', image: 'crop-servo', note: 'Frame from the bench video' },
  { name: 'Acrylic petal hopper', spec: '3 mm clear acrylic, 4 × 4 in base, 3 to 4 in tall', purpose: 'Holds the petals. The gate plate is its rotating door.', image: 'crop-hopper', note: 'Frame from the bench video' },
  { name: 'LM2596 buck converter', spec: 'Adjustable DC-DC step-down, set to 5 to 6 V', purpose: 'Dedicated servo supply.', image: 'crop-buck' },
  { name: 'L7805 regulator', spec: '5 V linear regulator', purpose: 'Logic supply for the Arduino Nano.', image: 'crop-7805' },
  { name: '18650 battery pack', spec: '2 cells in series, 7.4 V nominal', purpose: 'Powers the payload independently of the drone.', image: 'crop-battery', note: 'Holder and button, from the bench video' },
]

export type Shot = { image?: ImageName; file?: string; video?: string; title: string; group: 'Photographs' | 'Video' | '3D renders' | 'Diagrams'; wide?: boolean }
export const shots: Shot[] = [
  { image: 't12-gate-open', title: 'Transmitter switch up, gate open', group: 'Photographs' },
  { image: 't12-gate-closed', title: 'Transmitter switch down, gate closed', group: 'Photographs' },
  { video: '/assets/video/apafds-gate-bench.mp4', image: 'bench-mid', title: 'Gate mechanism video', group: 'Video' },
  { image: 'arduino-wiring', title: 'Arduino Nano signal, button and ground wiring', group: 'Photographs' },
  { image: 'power-stage', title: 'LM2596 buck converter and L7805 regulator', group: 'Photographs' },
  { image: 'bench-open', title: 'Hopper with gate open (video frame)', group: 'Photographs' },
  { image: 'bench-closed', title: 'Hopper with gate closed (video frame)', group: 'Photographs' },
  { image: 'render-closed', title: 'Payload with gate closed', group: '3D renders' },
  { image: 'render-open', title: 'Payload with gate open', group: '3D renders' },
  { image: 'render-mounted', title: 'Payload mounted on the X500 V2', group: '3D renders' },
  { image: 'render-release', title: 'Intended in-flight release (not a flight photograph)', group: '3D renders' },
  { file: '/assets/img/system_architecture.png', title: 'System architecture', group: 'Diagrams' },
  { file: '/assets/img/control_flowchart.png', title: 'Firmware flowchart', group: 'Diagrams' },
  { image: 'circuit', title: 'Payload circuit diagram', group: 'Diagrams' },
]

export const specs: [string, [string, string][]][] = [
  ['Airframe and control', [['Drone', 'Holybro X500 V2'], ['Flight controller', 'CUAV Pixhawk V6X'], ['Transmitter / receiver', 'Skydroid T12 / R12'], ['Dispense channel', 'CH7'], ['Rated payload capacity', '1.5 kg']]],
  ['Payload', [['Mechanism', '3 mm acrylic hopper with rotary gate'], ['Servo', 'TowerPro MG995'], ['Gate movement', 'About 90°'], ['Weight without petals', 'About 500 g']]],
  ['Electronics', [['Microcontroller', 'Arduino Nano, ATmega328P'], ['Power', 'Independent 2S 18650 supply'], ['Open threshold', 'Pulse above 1500 µs'], ['Backup trigger', '3 seconds']]],
]

export const journey: { stage: string; review: string; text: string; image: ImageName | 'arch' }[] = [
  { stage: 'Concept and requirement analysis', review: 'Review 1', text: 'Defined the problem, system architecture, servo and gate concept, bill of materials and budget.', image: 'arch' },
  { stage: 'Mechanical design and payload', review: 'Review 2', text: 'Built the clear acrylic hopper with an MG995 rotary gate. Shown: the design render.', image: 'render-closed' },
  { stage: 'Hardware integration', review: 'Payload build', text: 'Separate regulators for servo and logic, fed from one 2S pack with a common ground.', image: 'power-stage' },
  { stage: 'Embedded firmware', review: 'Reviews 2 and 3', text: 'A timed push-button release first, then RC pulse reading with the button kept as backup.', image: 'arduino-wiring' },
  { stage: 'Transmitter integration', review: 'Review 3', text: 'The T12 switch now opens and closes the gate through the R12, the V6X and the Nano.', image: 't12-gate-open' },
  { stage: 'Bench testing and verification', review: 'Review 3', text: 'Transmitter control, signal path, backup button, petal release, power isolation and weight.', image: 'bench-open' },
]

export const tests: [string, string, string][] = [
  ['Transmitter-controlled gate', 'T12 switch toggled with the drone powered and propellers removed', 'Gate opens on switch up and closes on switch down every time'],
  ['PWM channel verification', 'Channel 7 checked in Mission Planner radio calibration', 'Value swings between low and high with the switch'],
  ['Backup button', 'Button pressed with the transmitter switch down', 'Gate opens for 3 s and closes automatically'],
  ['Petal release', 'Hopper filled with rose petals, gate opened', 'Petals fall freely through the opening'],
  ['Power isolation', 'Servo cycled repeatedly while monitoring the Nano', 'No resets'],
  ['Payload weight', 'Weighed before mounting, without petals', 'About 500 g'],
]

const D = '/assets/docs/'
export const docs: { title: string; text: string; type: string; href: string; download?: boolean }[] = [
  { title: 'Final project report', text: 'Problem, design, circuit, firmware, results and future scope.', type: 'PDF, 2.1 MB', href: D + 'APAFDS_Final_Report.pdf', download: true },
  { title: 'Final review presentation', text: 'Slides presented at the final project review.', type: 'PPTX, 2.5 MB', href: D + 'APAFDS_Final_Review.pptx', download: true },
  { title: 'Circuit diagram', text: 'Wiring of the Nano, servo, regulators, button and RC input.', type: 'PNG', href: D + 'APAFDS_Circuit_Diagram.png', download: true },
  { title: 'Technical documentation', text: 'Signal chain, power design, wiring table and control logic.', type: 'Markdown', href: D + 'TECHNICAL_DOCUMENTATION.md', download: true },
  { title: 'Component list', text: 'Every part with specification, quantity and purpose.', type: 'CSV', href: D + 'APAFDS_Component_List.csv', download: true },
  { title: 'Arduino firmware', text: 'The gate controller sketch for the Arduino Nano.', type: 'INO', href: D + 'APAFDS_Gate_Controller.ino', download: true },
  { title: 'GitHub repository', text: 'Source, hardware notes, images and documents.', type: 'External link', href: REPO },
]

export const team: [string, string][] = [
  ['Mathiyazhagan M', '23BAI1002'], ['Karthikeyan Arun', '23BAI1327'], ['Mithin Sagar S', '23BAI1365'], ['Manju Varshikha', '23BAI1419'],
]
