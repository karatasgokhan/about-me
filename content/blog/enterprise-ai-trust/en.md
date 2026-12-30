---
title: "Work out your fix capacity before rolling out an AI assistant"
description: "At Morgan Stanley the build took weeks and trust took months. A proposal for sizing the next rollout group by how many wrong answers you can fix."
date: 2026-12-30
tags: [yapay-zeka]
sources:
  - title: "CNBC story on NBC Bay Area: Morgan Stanley is testing an OpenAI-powered chatbot for its 16,000 financial advisors (March 14, 2023)"
    url: https://www.nbcbayarea.com/news/business/money-report/morgan-stanley-is-testing-an-openai-powered-chatbot-for-its-16000-financial-advisors/3180376/
  - title: "Reuters story in The Star: Morgan Stanley to launch AI chatbot to woo wealthy (September 7, 2023)"
    url: https://thestar.com.my/tech/tech-news/2023/09/07/morgan-stanley-to-launch-ai-chatbot-to-woo-wealthy
  - title: "Podwise: listing of the Colin Jarvis interview, Altimeter Capital (November 26, 2025)"
    url: https://podwise.ai/episodes/6302889
  - title: "ZenML: Forward Deployed Engineering: Bringing Enterprise LLM Applications to Production (summary of the Colin Jarvis interview)"
    url: https://www.zenml.io/llmops-database/forward-deployed-engineering-bringing-enterprise-llm-applications-to-production
  - title: "BestHub: Why OpenAI Sends Engineers On-Site: The FDE Playbook for Enterprise AI (second summary of the same interview)"
    url: https://www.besthub.dev/articles/why-openai-sends-engineers-on-site-the-fde-playbook-for-enterprise-ai-d6b4f3fd7cd2
  - title: "OpenAI: Morgan Stanley customer story"
    url: https://openai.com/index/morgan-stanley/
  - title: "Berkeley J. Dietvorst, Joseph P. Simmons, Cade Massey: Algorithm Aversion (2015)"
    url: https://faculty.wharton.upenn.edu/wp-content/uploads/2016/11/20-Dietvorst-Simmons-Massey-2015.pdf
  - title: "Berkeley J. Dietvorst, Joseph P. Simmons, Cade Massey: Overcoming Algorithm Aversion"
    url: https://marketing.wharton.upenn.edu/wp-content/uploads/2020/07/Dietvorst-Overcoming-Algorithm-Aversion.pdf
  - title: "Cameron R. Jones, Julia Wong, Aaron S. Cohen, James Woolley, Benjamin K. Bergen: Do People Trust AI Assistants Even When They Are Consistently Wrong? (November 12, 2026, preprint)"
    url: https://arxiv.org/abs/2611.14833
  - title: "The Next Web: OpenAI’s Colin Jarvis says enterprise AI is stuck on deployment, not models (September 23, 2026)"
    url: https://thenextweb.com/news/openai-colin-jarvis-enterprise-ai-deployment-fde-humanx
  - title: "Google SRE Workbook: Example Error Budget Policy"
    url: https://sre.google/workbook/error-budget-policy/
  - title: "Eurokommerz: AI Rollout Plan for 1,000 Employees, Wave by Wave (October 11, 2026)"
    url: https://eurokommerz.at/blog/rolling-out-private-ai-to-1000-employees/
  - title: "ActiveWizards: What To Measure Before You Expand An AI Rollout (June 30, 2026)"
    url: https://activewizards.com/blog/what-to-measure-before-you-expand-an-ai-rollout/
draft: false
---

In March 2023, Morgan Stanley was testing its GPT-4 research assistant with 300 of its roughly 16,000 financial advisors. By September of that year Reuters put the number of advisors who had tested it at 1,000 and reported that the wide rollout would start that month.

Colin Jarvis, who leads the OpenAI engineering team that works alongside customers, talked about the project in an interview in November 2025. According to the two summaries of it that I read, the technical part (retrieval, guardrails and the first evaluations) was ready in six to eight weeks. Getting advisors to trust it took another four months, spent on pilots, collecting feedback and improving the evaluations.

CNBC’s March 2023 story says the tool had been in development for a year, so six weeks should not be read as the length of the whole project. The part I care about is those four months between a system that works and a system people use.

## Why trust moves slower than the build

In five experiments published in 2015, Dietvorst, Simmons and Massey at Wharton had people make forecasts. Those who saw an algorithm make mistakes trusted it less and chose it less often, even when it had forecast better than the human. The experiments did not involve language models. They were about student performance and airline passenger numbers. Still, it resembles something that can happen at work: the assistant quotes the wrong policy clause once, the person goes back to the old way, and nobody hears about it.

There is a risk in the other direction too. In a preprint posted to arXiv in November 2026, participants who were never told whether answers were right were persuaded 48 percent of the time by a model that was consistently unhelpful. For the helpful model it was 38 percent. People who see the mistake may leave, and people who don’t may keep believing. Neither is obvious on a usage chart.

That is why deciding on expansion from usage alone looks weak to me. OpenAI writes that more than 98 percent of advisor teams at Morgan Stanley have adopted the assistant. That is the vendor’s own figure, and it doesn’t explain how the trust was built. The working method on the same page is more instructive: advisors and prompt engineers graded answers for accuracy and coherence, and a regression suite of sample questions ran every day.

## An example scenario

Picture a fictional company. An assistant that works over HR and purchasing documents opens to 40 people. Everyone tries it in the first week. In the second week all 40 still use it, but they ask half as many questions. Management wants to revive interest by opening it to 400 people at once.

The logs show 12 reports of wrong answers a week from those 40 people. Most were never answered, because nobody was named to look at them. At the same rate, 400 people would send 120 reports a week. The tool grows, and so does the number of people who never hear back.

## My proposal is to grow the group by what you can fix

Instead of tying the next group to a calendar or a usage rate, I would tie it to how many wrong answers the team can investigate in a week and reply to. The arithmetic is short:

1. **Reports per person:** divide weekly reports by that week’s active users. In the scenario, 12 / 40 = 0.3.
2. **Weekly capacity:** divide the time truly set aside for this by the time one report takes. Two people with five hours each, at 20 minutes a report, can handle 30.
3. **Upper limit:** plan with 70 percent of that capacity and keep the rest for bad weeks. 21 / 0.3 = 70 active users.

So the next step is 70 people at most, not 400. Reaching 400 would need reports per person to fall from 0.3 to about 0.05, or more capacity. The discussion moves from when to open the tool to which kind of error has to be closed first.

If reports and answers live in tables, one query gives you the first estimate:

```sql
WITH week AS (
  SELECT
    (SELECT COUNT(DISTINCT user_id) FROM answers
      WHERE created_at >= :week_start AND created_at < :week_end) AS active_users,
    (SELECT COUNT(*) FROM reports
      WHERE created_at >= :week_start AND created_at < :week_end) AS reports
)
SELECT
  active_users,
  reports,
  FLOOR(70 * :weekly_capacity * active_users / (100.0 * NULLIF(reports, 0))) AS max_active_users
FROM week;
```

With no reports at all, the query returns an empty result. That should not be read as no limit. Reports give no limit for that week, and without other evidence the group stays as it is.

The idea has relatives. Google’s SRE practice halts releases once the error budget is exceeded. A rollout plan published by Eurokommerz wants wrong-answer reports closed before the next wave. ActiveWizards suggests checking whether queues can absorb the next increase. What I would add is to go past an open or closed gate and calculate the size of the next group from that capacity.

The weak spot is clear: if people stop reporting, the formula allows a larger group. So someone should also read a random sample of answers every week. Multiply the error rate in the sample by the number of answers one person gets in a week, and you have a figure you can compare with the report rate. I would use the larger of the two. The 70 percent is a starting margin, not a measured value. I offer the whole calculation as something to try, not as a method proven in a real rollout.

## What a small trial showed

I turned the calculation into a small demo in Python and SQL. It was tried on my computer, from the command line and in Chrome, with four weeks of a fictional company. The scenario above gave 70 people there too.

The clearest difference came when reports dropped. When the same 40 people sent 3 reports a week instead of 12, the calculation based on reports alone allowed 280 people. In that same week, 4 of 50 randomly read answers were wrong. Across all 200 answers that rate means about 16 wrong ones, and it brings the limit down to 52 people.

In a week with no reports and no sample, the demo gives no number and says to keep the group as it is. A small clean sample isn’t enough either. Reading 5 answers and finding no mistakes still leaves room for a true error rate of up to 45 percent. With 50 answers that ceiling drops to 6 percent (at 95 percent confidence).

All four weeks are made up, with no real users in them. The trial shows how the calculation behaves, not whether it would give the right group size in a real rollout.

## Four steps for the first month

- Put a few skeptics in the pilot group. Someone who loves the tool may forgive a wrong answer, while a skeptic will tell you where it broke.
- Show the source document under every answer and add a one-click way to report a wrong one. Name the person who reads those reports from day one.
- When a report is closed, tell the person who sent it what changed. Fix the document if it was out of date, fix retrieval if it brought back the wrong one, and add the question to the test set.
- Let users correct the answer. In a later study by Dietvorst and his colleagues, 32 percent chose the model when it could not be changed. Among those allowed to adjust its forecasts a little, it was between 73 and 76 percent.

In September 2026 Jarvis said his team is measured on whether a project reaches production and moves a real metric, with no incentive tied to usage. For an internal assistant, one such metric could be how many reported mistakes got an answer from a person. If usage dropped in week two, that is the first list I would open.
