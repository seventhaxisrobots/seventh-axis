---
title: Privacy notice for Kata
description: How Kata, Kata for Windows and the Kata connector for Claude collect, use and protect personal data, in line with Malaysia's Personal Data Protection Act 2010.
updated: 2026-11-29
---

# Privacy notice for Kata

How Kata collects, uses and protects personal data, in line with Malaysia's Personal Data Protection Act 2010. This covers Kata on the web (kata-seventh-axis.vercel.app, including the public demo), Kata for Windows, including the version in the Microsoft Store, the bridge, and the Kata connector for Claude. The website has its own [privacy notice](/privacy).

Effective 29 November 2026 · Version 2026-11-29

## 1. Who we are

{{legalEntity}} ("Seventh Axis", "we", "us"), based in Kuala Lumpur, Malaysia, is the data user responsible for the personal data described here under the Personal Data Protection Act 2010 ("PDPA"), as amended by the Personal Data Protection (Amendment) Act 2024. Where your employer runs a Kata workspace, we process your data to provide Kata to them, under our agreement with them.

Questions or requests about your data: [{{email}}](mailto:{{email}}).

## 2. What we collect

### Your account

Your email address, your name if you give it, your workspace and your role in it. You sign in with a password or a one-time code sent to your email.

### Your workspace

What you and your team create in Kata: cells, programs, the instructions you typed to make them, approvals and our replies, runs and their outcomes, robots and their pairing, and the team. Every approval, run, stop and change to a cell or robot is kept in an audit log with who did it and when.

### Your robots

While a bridge is paired, it sends the robot's state to Kata (position, safety mode, program status) so the twin can follow it and runs can be recorded.

### Instructions you give Kata

The instructions you type or say are sent to our planning service to write a program. If you use the microphone, your browser's or Windows' own speech service turns speech into text; we never receive audio.

### Kata for Windows

Kata for Windows keeps a copy of your workspace on your PC so it opens offline, in the app's data folder, per person. Signing out deletes that person's copy. It also runs a small server on your PC (127.0.0.1) so Claude on the same PC can show your work in Kata; it accepts only requests carrying this PC's key.

### Claude

If you connect Claude to Kata, Claude acts as you through the connector: it can read your workspaces' cells and programs, simulate plans and save programs. What you say to Claude is handled by Anthropic under its own terms. Claude never sees your password, and it can't approve a program or move a robot.

### Technical data

Our servers receive your IP address and basic browser or app details. We use the IP address briefly to limit abuse, for example of the public demo's planner. Our hosting provider keeps short-lived access logs for security.

## 3. Why we use it

- To provide Kata: sign you in, plan, simulate and save programs, review and approve them, and run them on your robots.
- To keep a record of who approved and ran what, for safety and to meet our obligations under your service agreement.
- To support you, and to investigate a safety report or an incident.
- To run, secure and fix the service.
- To meet legal obligations and respond to lawful requests from authorities.

We rely on our agreement with you or your employer, and on what is necessary to provide the service you ask for.

## 4. Who we share it with

We don't sell personal data. We share it only with service providers that process it for us, under contract:

| Provider | What they do | Where |
| --- | --- | --- |
| Vercel Inc. | Hosts Kata and runs its server functions | United States and global edge network |
| Supabase, Inc. | Sign-in, the workspace database and live robot updates | The region we select for the database |
| Google LLC (Gemini API) | Turns instructions into robot programs | United States and other Google locations |
| Upstash, Inc. | Short-lived counters that limit abuse | The region we select for the database |

Please don't type personal or confidential information into an instruction. Depending on the service tier we use, Google may use content sent to the Gemini API to improve its products, as set out in Google's terms.

## 5. Transfers outside Malaysia

Our providers process data outside Malaysia. We choose providers with appropriate security and contractual safeguards so that your data is protected to a standard comparable to the PDPA, as section 129 of the Act requires.

## 6. How long we keep it

- Your account and workspace: while your workspace is active. When you or your workspace's owner ask us to delete them, we do, except records we must keep by law or under your service agreement, such as the audit log of approvals and runs.
- Rate-limit counters: minutes.
- The workspace copy in Kata for Windows: until you sign out or uninstall.

## 7. Your rights

Under the PDPA you can ask for a copy of the personal data we hold about you and ask us to correct it; withdraw your consent, or ask us to stop or limit processing; ask us to transmit your data to another data user where technically feasible; and complain to the Personal Data Protection Commissioner (Jabatan Perlindungan Data Peribadi). Email us to use any of these rights. We'll reply within 21 days, as the PDPA requires. If your employer runs your workspace, we may need to involve them.

## 8. Security and breaches

Workspaces are kept apart by row-level security in the database. A paired bridge keeps an encrypted sign-in token on its PC, never a password, and every run on a real arm needs a signed approval the bridge checks itself. If a data breach is likely to cause significant harm, we will notify the Commissioner and, where required, the people affected, as the amended PDPA requires.

## 9. Children

Kata is for businesses and isn't directed at anyone under 18.

## 10. Changes

We'll update this notice when our practices change and show the new effective date at the top.
