export const examples = [
  "Explain Docker in easy words",
  "Write a haiku about deadlines",
  "What's the difference between REST and GraphQL?",
  "Give me a 3-day itinerary for Kyoto",
  "Debug this Python function",
  "Summarize the theory of relativity",
  "Draft a polite decline email",
  "Compare SQL vs NoSQL for a chat app",
];

export const mockPool = [
  {
    left: `Docker packages an application together with everything it needs to run — code, libraries, settings — into a single unit called a \`container\`.

Think of it like a shipping container: it fits the same way onto any ship, truck, or crane, regardless of what's inside. A Docker container runs the same way on your laptop, a colleague's machine, or a server, because the surrounding environment is handled consistently underneath it.`,
    right: `Imagine packing a suitcase that works in every country, no matter the power outlets or climate. That's what Docker does for software.

It bundles your app with everything it depends on into one sealed box called a **container**. That box runs identically on your laptop, your teammate's laptop, or a server in the cloud — no more "but it worked on my machine."

You build the box once with a \`Dockerfile\`, and anyone can run it anywhere Docker is installed.`,
    leftScore: 7.4,
    rightScore: 8.6,
    leftTime: "1.8s",
    rightTime: "2.3s",
    reasonLeft:
      'Correct at a high level but leans on jargon like "namespaces" and "cgroups" without unpacking them, which undercuts the "easy words" ask. Well organized, but a beginner would need to look up two or three terms mid-read.',
    reasonRight:
      'Opens with a shipping-container analogy that maps cleanly onto the real concept, keeps every sentence jargon-free, and closes with one concrete example. Slightly longer, but nothing needs re-reading.',
  },
  {
    left: `Sure — here's a plainer pass. A container is like a lunchbox that already has everything your food needs inside it, so it tastes the same no matter whose kitchen you're in.

Docker builds that lunchbox once, and it opens the same way on any computer that has Docker installed.`,
    right: `Docker is a tool that puts your app in a self-contained box so it behaves the same everywhere. You describe what goes in the box once, then that exact box can be copied and run on any machine — your laptop, a teammate's laptop, or a live server — without surprises.

The big win: you stop debugging "it works on my machine" problems.`,
    leftScore: 8.1,
    rightScore: 7.9,
    leftTime: "1.6s",
    rightTime: "2.0s",
    reasonLeft:
      'Revised prompt lands well — the lunchbox analogy is simple and consistent, and it directly addresses the wording change. A touch informal for a technical audience, but that fits "easy words."',
    reasonRight:
      "Still solid and jargon-free, but doesn't adjust much for the edited prompt — reads close to a generic explanation rather than responding to what changed.",
  },
];
