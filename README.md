# Who Gets the Credit? How AI Chatbots Use USA TODAY Journalism

Interactive web presentation for the Carnegie Mellon Heinz College capstone with USA TODAY (final presentation, December 7, 2026).

Team: Jun Wang · Michael (Yichen) Ji · Charlie Sun · Edison (Disheng) Lu · Yuxian Bie · Sandy Yang

## Open it

- **Online:** the GitHub Pages link for this repository (Settings → Pages), or
- **Offline:** download the repo and double-click `index.html`. No build step, no install. (Fonts load from Google Fonts when online; it falls back to system fonts offline.)

## Presenting

| Key | Action |
|---|---|
| `→` `Space` `Enter` / click right side | Next slide |
| `←` / click left edge | Previous slide |
| `N` | Show / hide speaker notes (speaker, timing, exact numbers) |
| `O` | Slide overview (jump to any slide) |
| `F` | Full screen |
| `Home` / `End` | First / last slide |

Link to a slide directly with `#<number>`, e.g. `index.html#8`. Add `?static` to the URL to turn off animations (useful for screenshots or printing to PDF).

A PDF export of every slide is in `Who-Gets-the-Credit.pdf`. To make a fresh one, open `index.html?static` in Chrome and print to PDF (landscape, no margins, background graphics on).

## Storyline (34 slides + 5 appendix, about 32 minutes)

Each part opens with a numbered section slide, so hand-overs are clear.

1. **Project background (~5 min):** team; agenda; project background and our three questions; executive summary (no numbers; those come in Part 3).
2. **Methodology (Michael, ~8 min):** where the pipeline started and four areas to improve; one solution per area (reader-style questions; many workers in guest mode; retry, resume and replace; clear labels and closeness scores); one command that runs it all; the pipeline today.
3. **Data and findings (~10 min):** what we set out to test (five questions mapped to findings); our data; seven findings (why zero; Yahoo and AOL get the credit; copies doubled; Yahoo to AOL; an unknown copy site; our exact words and why that matters; who else gets cited).
4. **Limitations (~1.5 min):** no API access, so a browser in guest mode: fragile capture, rate limits, not most users. The ask: API keys and accounts.
5. **Recommendations (~3 min):** five recommendations on one slide, framed as "based on what we have learned so far."
6. **Next steps (~1.5 min):** main-source attribution, Google AI Overviews, a daily pipeline with trend reports.
7. **Thank you and questions.** Appendix: method, question-generation prompt, backup answers to "why zero?", sources.

## Scripts

Full speaking scripts, with Q&A prep, are in [`scripts/`](scripts/):

- [Limitations and Next steps (Sandy)](scripts/sandy-bottlenecks-next-semester.md): slides 28–29 and 32–33

## Data and sources

All findings come from the team's analysis of 3,988 ChatGPT guest-mode answers collected Nov 23–24, 2026. External context is cited on the slides and in Appendix D. Slides use short phrases; fuller explanations are in the speaker notes (press N).
