---
title: "Why a slower AI chat can look better in your metrics"
description: "Intercom slowed its support agent on purpose and its resolution rate went up. Why that number can mislead, and how to measure chat speed."
date: 2026-12-26
tags: [performans, yapay-zeka]
sources:
  - title: "Intercom, Pedro Tabacof: Slower Feels Smarter? Experimenting with AI Agent Latency (April 10, 2025)"
    url: https://fin.ai/research/does-slower-seem-smarter-rethinking-latency-in-ai-agents
  - title: "Felicia Fang-Yi Tan, Moritz A. Messerschmidt, Wen Yin, Oded Nov: The Impact of Response Latency and Task Type on Human-LLM Interaction and Perception (CHI 2026)"
    url: https://arxiv.org/abs/2604.06183
  - title: "Zihan Chen, Di Zhu, Lei Nico Zheng: Worth the Wait? How Response Time and Streaming Shape Judgments of Generative AI Answers and Chatbot Engagement (November 2026, preprint)"
    url: https://arxiv.org/abs/2611.33050
  - title: "Honeycomb: How Honeycomb Helped Intercom Observe and Operate Fin.ai (February 10, 2026)"
    url: https://www.honeycomb.io/resources/case-studies/how-honeycomb-helped-intercom-observe-and-operate-fin-ai
  - title: "MDN: Using readable streams"
    url: https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Using_readable_streams
draft: false
---

In late 2024 Intercom slowed down its support agent, Fin, on purpose. In 10 percent of conversations the answers got an extra 5, 10, 15 or 20 seconds of delay, and the other 90 percent were left alone. The result looks backwards at first: the share of resolved conversations went up by as much as 2 points.

I work on real user monitoring (RUM). What interests me in this experiment is less the speed itself and more how a number can appear to improve.

## Most of the gain came from people who left quietly

Intercom counts two kinds of resolution. If the user gives positive feedback after the answer, the resolution is “confirmed”. If they get an answer with sources, leave no feedback and are never handed to a person, it is “assumed”.

With longer waits, more people dropped off, and those people landed in the second group. Most of the 2 point gain comes from there. Confirmed resolutions rose by about 0.4 points. Negative feedback did not go up, and satisfaction scores showed no clear change.

So one chart can tell two different stories. A user whose problem is solved goes quiet, and so does a user who gave up waiting. A team that only watches the total could conclude that slowing the product down works.

Intercom did not slow Fin down after seeing this. They write that they still want a fast product. They also ran the test on their own product and did not publish the total number of conversations, so I would not carry these figures over to another product.

## Waiting does change perception, a little

A CHI 2026 study by Felicia Tan at New York University and three co-authors looks at the question under more controlled conditions. 240 people did writing and advice tasks with GPT-4o, and the first words arrived after 2, 9 or 20 seconds. Answers that came after 2 seconds were rated less thoughtful than in the other two groups. On usefulness, 9 seconds beat 2 seconds, while 20 seconds made no significant difference. How many messages people wrote, or whether they copied the answer, did not depend on the wait.

Data from real use is less flattering. A paper posted to arXiv in November 2026, which I have not seen in a peer-reviewed venue, looked at 324,000 conversations from the French platform compar:IA. For streamed answers, slowness brought no measurable gain in votes. As the first answer got slower, fewer people asked a second question.

The same paper has one more detail worth keeping. Word-for-word identical text won more votes when it streamed in than when it landed on the screen all at once. To me that says the way an answer is delivered deserves measuring as much as the time it takes.

## An example scenario

Picture a support team. The first words in their chat assistant arrive after 7 seconds on average. They switch to a smaller model, the wait drops to 3 seconds, and the following week the resolution rate falls by 1 point.

There are at least two explanations. The smaller model may be giving worse answers. Or the users who used to give up while waiting, and were counted as resolved, now stay long enough to say “this didn’t help”. In the first case the model change should be rolled back. In the second, the product got better and the old number was misleading.

The total rate can’t separate the two. You need confirmed resolutions, abandoned conversations and handovers to a person as separate figures. Shipping a model change and a speed change on the same day makes the separation impossible.

## What to measure, and where

Intercom measures time to first token for Fin in the browser: from the moment the user sends the message until the first words appear on screen. According to a case study published by Honeycomb, the median fell by 60 percent and was below 8 seconds as of March 2025. A timer on the server misses whatever the user spends waiting on the network and the interface.

This much is enough to start in the browser. The example assumes your server streams plain text:

```js
async function streamAnswer(body, onText) {
  const start = performance.now();
  let firstTextMs = null;
  let outcome = "failed";

  try {
    const res = await fetch("/api/chat", { method: "POST", body });
    if (!res.ok || !res.body) throw new Error(`chat ${res.status}`);

    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      onText(value);
      firstTextMs ??= performance.now() - start;
    }
    outcome = "completed";
  } finally {
    const totalMs = performance.now() - start;
    navigator.sendBeacon(
      "/api/metrics",
      JSON.stringify({ firstTextMs, totalMs, outcome }),
    );
  }
}
```

This code will not catch someone who closes the tab. That needs its own event, sent while the page is being hidden, and it happens to be the group we most want to know about.

From there, four steps you can apply to your own product:

1. Track the median time to first token together with the slowest 5 percent. The median can look fine while a small group still waits a long time.
2. Split resolved conversations into confirmed and assumed, and show abandoned ones in a third column.
3. When you read an A/B test, compare the latency of the two groups as well. If a new prompt made answers 3 seconds longer, the result may come from the wait and not from the prompt.
4. Write down what the speed costs. Intercom gained 2 seconds by calling the model before the normal flow had finished, but in conversations that went straight to a person those calls were wasted. It surfaced only in a quarterly review by finance, and the team then began tracking cost per interaction.

## My proposal is to stop counting answers nobody saw

In a footnote, Intercom points out that a delivered answer has not necessarily been seen or read, but the article does not go on to measure it. I think that is exactly the missing piece of assumed resolution. The server may have sent it while the user was in another tab or had already closed the page. The server can’t know that. The browser mostly can.

So instead of one group for silent conversations, I would use three:

1. **Saw it and went quiet:** the answer appeared while the page was visible and stayed long enough to read. Only this group counts as an assumed resolution.
2. **Left before seeing it:** the user left the page before the first words arrived and did not come back. That is a loss caused by waiting, not a resolution. Someone who returns and reads the answer belongs in the first group.
3. **Left midway:** part of the answer was on screen, but not for long enough to read it. I would keep this group out of the resolutions and give it its own line, because they may have found what they needed in the first sentence.

With this split, slowing a product down would make the second group grow, and the source of the gain would show the same day. The method has a limit: seeing an answer does not prove the problem was solved. It only takes answers that were never seen, or only partly seen, out of the success column. I offer it as something to try, not as a measured result. A small working example of the rule is in the [seen-or-not](https://github.com/karatasgokhan/seen-or-not) repository.

## What a small trial showed

I turned the idea into a small demo. It was tried on my computer with a model running locally (gemma4:e4b) and in Safari on an iPhone simulator. Leaving before the answer, leaving midway and staying to read were all told apart correctly. Someone who came back and read the answer moved into the first group.

With the same model on the same machine, and the deliberate delay taken out, the first words took between 0.4 and 4.6 seconds across four conversations. A single average would have hidden that spread.

A bug taught me the most. If the model failed after the user had already left, the record on the server stayed as “left before seeing it”. That is a technical failure, not an impatient user. The record is now withdrawn when the error arrives. If you build a similar measurement, separate technical failures from the start, or a model problem will look like lost users.

This was a handful of conversations with no real users in it. It shows that the rule works, not how much it would change the rate in a real product.

## Should you slow answers down on purpose

This evidence is not enough for me to do it. The effect in the lab is small, and in the field a slow answer means fewer second questions. When a wait can’t be avoided, showing what the system is doing is the more honest route, for example which document it is reading or which step it has reached.

If a faster chat ever shows a lower resolution rate, the model is not the first place I would look. I would start with who that rate counts as resolved.
