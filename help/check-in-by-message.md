# When they write back

Some runs stop and wait for a person: **Get back in touch** and **Find a job** stand at **Hear back**, in the status **Waiting**, until they answer. A Shortcuts automation can watch for their message and move the run on by itself, so a reply from them takes you straight to the next step. You make one automation per person, for one run.

## What it does

When a message comes from that person, the automation looks for their run, and only if it is still **Waiting** it runs **Next Step** from Routine Run. That answers the check-in and goes on to the next step, **How did it go?** in Get back in touch.

The check on **Waiting** matters. The automation fires on every message they send, and without it their second message would move the run on again.

## Make it on iOS 27

1. Open **Shortcuts** and make a **New Shortcut**.
2. At the top, add the trigger **When I get a message from** and pick the person from your contacts.
3. Under the trigger, turn **Automation** on and **Notify** off.
4. Add the actions in **The actions** below.
5. If it waits for you to unlock the phone, tap the shortcut's **Info** button, then **Privacy**, and turn on **Allow Running When Locked**.

## Make it on iOS 26

1. Open **Shortcuts** and tap **Automation** at the bottom.
2. Tap **+**, then **Message**.
3. Tap **Sender**, then **Choose**, and pick the person. Leave **Message Contains** empty, so any message from them counts.
4. Choose **Run Immediately**, turn **Notify When Run** off, and tap **Next**.
5. Tap **New Blank Automation** and add the actions in **The actions** below.

## The actions

1. Add **Find Runs** from Routine Run. Tap **Add Filter** twice and set **Name** is the run's name, exactly as Routines shows it, and **State** is `Waiting`. Set **Limit** to 1.
2. Add **If**, and set it to **Runs** **has any value**.
3. Inside the If, add **Next Step** and set its **Run** to **Runs**.

Do not leave **Run** in Next Step empty. Empty, it moves the newest run you have, whichever that is.

## By email

The **Email** trigger works the same way. Set **Sender** to their address, and if you like **Subject Contains** to a word their replies use. It fires when Mail on this iPhone receives the message, so the account has to be in Mail, and Mail may fetch it some minutes late.

## When it is over

The automation belongs to one run. When that run ends, it finds nothing and does nothing. Delete it, or change the name in **Find Runs** to the next run for the same person.

## When it goes wrong

- **The run did not move.** Check that the name in **Find Runs** matches the run's name, and that the run says **Waiting**. A run you moved by hand is no longer waiting.
- **Shortcuts asked before running.** On iOS 26, open the automation and choose **Run Immediately**. On iOS 27, turn on **Allow Running When Locked**.
- **It moved more than once.** The **State** filter is missing.

See also [Check-ins](check-ins.md) and [Actions in Shortcuts](actions-in-shortcuts.md).
