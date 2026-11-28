---
title: What you can say
description: Instructions Kata understands, in English, Bahasa Malaysia and Chinese, with examples.
---

# What you can say

Talk to Kata the way you'd brief a colleague at the cell. It turns what you say into steps, checks them, and tells you in a sentence or two what it will do, including anything it left out and why.

## Tasks

- "Stack the red boxes on pallet A, three high."
- "Tend the CNC."
- "Sort by colour."
- "Put the damaged boxes in the reject bin."

## Loops and production

- "Do that five times."
- "Palletize the conveyor onto pallet A, two layers."
- "Run production." Kata builds an endless loop that swaps a full pallet or bin when it fills. A loop that comes back to where it started exports as a real URScript loop.

## Signals

- "Wait for door closed, then turn on the lamp."
- "Pulse the stamp output for half a second."

Signals are named on the cell. If you mention one that doesn't exist yet, Kata adds it and says so.

## Paths

- "Trace a zigzag on the parts table" for glue, sealant or inspection.
- "Sand the top of the table in a spiral."

## Handling parts

- "Pick up the red box and hold it facing the front."
- "Turn the blue box on the pallet a quarter turn."
- "Flip the red box." "Lay it on its side."
- "Pick the billet up from the side and put it in the bin."
- "Show the part to the camera." "Inspect all sides."
- "Tilt it 30 degrees forward and pour, then come back."

## Moving the arm

- "Move up 5 cm." "Turn the base 45 degrees clockwise."
- "Remember this spot as load … go back to load."
- "Lower it until it touches the table."

## Force and contact

- "Press the pin into the fixture."
- "Screw the cap on."
- "Push the billet over to the next slot."

Contact is simulated with nominal forces, so watch the first run of any of these on the real arm.

## Working beside people

Only in a [collaborative cell](/docs/cells):

- "Hand it to me." The arm holds the part out and lets go when you pull.
- "Let me move it." Freedrive, so you can guide the arm by hand.

## The cell itself

- "New cell with a UR5e."
- "Add a pallet on the left."
- "Use a vacuum gripper."

## When Kata says no

Kata won't plan something it can't do safely or that the cell doesn't allow. It tells you why and, where it can, offers an alternative:

- a part heavier than the arm's payload ("it needs a forklift, two people or a bigger arm");
- stacking on a fragile part;
- hand-over or freedrive in a fenced or scanner-guarded cell.

If an instruction is truly ambiguous, it asks one short question instead of guessing.
