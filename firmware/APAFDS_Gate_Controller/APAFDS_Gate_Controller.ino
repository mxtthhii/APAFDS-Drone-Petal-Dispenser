/*
  APAFDS - Autonomous Precision Aerial Floral Dispensing System
  Payload gate controller (Arduino Nano, ATmega328P)

  Source: transcribed from Section 4.5 "Program" of APAFDS_Final_Report.pdf.
  The logic, pin numbers, angles and timings are unchanged from the report.
  Only comments have been added.

  Behaviour
    - Reads the CH7 pulse (T12 switch -> R12 -> CUAV V6X AUX pass-through) on D3.
    - Pulse > 1500 us  -> gate OPEN  (servo to OPEN_ANGLE)
    - Pulse <= 1500 us -> gate CLOSED, unless the backup button is pressed
    - Button on D2 (active LOW, internal pull-up) opens the gate for 3 s, then closes it
    - No pulse at all  -> pulseIn() returns 0 -> gate stays CLOSED (safe state)

  Wiring (see hardware/circuit/APAFDS_Circuit_Diagram.png)
    D3  <- V6X AUX signal (CH7 PWM)
    D4  -> MG995 signal (orange)
    D2  <- push button to GND
    VIN <- L7805 5 V output; servo powered separately from the LM2596; all grounds common
*/

#include <Servo.h>

const int RC_PIN = 3;                          // RC pass-through PWM input
const int BUTTON_PIN = 2;                      // backup push button (active LOW)
const int SERVO_PIN = 4;                       // MG995 signal
const int OPEN_ANGLE = 90;                     // gate open (servo rotates 90 deg)
const int CLOSED_ANGLE = 0;                    // gate closed
const unsigned long BUTTON_OPEN_MS = 3000;     // backup button: open for 3 s

Servo gate;

void setup() {
  pinMode(RC_PIN, INPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  gate.attach(SERVO_PIN);
  gate.write(CLOSED_ANGLE);
}

void loop() {
  // Width of the HIGH pulse in microseconds; 0 if nothing arrives within 25 ms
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
