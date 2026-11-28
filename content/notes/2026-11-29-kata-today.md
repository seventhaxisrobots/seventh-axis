---
title: Kata today: AI-written robot programs, tested in our sandbox and approved by us
description: What Kata does now, what it costs, and where it runs: the sandbox, approval by Seventh Axis within 10 minutes, a digital copy of your cell, RM100 per cell per month, Windows and Claude.
date: 2026-11-29
time: 10:00
kind: Release
---

# Kata today: AI-written robot programs, tested in our sandbox and approved by us

Kata lets a language model program a robot arm, and makes that safe enough to use on a production line. This note sets out what Kata does today.

## You say it, an AI writes it

You describe the task in English, Bahasa Malaysia or 中文, the way your team already talks: "Stack the red boxes on pallet A, three high." Kata's planner, or Claude through the Kata connector, turns that into a program in Kata's step language.

## The AI tests its own work in our sandbox

Every program runs in Kata's sandbox first: a digital copy of your cell, with your arm, stations, parts and safeguarding. The sandbox checks reach, joint limits, collisions of the whole arm, payload, fit, fragile parts and speed limits. When something fails, it tells the AI which step and why, in plain words, and the AI fixes it and tries again. You only see a plan once it's clean. [How the sandbox checks a program](/notes/how-the-sandbox-checks-a-program) shows real examples.

## We approve it within 10 minutes

A clean program goes to Seventh Axis. We review every program within 10 minutes, at any hour: we watch the full simulated run against your cell and read the script. Then we approve it for your robot, or send it back with what's wrong.

If a program we approved goes wrong because of Kata, we're liable, as set out in your service agreement.

## Your cell, copied and yours to change

During onboarding we build a digital copy of your cell. After that it's yours to change in Kata: move a station, add a pallet, name a signal, change a part. A changed cell is validated again before it runs on a real arm.

## Every Universal Robots arm

Kata supports the whole Universal Robots range: UR3e, UR5e, UR10e, UR16e, UR20 and UR30. Other robots are coming.

## RM100 per cell, per month

One price, per robot cell. See [pricing](/pricing).

## Where it runs

- **In the browser.** The Studio and the app. The [demo](https://kata-seventh-axis.vercel.app/demo) is open without an account.
- **Kata for Windows.** The same app as a desktop program that keeps your workspace on the PC and opens it offline.
- **In Claude.** The Kata connector lets Claude read your cells, plan, simulate and save programs. The [Kata skills](https://github.com/seventhaxisrobots/kata-skills) teach it to program a cell, describe a cell, review URScript and troubleshoot. Claude can't approve a program or move a robot.
