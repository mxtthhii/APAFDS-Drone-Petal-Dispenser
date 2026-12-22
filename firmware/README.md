# Firmware

`APAFDS_Gate_Controller/APAFDS_Gate_Controller.ino` is the Arduino Nano sketch from Section 4.5 of the
[project report](../docs/APAFDS_Final_Report.pdf). Logic, pin numbers, angles and timings are identical to the
report; only comments were added.

## Build and upload

1. Install Arduino IDE 2.x (the `Servo` library is bundled).
2. Open `APAFDS_Gate_Controller/APAFDS_Gate_Controller.ino`.
3. Select **Tools > Board > Arduino Nano** and the correct port.
4. Processor: **ATmega328P**. Choose "ATmega328P (Old Bootloader)" if the upload fails; this depends on the
   clone board and is not stated in the report.
5. Upload.

## Pin map

| Pin | Direction | Connected to |
|-----|-----------|--------------|
| D3  | Input  | V6X AUX output signal (CH7 PWM, about 1000 to 2000 us) |
| D4  | Output | MG995 signal wire |
| D2  | Input (pull-up) | Backup push button to GND |
| VIN | Power  | L7805 5 V output |
| GND | Common | V6X AUX ground, servo supply ground, L7805 ground, button |

## Behaviour

| Condition | Result |
|-----------|--------|
| CH7 pulse > 1500 us (switch up, about 2000 us) | Gate open (servo 90 deg) |
| CH7 pulse <= 1500 us (switch down, about 1000 us) | Gate closed (servo 0 deg) |
| No pulse (signal lost, reading 0) | Gate closed |
| Button pressed while RC pulse is not above 1500 us | Open for 3 s, then close |

Note: the button branch uses a blocking `delay(3000)`, so the RC input is not read during those 3 seconds.
This is how the reported code behaves and is kept as is.
