---
title: Getting started
description: What Kata is, how a job goes from words to motion, and the roles in a workspace.
---

# Getting started

Kata turns a plain-language instruction into a program for a Universal Robots arm. It plans the job, checks every move in a digital twin of your cell, sends it to Seventh Axis, who approve it within 10 minutes, and only then runs it on the arm through a small program next to the robot, the bridge.

*Kata* is Malay for "word" and Japanese for a rehearsed movement.

## Try it without an account

Open the [public demo](https://kata-seventh-axis.vercel.app/demo). It loads the demo cell, a UR10e with a conveyor, two pallets, a reject bin and a CNC machine with a parts table, and you can plan and simulate as much as you like. Nothing you do there reaches a robot.

## How a job goes from words to motion

1. **Pick a cell.** A cell is the robot and everything around it: stations, parts, signals and how it's safeguarded. See [Cells](/docs/cells).
2. **Say what you want.** "Stack the red boxes on pallet A, three high." See [What you can say](/docs/what-you-can-say).
3. **Kata plans it.** The instruction becomes a list of steps in Kata's [step language](/docs/step-language).
4. **The simulator checks it.** Reach, joint limits, collisions of the whole arm, payload, fit, fragile parts and safeguarding speeds. What it can't fix goes back to the planner before you see the plan. See [Simulation](/docs/simulation).
5. **You save it as a program** and send it for approval. Programs are saved per cell and per workspace.
6. **Seventh Axis approves it.** We review every program within 10 minutes, at any hour, and approve it or reply with what's wrong. Only a clean program can be sent, and only on a cell whose safety validation we've signed off. See [Approving and running](/docs/approving-and-running).
7. **You start a run, and someone at the cell confirms it.** The run waits at the bridge PC until a person who can see the robot types `START`. Then the arm moves.

## Workspaces and roles

Your cells, robots, programs and runs live in a workspace. Each member has a role:

| Role | Can |
| --- | --- |
| Owner | Everything: edit cells, pair bridges, invite people, record the cell's safety validation, send programs for approval and start runs |
| Operator | Plan, save and send programs for approval; start approved runs; edit cells |
| Viewer | See cells, programs and runs |

## Where to go next

- New to the language? Start with [What you can say](/docs/what-you-can-say).
- Setting up a real cell? Read [Safety](/docs/safety) and [The bridge](/docs/bridge) first.
- Working with Claude? See [Claude connector](/docs/claude-connector).
