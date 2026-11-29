# How do I let an agent do the work and keep the decision for myself?

Give the routine a review step. An agent connected to Routine Run makes something: a post, a reply, a change. The run stops on the review, and you answer it. Nothing the agent made goes anywhere until you say so.

The quickest way in is the starter **AI prepares, I decide**: **Routines → ⋯ → Starter routines**, find it, and add it. To make any step a review, open it and turn on **Settings → A review for an agent**.

## What you answer

On the review step the card carries three answers instead of **Next**:

| Answer | What happens |
|---|---|
| **Approve** | The agent carries it out and moves the run on. |
| **Request changes…** | You write what to change. The agent gets your words with what it made, and the run waits on the review for the new version. |
| **Reject** | The run ends here. It goes to the archive with everything it holds, and **Reopen** brings it back. |

All three are on the Lock Screen and in the Dynamic Island too: **Approve** in place of **Next**, **Changes…** and **Reject** at the foot. **Changes…** puts up the run's notification with a field: pull it down, write what to change and press **Send**. The notification carries **Approve** and **Reject** as well. On the watch, **Changes…** asks for the same notification, and you can dictate the answer there. The Shortcuts app has **Answer a Review**, which takes the words as well.

## A step the agent does

A step can be the agent's rather than yours: open it and turn on **Settings → Done by an agent**. When the run gets there it waits for the agent: no **Next** anywhere, **With the agent** on the card, and a clock counting up from when the agent took it. The agent moves it on when it is done. The second step of **AI prepares, I decide** is one.

An agent can also say it is working on any other step, by writing the value **@working** with a few words, such as "Writing the draft". The run waits for it the same way, with those words on the card.

## While the agent works

After **Approve** or **Request changes** the run says **With the agent**, counts up how long the agent has had it, and offers nothing to press but **Do it myself**. When the agent has done its part, the run moves on or comes back to the review by itself.

If the agent says what went wrong, or stays quiet longer than it was given, the run shows up in **In hand** under **The agent**:

- **Retry** hands your answer to the agent once more. Nothing is ever retried by itself, because an agent started twice does the work twice.
- **Do it myself**, a swipe on the row, takes the work back. After **Approve** the run moves on. After **Request changes** it stays on the review, for you to answer your own edit.

How long the agent has is under the switch: **The agent has**, half an hour unless you change it. **Retry** is offered only once the agent is stuck; while it works, a second start would do the work twice.

## How the agent hears your answer

Your answer is written on the run as two values, **@verdict** and **@note**. Two ways reach the agent, and you can use both:

- **It reads the run.** An assistant connected to Routine Run, such as Claude with the Routine Run connector, looks at the run and finds the answer there. See [Connect Claude, ChatGPT and others](https://routinerun.com/help/assistants).
- **A button sends it.** A button on the review step marked to be pressed with **Next** is pressed with every answer, so a webhook to your agent's own address carries `{param:@verdict}` and `{param:@note}` in its body. See [Send to a service](https://routinerun.com/help/send-to-a-service).

The agent answers the same way: it moves the run on, writes a note or a value, or says what went wrong by writing the value **@problem**.
