# Weekly Process Scanner

Scan my work tools to identify repeatable processes that should become Claude Code skills.

## What to do

You are running the weekly process scanner. Today is $CURRENT_DATE. Scan the past 7 days across all connected tools and produce a structured skill recommendation report.

### Step 1 — Gather raw activity

Pull recent activity from each source. For each, focus on actions I personally took or directed:

**Linear**
- Issues I created, commented on, or closed
- Recurring issue templates or labels I keep using
- Workflows I ran more than once (e.g., triage → estimate → assign)

**Notion**
- Pages I created or heavily edited
- Database entries I added (especially if the structure repeats)
- Templates I used or wish existed

**Slack**
- Threads where I gave the same explanation or answer multiple times
- Messages where I asked Claude / another tool to do something repetitive
- Recurring status updates or check-ins I wrote manually

**Gmail**
- Emails I wrote from scratch that follow a pattern (onboarding, follow-up, request, recap)
- Recurring email sequences
- Replies I copy-pasted or heavily reused

**Cowork sessions**
- Prompts I typed manually that could be a slash command
- Multi-step tasks I walked Claude through step-by-step
- Any sequence of tool calls I repeated across sessions

### Step 2 — Identify skill candidates

For each candidate process, evaluate it against these three criteria:
1. **Frequency** — Did it happen ≥2 times in 7 days, or is it clearly recurring weekly/monthly?
2. **Effort** — Does doing it manually take >2 minutes or require remembering steps?
3. **Consistency** — Is the output roughly the same each time, even if inputs vary?

Only surface candidates that pass all three.

### Step 3 — Output the report

Produce a report in this exact format:

---

## Weekly Process Scan — $CURRENT_DATE

### Skills to Build (Priority Order)

For each candidate, write:

**[Skill Name]** `/<suggested-command-name>`
- **What it does:** One sentence.
- **Trigger:** When should someone invoke this? (e.g., "After closing a sprint", "When onboarding a new contractor")
- **Inputs it needs:** List any variables the skill needs from the user (e.g., `$PERSON_NAME`, `$PROJECT_URL`)
- **Steps it automates:** Numbered list of what it does end-to-end
- **Source:** Where you saw this pattern (tool + specific example)
- **Effort to build:** Low / Medium / High

---

### Already-Covered (skip building)
List any patterns you found that are already handled by an existing skill or Claude behavior.

### Not Worth Automating
List patterns that were frequent but too context-dependent or too fast to be worth a skill.

---

After producing the report, ask me: "Want me to scaffold any of these skills now?"

If I say yes to one, immediately create the file at `.claude/commands/<command-name>.md` with a complete, working skill prompt.
