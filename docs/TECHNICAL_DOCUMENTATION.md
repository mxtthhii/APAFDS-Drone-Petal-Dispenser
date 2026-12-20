# Technical Documentation

Derived from the [project report](APAFDS_Final_Report.pdf) (Sections 3 to 5). Nothing here goes beyond what the
report states; items needing confirmation are listed in [VERIFICATION_CHECKLIST.md](VERIFICATION_CHECKLIST.md).

## 1. Signal chain

1. A two-position toggle switch on the Skydroid T12 is assigned to **channel 7**; its position moves the channel
   between about 1000 us and 2000 us.
2. The R12 receiver sends all channels to the CUAV Pixhawk V6X over one **SBUS** line.
3. In ArduPilot, an **AUX output** of the V6X is set to pass channel 7 straight through, producing a standard
   50 Hz servo pulse that follows the switch.
4. The Arduino Nano measures that pulse on **D3** with `pulseIn()` and drives the MG995 on **D4**.

The V6X only outputs a PWM signal to the payload. The payload has its own battery, regulators and controller, so
a payload fault cannot affect flight control power.

## 2. Power design

| Rail | Source | Feeds |
|------|--------|-------|
| Raw 7.4 V | 2 x 18650 in series | LM2596 IN and L7805 IN |
| Servo supply (5 to 6 V) | LM2596, set with trimmer | MG995 red / brown |
| Logic supply (5 V) | L7805 | Nano VIN |

The servo is never powered from the Nano 5 V pin, because a moving MG995 can draw over 1 A and would brown out
the microcontroller. The LM2596 output must be set within the servo's 4.8 to 7.2 V range. All grounds are common,
including the V6X AUX ground.

## 3. Wiring table

| From | To | Function |
|------|----|----------|
| V6X AUX output, signal | Nano D3 | RC pass-through PWM from the T12 switch (CH7) |
| V6X AUX output, ground | Nano GND | Common signal reference |
| Nano D4 | MG995 signal (orange) | 50 Hz servo pulse, open or closed position |
| LM2596 OUT+ / OUT- | MG995 red / brown | Regulated 5 to 6 V servo supply |
| Push button | Nano D2 and GND | Backup trigger, internal pull-up, active LOW |
| 18650 pack + / - | LM2596 IN+ / IN- and L7805 IN / GND | Raw 7.4 V supply |
| L7805 OUT | Nano VIN | Logic supply for the microcontroller |

## 4. ArduPilot and transmitter configuration

The report states only that (a) the switch is assigned to CH7 in the T12 settings, (b) a V6X AUX output is set to
pass channel 7 through, and (c) Mission Planner was used for radio calibration, channel check and servo output
configuration. The specific parameter names and AUX port number are **not given in the report** and are not
invented here; see the verification checklist.

## 5. Mechanical design

- Clear 3 mm acrylic box, 4 x 4 in base, 3 to 4 in tall.
- The MG995 stands inside the box on a spacer stack; a flat acrylic gate plate is screwed directly to the servo
  horn. The servo shaft is the hinge, so a 90 deg rotation swings the plate sideways and uncovers the opening.
- No rails or linkages for petals to jam in.
- Mounted gate down on the drone, so petals fall by gravity and propeller downwash spreads them.
- Whole payload (controller, regulators, battery pack) is about 500 g without petals.

## 6. Control logic

Per loop: measure the CH7 pulse (25 ms timeout); if > 1500 us open the gate; otherwise if the button is pressed
(D2 LOW) open for 3 s then close; otherwise keep the gate closed; then `delay(20)`. A lost signal reads 0, which
keeps the gate closed. See [`firmware/`](../firmware/) and the flowchart in `images/diagrams/`.

## 7. Software and tools

Arduino IDE 2.x with the Servo library; Embedded C++ (Arduino); ArduPilot (ArduCopter) on the CUAV V6X; Mission
Planner; Skydroid T12 channel configuration; Blender (Cycles) for design renders.

## 8. Reported tests (bench, propellers removed)

| Test | Observation |
|------|-------------|
| Transmitter control | Gate opens on switch up and closes on switch down every time |
| Signal path | Channel 7 swings between low and high values in Mission Planner radio calibration |
| Backup button | Opens the gate for 3 s and closes automatically |
| Petal release | Rose petals fall freely through the opening |
| Power isolation | No Nano resets while the servo is cycled repeatedly |
| Payload mass | About 500 g without petals |

No in-flight petal release is reported. The in-flight image in the report is a 3D render of the intended
operation.
