# Results review — every Thursday night (scheduled task)

Repository: `hassaanalalosy-ctrl/creativia-science` (@creativia.sci only; never touch @creativia.mag, Metricool brand 7656023).
Metricool brand/blog id: **7909822**, timezone Asia/Baghdad.

## Goal (owner, 24 Dec 2026)
**100,000 views on a reel.** The topics and the way of writing are changed every week until we find what gets there. The best reel so far (24 Dec 2026) is 16,278 Instagram views, so report the distance honestly and never promise the number.

## Steps
1. Attach the repo with push access (add_repo), `git clone --depth 1` it, read `log/schedule.json`, `log/posted.md`, the last `log/insights.md` and the reel specs (`posts/*/reel.json`) and post specs (`posts/*/spec.json`) of the last 30 days.
2. Load the Metricool tools (ToolSearch "metricool"). Call getAnalyticsAvailableMetrics for Instagram and Facebook, then getAnalyticsDataByMetrics for the last 7 days and the 7 days before that (for comparison), plus the reels of the week before, because reels keep growing after a few days: per post and per reel — reach, views/plays, average watch time or retention if available, likes, comments, saves, shares, follows gained. Also the account's follower growth.
3. Match every published item to its spec (by date and id) to know its topic, science category, format (reel / carousel type / single), mode (light/dark), hook line (the first beat `show` of a reel, the cover title of a post), length, music mood, posting day.
4. Read `guide/ALGORITHM.md` first. For every reel compute likes per reach, sends (shares) per reach, average watch, share of the reel watched and skip rate, and compare them with its targets; report rates, not only views. Update its numbers table when there are at least 7 new reels, and once a month check whether Instagram, Meta or TikTok announced a ranking or labelling change. Then analyse:
   - **Hooks**: which first lines got the most views and the best watch time? What do the winners have in common (question / "what if" / number / myth / shock)? Quote the top 3 and the weakest 3.
   - **Science categories**: which categories (space, human body, physics in daily life, animals, inventions, health, news...) bring the most comments, saves and shares? Which bring the least?
   - **Comments**: if comment texts are available, what do people ask or argue about? Which topics start conversations? List requested topics.
   - **Formats**: reels vs carousels vs single posts; light vs dark; reel length vs watch time.
   - **Timing**: anything clear about weekdays.
   Only call something a pattern if it appears in at least 2 items. Say when the data is too small to conclude.
5. **Decide and change (no approval needed for topics and writing).** Take the best reel of the last 14 days on each network.
   - If any reel passed 100,000 views: work out what it did (topic, first line, first picture, story shape, ending) and plan more of exactly that.
   - If not: rewrite `log/topics.md`. Drop the topic types and hook shapes that stayed under the median of their week twice, keep what beat it, and add new ones to test.

**Standing rules from the owner (31 Dec 2026 and 1 Jan 2027):**
- Judge a winner by its **formula, not its topic**. When a reel wins, write down what it did (the habit people defend, the first picture, the experiment number, the turn, the ending) and carry that formula to other parts of life. Do not fill the plan with the winner's category: at most 2 of the 7 reels in the same category (for example cooking).
- When a reel gets many comments, ask the owner to read them (Metricool gives no texts), and plan a **part 2** that answers the strongest objections with respect, within the next few days.

   `log/topics.md` holds: `## This week's bet` (one sentence: what we are testing and why), `## Next 7 reels` (for each: topic, exact first line in light Iraqi, first picture, the reason a viewer would send it or comment, 2 sources), `## Dropped` (topic or hook, its numbers, the date) and `## Tests so far` (one line per week: the bet, best views, median views, verdict). About 4 of the 7 follow what already works and 3 are new tests. Change only one or two things a week, so the numbers can tell what worked. Never repeat something in `Dropped` or a topic in `log/posted.md`. Leave out reels that are already scheduled.
6. **Look at the style too** (owner, 25 Dec 2026: keep developing it and find what is wrong). Take 8 frames from each reel of the week, enlarge hands, faces and captions, note mistakes, and see where people leave (average watch time against the scene at that second). Write the 3 most useful changes at the top of `log/style-notes.md`. The style itself stays style 2.
7. Write `log/insights.md` (replace the previous content, keep a short "previous period" summary line at the bottom):
   - `## Do more` and `## Do less` — short, concrete lines the daily task can follow (e.g. "hooks that start with a number", "more space topics", "fewer myth carousels").
   - `## Best hooks` and `## Topics people asked for`.
   - `## Suggestions for the owner` — anything that would change the plan, the posting time, the voice, the identity or the volume. These are NEVER applied automatically.
   Commit "Insights <date>" and push.
8. Reply in Arabic only (this is what the owner reads), 6 to 9 short lines — the best reel and its views against the 100,000 goal, the median, last week's bet and whether it worked, the 2 or 3 strongest findings, what the daily task will now do more and less, and any suggestion that needs his decision.

## Limits
Topics, hooks and the shape of the script may change every week. Do not change the schedule, posting time, number of reels/posts, the voice, the music library, the drawing style or the identity. Do not create, edit or delete Metricool posts.
