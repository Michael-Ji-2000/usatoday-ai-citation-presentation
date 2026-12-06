# Script: Limitations and Next steps (Sandy)

Slides 28–29 (about 1.5 minutes) and 32–33 (about 1.5 minutes), read aloud at a normal pace. Text in *[brackets]* is a stage note, not something to say.

---

## Slide 28: Part 4 section slide (about 5 sec)

> Thanks, *[Charlie/Yuxian]*. Now, what held the measurement back, and what would help.

## Slide 29: Limitations (about 1.5 min)

> Our main limitation was access. We had no API key, so we automated a real browser in ChatGPT's logged-out guest mode. That causes three problems.
>
> **Fragile capture.** We read the sources from ChatGPT's page. ChatGPT doesn't document that page, so when its design changes, our capture code has to be rewritten. And any source we miss means a copy we didn't count, so our rates are lower bounds. The real numbers are likely higher.
>
> **Rate limits.** Guest browsers are rate-limited more strictly and get blocked often. Each story takes about 45 seconds, so a full run takes days. Separately, the free AI service that writes our questions caps out at about 1,200 to 1,500 a day.
>
> **Limited coverage.** OpenAI reports about 900 million weekly users, and that count is logged-in users. Its own research calls logged-out users a minority. So we tested the minority view, and we couldn't test other AI tools at all.
>
> So our ask is simple: API keys and accounts. The API returns answers and sources as clean data, in hours instead of days.
>
> Now Edison will walk through our recommendations.

---

## Slide 32: Part 6 section slide (about 5 sec)

> *[After Edison's recommendations]* Finally, next steps: where the next round of this work should go.

## Slide 33: Next steps (about 1.5 min)

> Three extensions to the analysis.
>
> **Source.** Right now we know whether ChatGPT read a copy of our story. Next: identify the main source behind each answer, and whether it is USA TODAY or a partner.
>
> **AI tools.** We tested guest-mode ChatGPT. But the biggest competitor for the click isn't another chatbot. It's Google's AI summary at the top of search results. Once readers see it, very few click further; Pew found only 1% click a link inside it. So the next round should focus on Google AI Overviews.
>
> **Cadence.** This semester was one backfill of 2025 and 2026 stories. Next: run the pipeline every day as a routine, with weekly or monthly trend reports, so USA TODAY can watch this over time.
>
> The pipeline and instructions are all on GitHub, so whoever picks this up doesn't start from zero. With that, thank you.

---

## Q&A prep

**"You only tested guest mode. Are your findings wrong?"**
Probably not by much. One industry study (AdLift) found logged-in and logged-out ChatGPT answers named the same brands about 90% of the time; the main difference was that logged-out answers were shorter. But nobody has tested it for news credit, which is why it's the first thing to check once there's access.

**"Why not just check our server logs?"**
That's one of our recommendations. Logs show which usatoday.com pages AI bots request. Our method shows what readers actually see, including copies on Yahoo and AOL, which never touch USA TODAY's servers. Together they give the full picture.

**"Why not just use the API instead of a browser?"**
We'd like to: it's faster and returns sources as data. The trade-off is that API answers may not match what a reader sees on chatgpt.com, so run the same stories both ways and compare.

**"Why zero?"** See Appendix C (slide 38).

## Sources for the numbers

- 900M weekly users, logged in only: TechCrunch, "ChatGPT reaches 900M weekly active users," Feb 27, 2026.
- Logged-out users are a minority: Chatterji et al., "How People Use ChatGPT," OpenAI and NBER working paper, Sep 2025.
- 1% click a link inside an AI summary: Pew Research Center, Jul 22, 2025.
- About 90% overlap logged in vs. logged out: AdLift, "Logged In or Logged Out: Do AI Platforms Choose Different Brands to Recommend?" (industry study; Q&A only, not on a slide).
- 45 seconds per story, 1,200–1,500 questions a day: the `ai-search` pipeline README.
