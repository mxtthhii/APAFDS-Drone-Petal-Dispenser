# Hardware Components

All specifications below are taken from Section 3.1 of the project report. Items marked **Verify** are not
stated in the report; fill them in before publishing if you want them listed.

## Flight platform (existing drone)

| Component | Specification | Qty | Purpose |
|-----------|---------------|-----|---------|
| Drone platform | Holybro X500 V2, 500 mm carbon frame, 2216 920 KV motors, 1045 propellers, BLHeli_S 20 A ESCs | 1 | Carries the payload |
| Flight controller | CUAV Pixhawk V6X | 1 | Stabilisation, RC input, PWM pass-through to the payload |
| GPS module | CUAV NEO 3 | 1 | Position hold and navigation |
| Transmitter and receiver | Skydroid T12 (12 channel, 2.4 GHz) with R12 receiver | 1 | Pilot control and dispense switch |
| Flight battery | 4S LiPo, 14.8 V, 5000 mAh | 1 | Powers the drone |

## Payload module

| Component | Specification | Qty | Purpose |
|-----------|---------------|-----|---------|
| Microcontroller | Arduino Nano (ATmega328P, 16 MHz, Type-C) | 1 | Reads RC PWM and drives the servo |
| Servo motor | TowerPro MG995, metal gear, about 9 kg·cm at 4.8 V | 1 | Rotates the gate by 90 deg |
| Buck converter | LM2596 DC-DC step-down module, adjustable output | 1 | Regulated 5 to 6 V supply for the servo |
| Linear regulator | L7805, 5 V | 1 | Logic supply for the Arduino Nano |
| Battery pack | 2 x 18650 Li-ion cells in series (7.4 V nominal) with holder | 1 | Payload power |
| Push button | Momentary tactile switch | 1 | Backup manual trigger |
| Hopper and gate | 3 mm clear acrylic box, 4 x 4 in base, 3 to 4 in tall, acrylic gate plate | 1 | Holds and releases the petals |
| Miscellaneous | Spacers, M3 screws, jumper wires, servo lead, solder | - | Assembly and wiring |

## Key figures

| Item | Value | Source |
|------|-------|--------|
| Payload mass (without petals) | about 500 g | Report 4.2, 5.2 |
| X500 V2 rated payload | 1.5 kg | Report 6 |
| RC threshold | 1500 us (switch up about 2000 us, down about 1000 us) | Report 4.4 |
| Backup button open time | 3 s | Report 4.5 |

## Not in the report (Verify)

- Bill of materials cost and supplier. The report mentions a budget in Review 1 but gives no figures.
- Exact MG995 horn/servo mounting hardware and spacer stack height.
- Whether the Nano is a genuine board or a clone (affects the bootloader setting).
