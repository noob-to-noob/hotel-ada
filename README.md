# Hotel Ada

![Hotel Ada](cover.jpg)

OpenAI says about 70 GPT-Ada agents built a program in two days, and it passed over 98% of its tests. We can't use GPT-Ada, it is invite only. But the program is public. So we gave it a job in a hotel.

**[▶ Open the hotel in your browser](https://noob-to-noob.github.io/hotel-ada/)** · [Watch the cartoon](https://youtube.com/shorts/1sM-Yl5mDuU) · [All 107 answers](test/ANSWERS.md)

## The answers are real

| We asked | It said | We expected |
|---|---|---|
| 5 December, for a British guest | `12/5/2026` | `05/12/2026` |
| 1234.5 euros, for a French guest | `€1,234.50` | `1 234,50 €` |
| The day of the week in Spanish | `Thursday` | `jueves` |

The program is [jillclimb](https://github.com/openai/jillclimb), an experimental JavaScript engine by OpenAI. We used its public web demo on 25 December 2026. It can change after that. To be fair: 70 of our 107 answers were the same as in Node, and it can do things Node can't, like saving a running program and waking it up later.

## The cartoon

The hotel and the guests have no 3D models. `src/scene.js` is one long formula, `src/main.js` moves faces, camera and the board. `time.json` holds the lines and how open the mouth is.

To run it on your computer: `python3 -m http.server 8000` in this folder, then open http://localhost:8000. It needs a real graphics card.

Not affiliated with OpenAI. The font on the board is Inter (SIL Open Font License).

> **Noob note.** Passing the test is not doing the job.

---
**[More things a noob asked an AI to build](https://github.com/noob-to-noob)** · [The channel, AI, Noob to Noob](https://www.youtube.com/@AINoobToNoob) · [New to GitHub? Start here](https://github.com/noob-to-noob/start-here)
