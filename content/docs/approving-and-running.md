---
title: Approving and running
description: How Seventh Axis approves a program, how a run is started and confirmed at the cell, and how it's stopped and recorded.
---

# Approving and running

A program on its own never moves a robot. It has to pass every gate below, in order.

## Before the first run on a cell

The cell needs a **safety validation record**: the risk-assessment reference, the safeguarding mode, the controller's safety-configuration checksum read from the pendant, and who validated it and when. We record most of it with you when we build the digital copy of your cell during onboarding, and **Seventh Axis signs it off**, with a second factor, before any run on that cell on a real robot.

The sign-off is tied to the cell as it was submitted. Editing the cell's layout or safeguarding in Kata means it has to be validated again. Kata can't yet read the controller's own safety configuration, so after any change to it, record a new validation.

Robots marked as URSim on this PC (127.0.0.1) skip this gate, since a simulator moves no arm.

## Sending a program for approval

A program that simulated cleanly can be sent for approval from its page. A program with problems can be saved, but never sent.

**Seventh Axis reviews every program within 10 minutes, at any hour.** We watch the full simulated run against your cell and read the script. Then we either:

- **approve it** for that cell's robot. The approval is bound to the program's script: change one step and it needs approving again; or
- **send it back** with what's wrong, in plain words, on the program's page.

If a program we approved goes wrong because of Kata, we're liable, as set out in your service agreement.

## Starting a run

On an approved program's page, an owner or operator of the workspace chooses **Run** on the robot. Kata then:

1. checks the program is approved and unchanged;
2. checks the cell's safety validation is current;
3. signs a run for **one run of this program on this robot**. It's bound to the program's script, expires after five minutes and can be used once.

## Confirming the start at the cell

The run goes to the bridge, which checks the signature, the script, the robot and the expiry again, and that the controller's safety mode is Normal or Reduced. Then it waits.

**The run starts only when someone at the bridge PC types `START`.** The bridge PC must be at the cell with a clear view of the robot, so the person confirming can see the whole workspace. Only then does the bridge power on the arm, release the brakes and start the program.

If nobody confirms within the five minutes, the run lapses: choose Run again. The program stays approved.

## Stop is not an emergency stop

The **Stop** button in the app sends a controlled program stop over the network. It isn't safety-rated, and it can't reach the robot if the network, the bridge PC or the controller's network service fails. The emergency stop is the red button on the pendant and the ones wired at the cell.

## During a run

- The program checks force and, after a grip, that a part is there. On a real arm a failed check stops the program and shows a message on the pendant.
- A protective stop, safeguard stop, e-stop or fault on the controller ends the run. Clear it on the pendant; the run can't be resumed. Start a new run.
- Once a program is on the controller, it keeps running if the internet or the bridge link drops. Use the e-stop.

## Every run is recorded

Approvals, replies, run outcomes including stops, robot and pairing changes, cell edits and validation reviews go to an append-only audit log. Workspace owners can read their own.
