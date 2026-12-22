# Autonomous Precision Aerial Floral Dispensing System (APAFDS)

![Category](https://img.shields.io/badge/Category-Embedded%20Systems%20%2B%20UAV%20Payload-1f6feb)
![MCU](https://img.shields.io/badge/MCU-Arduino%20Nano%20(ATmega328P)-00979D)
![Flight controller](https://img.shields.io/badge/Flight%20Controller-CUAV%20Pixhawk%20V6X-orange)
![Firmware](https://img.shields.io/badge/Firmware-Arduino%20C%2B%2B-informational)
![Status](https://img.shields.io/badge/Status-Bench%20tested%20prototype-success)

A servo-gated petal hopper for a multirotor drone, opened and closed from a toggle switch on the pilot's own
transmitter. The payload runs on its own power supply and controller, so it only listens to a PWM signal from the
drone and never loads the flight controller.

<p align="center">
  <img src="images/photos/transmitter_switch_up_gate_open.jpg" width="320" alt="T12 switch up, gate open">
  <img src="images/photos/transmitter_switch_down_gate_closed.jpg" width="320" alt="T12 switch down, gate closed">
</p>
<p align="center"><em>Final output on the X500 V2 test bench: the gate follows the toggle switch on the Skydroid T12.</em></p>

<p align="center"><strong><a href="https://apafds-drone-petal-dispenser.vercel.app/">View the live project website</a></strong></p>

## Contents

- [Overview](#overview)
- [Problem statement](#problem-statement)
- [Objectives](#objectives)
- [Key features](#key-features)
- [Hardware components](#hardware-components)
- [Software and tools](#software-and-tools)
- [System architecture](#system-architecture)
- [Working principle](#working-principle)
- [Circuit and wiring](#circuit-and-wiring)
- [Arduino code](#arduino-code)
- [Implementation and methodology](#implementation-and-methodology)
- [Testing and results](#testing-and-results)
- [Demonstration video](#demonstration-video)
- [Project photographs](#project-photographs)
- [Future improvements](#future-improvements)
- [Repository structure](#repository-structure)
- [Team and guide](#team-and-guide)
- [Academic information](#academic-information)

## Overview

APAFDS is a lightweight petal dispensing payload for a Holybro X500 V2 drone. A clear acrylic hopper holds the
petals, and an MG995 servo swings a gate plate through 90 degrees to release them. The gate is controlled by a
toggle switch on a Skydroid T12 transmitter. The command passes through the R12 receiver and the CUAV Pixhawk V6X
flight controller to an Arduino Nano on the payload, which drives the servo. A push button on the payload is kept as
a backup trigger for ground testing.

## Problem statement

Showering flower petals is a common part of weddings, temple festivals, inaugurations and memorial events. Today it
is done either by hand from a stage or balcony, which is uneven and limited in reach, or by hiring a helicopter,
which is very expensive, needs special permissions and cannot place petals precisely over a small area. There is no
low-cost, repeatable and precise way to release petals from above over a chosen spot.

The aim is to build a lightweight petal dispensing payload that can be mounted on a multirotor drone and opened on
command from the pilot's own transmitter, so that a measured load of petals can be released over the target. The
payload must stay electrically independent of the drone's flight control so that a payload fault can never affect
flight safety.

## Objectives

- Design a clear acrylic petal hopper with a servo-driven rotary gate that opens and reseals reliably.
- Control the gate from the drone's Skydroid T12 transmitter using a dedicated switch, through the receiver and flight controller.
- Keep a manual push button as a backup trigger for ground testing.
- Keep the added mass well within the Holybro X500 V2 payload rating so that flight time stays above 8 to 10 minutes.

## Key features

- Servo-driven rotary gate on a clear 3 mm acrylic hopper (4 x 4 in base), with no rails or linkages for petals to jam in.
- Gate control from a dedicated toggle switch (channel 7) on the Skydroid T12.
- Electrically independent payload: separate 2S 18650 supply, L7805 for the Nano, LM2596 for the servo.
- Fail-safe behaviour: if the RC pulse is lost the reading is 0 and the gate stays closed.
- Backup push button that opens the gate for 3 seconds and closes it automatically.
- About 500 g payload mass without petals, against a rated X500 V2 payload of 1.5 kg.

## Hardware components

Full list with purpose: [`hardware/components/COMPONENTS.md`](hardware/components/COMPONENTS.md).

| Component | Specification | Qty | Purpose |
|-----------|---------------|-----|---------|
| Drone platform | Holybro X500 V2, 500 mm carbon frame, 2216 920 KV motors, 1045 propellers, BLHeli_S 20 A ESCs | 1 | Carries the payload |
| Flight controller | CUAV Pixhawk V6X | 1 | Stabilisation, RC input, PWM pass-through to the payload |
| GPS module | CUAV NEO 3 | 1 | Position hold and navigation |
| Transmitter and receiver | Skydroid T12 (12 channel, 2.4 GHz) with R12 receiver | 1 | Pilot control and dispense switch |
| Flight battery | 4S LiPo, 14.8 V, 5000 mAh | 1 | Powers the drone |
| Microcontroller | Arduino Nano (ATmega328P, 16 MHz, Type-C) | 1 | Reads RC PWM and drives the servo |
| Servo motor | TowerPro MG995, metal gear, about 9 kg·cm at 4.8 V | 1 | Rotates the gate by 90 degrees |
| Buck converter | LM2596 DC-DC step-down module, adjustable output | 1 | Regulated 5 to 6 V supply for the servo |
| Linear regulator | L7805, 5 V | 1 | Logic supply for the Arduino Nano |
| Battery pack | 2 x 18650 Li-ion cells in series (7.4 V nominal) with holder | 1 | Payload power |
| Push button | Momentary tactile switch | 1 | Backup manual trigger |
| Hopper and gate | 3 mm clear acrylic box, 4 x 4 in base, 3 to 4 in tall, acrylic gate plate | 1 | Holds and releases the petals |
| Miscellaneous | Spacers, M3 screws, jumper wires, servo lead, solder | - | Assembly and wiring |

## Software and tools

| Software | Detail | Purpose |
|----------|--------|---------|
| Arduino IDE | 2.x with the Servo library | Writing and uploading the Nano firmware |
| Embedded C++ (Arduino) | - | Control logic for the gate |
| ArduPilot (ArduCopter) | Running on the CUAV V6X | Flight control and RC channel pass-through to the AUX output |
| Mission Planner | Ground control station | Radio calibration, channel check, servo output configuration |
| Skydroid T12 settings | Transmitter channel configuration | Assigning the toggle switch to the dispense channel |
| Blender (Cycles) | 3D modelling and rendering | Design visualisation of the payload and drone |

## System architecture

<p align="center">
  <img src="images/diagrams/system_architecture.png" width="900" alt="System architecture">
</p>

The T12 switch command travels to the payload through the receiver and the flight controller.

| Segment | Blocks | Role |
|---------|--------|------|
| Ground | Operator, Skydroid T12 | Pilot flips a toggle switch assigned to channel 7 |
| Drone (Holybro X500 V2) | R12 receiver, CUAV Pixhawk V6X | SBUS in; RC pass-through to an AUX output as a PWM servo pulse |
| Payload module | Arduino Nano, MG995 servo, rotary gate, push button, 2S 18650 pack with L7805 and LM2596 | Measures the pulse, drives the gate, supplies its own power |

## Working principle

1. **Ground.** The pilot flips a two-position toggle switch on the Skydroid T12, assigned to channel 7. The channel moves between about 1000 us and 2000 us.
2. **Drone.** The R12 receiver sends all channels to the CUAV Pixhawk V6X over a single SBUS line. In ArduPilot, an auxiliary output of the V6X is set to pass channel 7 straight through, so the flight controller outputs a standard 50 Hz servo pulse whose width follows the switch.
3. **Payload.** The Arduino Nano measures the pulse width on pin D3. A pulse wider than 1500 us drives the MG995 to the open position; a narrower pulse returns it to closed.
4. **Backup.** The push button on D2 opens the gate for 3 seconds and then closes it.
5. **Release.** The box is mounted gate down, so petals fall by gravity and the propeller downwash spreads them.

| T12 switch | CH7 pulse | Gate |
|-----------|-----------|------|
| Up | about 2000 us | Open |
| Down | about 1000 us | Closed |
| Signal lost | 0 (no pulse) | Closed (safe state) |

## Circuit and wiring

<p align="center">
  <img src="hardware/circuit/APAFDS_Circuit_Diagram.png" width="900" alt="Circuit diagram">
</p>

| From | To | Function |
|------|----|----------|
| V6X AUX output, signal | Nano D3 | RC pass-through PWM from the T12 switch (CH7) |
| V6X AUX output, ground | Nano GND | Common signal reference |
| Nano D4 | MG995 signal (orange) | 50 Hz servo pulse, open or closed position |
| LM2596 OUT+ / OUT- | MG995 red / brown | Regulated 5 to 6 V servo supply |
| Push button | Nano D2 and GND | Backup trigger, internal pull-up, active LOW |
| 18650 pack + / - | LM2596 IN+ / IN- and L7805 IN / GND | Raw 7.4 V supply |
| L7805 OUT | Nano VIN | Logic supply for the microcontroller |

The servo is never powered from the Nano's own 5 V pin, because a moving MG995 can draw over 1 A and would brown
out the microcontroller. The LM2596 output is set with its trimmer to stay within the servo's 4.8 to 7.2 V range.
All grounds are tied together.

## Arduino code

Source: [`firmware/APAFDS_Gate_Controller/APAFDS_Gate_Controller.ino`](firmware/APAFDS_Gate_Controller/APAFDS_Gate_Controller.ino),
transcribed from Section 4.5 of the report (logic unchanged, comments added).

<p align="center">
  <img src="images/diagrams/control_flowchart.png" width="760" alt="Firmware flowchart">
</p>

```cpp
#include <Servo.h>

const int RC_PIN = 3;
const int BUTTON_PIN = 2;
const int SERVO_PIN = 4;
const int OPEN_ANGLE = 90;
const int CLOSED_ANGLE = 0;
const unsigned long BUTTON_OPEN_MS = 3000;

Servo gate;

void setup() {
  pinMode(RC_PIN, INPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  gate.attach(SERVO_PIN);
  gate.write(CLOSED_ANGLE);
}

void loop() {
  unsigned long pulse = pulseIn(RC_PIN, HIGH, 25000);

  if (pulse > 1500) {
    gate.write(OPEN_ANGLE);
  } else if (digitalRead(BUTTON_PIN) == LOW) {
    gate.write(OPEN_ANGLE);
    delay(BUTTON_OPEN_MS);
    gate.write(CLOSED_ANGLE);
  } else {
    gate.write(CLOSED_ANGLE);
  }

  delay(20);
}
```

| Element | Explanation |
|---------|-------------|
| `pulseIn(RC_PIN, HIGH, 25000)` | Measures the HIGH time of the 50 Hz pulse in us. The V6X repeats the pulse every 20 ms; the 25 ms timeout returns 0 if no pulse arrives. |
| `pulse > 1500` | Threshold midway between the two switch positions (about 1000 and 2000 us). |
| Button branch | Runs only when the RC pulse is not above 1500 us. Opens the gate, waits 3 s, closes it. |
| Default branch | Gate closed, which is also the result when the signal is lost. |

## Implementation and methodology

The project was carried out in three stages.

| Review | Work completed |
|--------|----------------|
| Review 1 | Requirement analysis, system architecture, servo and gate concept, bill of materials and budget. |
| Review 2 | Payload prototype built: acrylic hopper, MG995 rotary gate and a push-button trigger with a 3 second timed open and auto close. |
| Review 3 | Payload controlled from the drone transmitter. A toggle switch on the Skydroid T12 opens and closes the gate through the R12 receiver, the CUAV V6X flight controller and the Arduino Nano. The push button is retained only as a backup. |

**Mechanical design.** The MG995 stands inside the acrylic box on a spacer stack, and a flat acrylic gate plate is
screwed directly to the servo horn. The servo shaft acts as the hinge, so a 90 degree rotation swings the plate
sideways and uncovers the opening. The complete payload, including the controller, regulators and battery pack,
weighs about 500 g without petals.

<p align="center">
  <img src="images/renders/payload_gate_closed.jpg" width="440" alt="Render: gate closed">
  <img src="images/renders/payload_gate_open.jpg" width="440" alt="Render: gate open">
</p>
<p align="center"><em>3D renders (Blender Cycles) of the payload design: gate closed and gate swung open by 90 degrees.</em></p>

## Testing and results

Tests were carried out on the X500 V2 test bench, with the drone and payload powered and propellers removed.

| Test | Procedure | Observation |
|------|-----------|-------------|
| Transmitter control | T12 switch toggled up and down with the drone powered and propellers removed | Gate opens on switch up and closes on switch down every time |
| Signal path | Channel 7 checked in Mission Planner radio calibration | Channel swings between low and high values with the switch |
| Backup button | Push button pressed with the transmitter switch down | Gate opens for 3 s and closes automatically |
| Petal release | Hopper filled with rose petals and the gate opened | Petals fall freely through the opening |
| Power isolation | Servo cycled repeatedly while monitoring the Nano | No resets; servo supply is separate from the logic supply |
| Payload mass | Weighed before mounting, without petals | About 500 g |

The payload is well within the X500 V2's rated payload capacity of 1.5 kg (roughly one third of it).
These are bench results. A flight test with petal release is not part of the documented results.

## Demonstration video

[![APAFDS demonstration video](images/photos/transmitter_switch_up_gate_open.jpg)](https://drive.google.com/file/d/18mVeud-22SDxMVjZ5cGxqIF6tUuyjD_w/view?usp=sharing)

Watch the demonstration: https://drive.google.com/file/d/18mVeud-22SDxMVjZ5cGxqIF6tUuyjD_w/view?usp=sharing


The video is hosted externally because of GitHub file-size limits; see [`video/README.md`](video/README.md).

The bench video of the gate mechanism also plays on the [project website](https://apafds-drone-petal-dispenser.vercel.app/#demonstration).

## Project photographs

**Hardware**

<p align="center">
  <img src="images/photos/arduino_nano_wiring.jpg" width="320" alt="Arduino Nano with signal, button and ground wires">
  <img src="images/photos/lm2596_l7805_power_stage.jpg" width="320" alt="LM2596 buck converter and L7805 regulator">
</p>
<p align="center"><em>Inside the payload controller: Arduino Nano wiring (left), LM2596 buck converter and L7805 regulator (right).</em></p>

**3D renders of integration** (not photographs of a flight)

<p align="center">
  <img src="images/renders/payload_mounted_on_x500v2.jpg" width="440" alt="Render: payload mounted under the X500 V2">
  <img src="images/renders/intended_inflight_release.jpg" width="440" alt="Render: intended in-flight petal release">
</p>
<p align="center"><em>Payload mounted under the X500 V2 (left) and the intended in-flight petal release (right).</em></p>

## Future improvements

These are proposed in the report and are **not implemented**.

- Trigger the release automatically at a GPS waypoint using an ArduPilot mission command, removing the need for manual switching.
- Variable release rate using partial gate angles for longer, gentler petal showers.
- A lighter hopper, and powering the payload from the flight battery to reduce mass and increase flight time.
- A petal level sensor and camera-based target alignment for higher precision.

## Repository structure

```
.
├── README.md
├── docs/
│   ├── APAFDS_Final_Report.pdf          Original project report
│   ├── TECHNICAL_DOCUMENTATION.md       Signal chain, power, wiring, mechanics, tests
│   └── VERIFICATION_CHECKLIST.md        Items to confirm before publishing
├── presentation/
│   └── APAFDS_Final_Review.pptx         Original final review slides
├── firmware/
│   ├── README.md                        Build, pin map, behaviour
│   └── APAFDS_Gate_Controller/
│       └── APAFDS_Gate_Controller.ino   Arduino Nano sketch
├── hardware/
│   ├── circuit/APAFDS_Circuit_Diagram.png
│   └── components/COMPONENTS.md
├── images/
│   ├── photos/                          Bench and hardware photographs
│   ├── renders/                         Blender renders
│   └── diagrams/                        Architecture and flowchart
├── video/
│   └── README.md                        How the demonstration video is hosted
├── src/                                 Website source (React, TypeScript, Tailwind CSS)
├── public/                              Website images, video and downloads
└── WEBSITE_README.md                    How to run and edit the website
```

## Team and guide

| Name | Register number |
|------|-----------------|
| Mathiyazhagan M | 23BAI1002 |
| Karthikeyan Arun | 23BAI1327 |
| Mithin Sagar S | 23BAI1365 |
| Manju Varshikha | 23BAI1419 |

**Guide:** Dr. Maria Anu V.

## Academic information

| Item | Detail |
|------|--------|
| Project title | Autonomous Precision Aerial Floral Dispensing System (APAFDS) |
| Degree | Bachelor of Technology in Computer Science and Engineering (Artificial Intelligence and Machine Learning) |
| School | School of Computer Science and Engineering |
| Course | BCSE428L, Fall Semester 2026-27 |
| Category | Hardware prototype: Embedded Systems and Unmanned Aerial Vehicle (UAV) payload integration |
| Report date | October 2026 |

## References

1. Holybro, "X500 V2 ARF Kit", product specifications.
2. CUAV, "Pixhawk V6X Flight Controller", product documentation.
3. ArduPilot Dev Team, "ArduCopter Documentation: Servo and RC Pass-through Outputs", ardupilot.org.
4. Arduino, "Arduino Nano Hardware Reference" and "Servo Library Reference", arduino.cc.
5. Texas Instruments, "LM2596 SIMPLE SWITCHER Power Converter Datasheet".
6. STMicroelectronics, "L78 Series Positive Voltage Regulators Datasheet".
7. TowerPro, "MG995 High Speed Metal Gear Servo Specifications".
8. Skydroid, "T12 Remote Controller and R12 Receiver User Manual".
9. Government of India, Ministry of Civil Aviation, "The Drone Rules, 2021".
