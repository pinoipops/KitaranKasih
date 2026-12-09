# KitaranKasih — Executive Review

*Prepared 8 December 2026 from the product as built (live prototype and source). No user research or market data was available, so anything marked "assumption" is untested.*

## 1. Verdict in one paragraph

KitaranKasih is a Malay-language, private-by-default companion that helps couples understand the menstrual cycle together. Its real job is not tracking. It is giving the husband the knowledge and the words to support his wife, and giving the wife a way to be understood without repeating herself. The idea is sound and under-served in Malay. As a prototype it is polished and honest about its limits. The two things that decide whether it becomes a product are (1) whether two people can actually use it together, which today they cannot, and (2) whether husbands come back to it after the first week.

## 2. Purpose

**What it is for:** to turn cycle information into empathy and action.

- It shows where she is in the cycle (day, phase, when the next period may start), clearly marked as an estimate.
- It tells the husband what that phase may feel like and what he can do: a daily checklist, small gestures, and ready-to-use sentences in plain Malay.
- It lets her log mood, energy, sleep and symptoms, and choose what, if anything, is shared with her husband.
- It is explicit that it is **not** a medical device, fertility planner or diagnostic tool.

**What it is not for:** contraception, conception timing, diagnosis, or replacing a doctor. This boundary is a strength and should stay.

## 3. Who needs it most

Ranked by how much the product changes their situation (assumption: based on the product's design and general knowledge, not interviews).

| Rank | Who | Why they need it | What they get |
|---|---|---|---|
| 1 | **Husbands who want to help but don't know how** (newly married, or married for years without ever being taught) | Cycle education is rarely given to men, and the topic is often awkward in Malay-Muslim households. Good intentions turn into guesses, and guesses into friction. | A plain-language explanation, concrete actions for today, and sentences they can say out loud. |
| 2 | **Wives who are tired of explaining** | The emotional load of being understood falls on them. A neutral third party ("the app says this phase can feel like…") lowers the stakes of saying it. | A shared reference and a private log they control. |
| 3 | **Newlyweds and couples in the first years** | Habits form early. Learning each other's rhythm before resentment builds is the highest-leverage moment. | A low-pressure way to start the conversation. |
| 4 | Women with strong cycle-related symptoms | The log and trend charts can help them describe patterns to a clinician. | Records. **Not** a diagnosis, and the app must keep saying so. |

**Who does not need it:** people wanting fertility optimisation, medical-grade tracking, or contraception. Existing cycle trackers serve them far better, and this product should not drift that way.

## 4. Why it could win

- **Language and culture:** Malay, respectful of the audience, with a husband-support angle that mainstream cycle apps do not have.
- **Privacy posture:** data stays on the device, notes are private by default, and nothing is sent to a server. This builds trust and avoids most data-protection risk.
- **Honest framing:** estimates are marked, disclaimers are plain, and the app does not pretend to be a clinician.
- **Low friction:** no account, no install friction (web), works on a phone.
- **Craft:** the prototype now has a coherent type system, accessible controls and a clear daily view.

## 5. Risks and gaps (be direct)

1. **It is a single-device product.** There is no backend, so "sharing with partner" only works if both people use the same phone or browser. The core promise, two people understanding each other, is therefore only half delivered. This is the biggest gap.
2. **Retention is unproven.** Husbands must come back daily. Nothing yet pulls them back: no reminders, no "today for him" notification, no streak or reward. Expect a first-week spike and a drop-off.
3. **Estimates can mislead.** Phases are calculated from calendar averages. With irregular cycles, stress, breastfeeding, PCOS or perimenopause the day-and-phase view can be wrong. The asterisk and footnote help, but a husband may still treat "Fasa Luteal*" as fact.
4. **Risk of stereotyping.** Copy such as "she may be more sensitive" can be read as "she is moody". The guidance already says to ask rather than assume. That framing must be protected in every future edit and tested with real wives.
5. **Consent and power.** In some households the husband could pressure access to her log. "Private by default" is an in-app view control, not encryption; anyone using the same browser profile can read the data. This is disclosed in setup but is a real limitation.
6. **Data loss.** Clearing browser data erases everything. There is export and import, but users rarely back up.
7. **Not validated.** There has been no testing with real couples, no clinical or religious-scholar review of the guidance text, and no usability test with non-technical users.

## 6. What to do next (in order)

1. **Talk to 8–10 couples** (mix of newlywed and long-married, including wives alone) before building more features. Test: do husbands understand the Hari Ini page in five seconds, and would wives actually enable sharing?
2. **Decide the partner story.** Either a minimal sync (a shared link or invite code with a small backend, end-to-end encrypted if possible) or an honest "one shared device" positioning. Do not leave it ambiguous.
3. **Add one retention loop** for husbands, such as an optional daily reminder with the single most useful action for that day.
4. **Have the guidance text reviewed** by a clinician and, where relevant, a religious advisor, and keep a short note of the review in the repo.
5. **Harden the estimate:** show a confidence cue for irregular or short histories, and make "log your period" the primary action when data is thin.
6. **Back-up nudge:** a periodic prompt to export data, or optional encrypted cloud backup.

## 7. Success measures to track (once there are users)

- Husband returns on at least 4 of 7 days in week 2.
- Share of wives who turn partner sharing on.
- Share of users who log a period within 7 days of first opening the app.
- Qualitative: "Did this make a conversation easier?" asked at day 14.

## 8. Bottom line

The purpose is clear and worthwhile, the audience is real, and the prototype is credible. It is ready to be put in front of couples, not yet ready to be called a product. Validate with people, resolve the two-person problem, then invest in growth.
