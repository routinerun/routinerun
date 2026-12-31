# Connect Claude, ChatGPT and others

An assistant that speaks MCP can read your routines and runs, start and move runs, suggest new routines and changes that you look over on the phone before anything is saved, and publish a routine under a short code when you ask. There is no account: signing in shows a code, and you type it on your phone. What that looks like in practice is on [With your assistant](https://routinerun.com/assistants).

## Two addresses

- **`https://api.routinerun.com/mcp`** — your phone. The assistant signs in, and from then on it can read, start, plan, move and suggest — and it has the public tools below too, so this one address is all most people need.
- **`https://api.routinerun.com/mcp/public`** — no sign-in, and nothing of yours. The assistant can write a routine and hand you a link that opens it in the app, or find one of the routines the app ships. Useful before you have connected anything, or for an assistant somebody else is using.

The rest of this page is about the first. The second is added the same way, with **No sign-in** chosen where the assistant asks how to authenticate.

## Claude

Routine Run is in Claude's connector directory: [claude.ai/directory/connectors/routine-run](https://claude.ai/directory/connectors/routine-run).

1. On claude.ai or in the Claude app, open **Customize › Connectors** (in some versions **Settings › Connectors**), find **Routine Run** and press **Connect**. Or open the link above.
2. If it is not listed for you yet, add it by hand: **+**, **Add custom connector**, paste `https://api.routinerun.com/mcp` and press **Continue**. Check that the name is **Routine Run** and the sign-in is **OAuth**, press **Add**, then **Connect**. A Routine Run page opens with an eight-character code.
3. On your iPhone: **More › Connections** (before 1.8: More › Events from elsewhere › Connections), **Add a connection…**, **An assistant**, type the code, and **Connect**. The page in Claude carries on by itself.

A connector added on the web reaches the Claude app on your phone as well. On the Free plan Claude allows one custom connector. On Team and Enterprise an owner adds it for the organisation first.

## ChatGPT

On the web, at [chatgpt.com/plugins](https://chatgpt.com/plugins). It cannot be added in the phone app.

1. In **Plugins**, press the plus, then **Add custom MCP server**.
2. Name it **Routine Run**, paste `https://api.routinerun.com/mcp`, and choose **OAuth** for authentication.
3. Read the warning, tick **I understand and want to continue**, and press **Create as a plugin**. Then install it.
4. Sign in, and type the code it shows on your iPhone as above.

OpenAI's help offers this on Business, Enterprise and Edu, and on Business only an admin or an owner can add it. On another plan you may not see **Add custom MCP server**. Developer mode does not have to be turned on first.

Start a new chat afterwards, type **@** and pick **Routine Run**. ChatGPT asks before each action an app takes; that is ChatGPT's own question, and Routine Run asks nothing more.

## Muse

Muse has no form for an address. You ask it in the chat, and it makes the connector itself:

1. Send Muse this message: "Create a Custom Connector called Routine Run for the MCP server https://api.routinerun.com/mcp. Sign in with OAuth and open the sign-in page for me. Ask for my approval before every action that changes something."
2. Muse asks to reach `api.routinerun.com`. Allow it, then press **Connect** on the Routine Run card. A page opens with an eight-character code.
3. On your iPhone: **More › Connections** (before 1.8: More › Events from elsewhere › Connections), **Add a connection…**, **An assistant**, type the code, and **Connect**.

Then ask: "Which of my runs are going in Routine Run?" Meta does not review connectors made this way.

## Gemini

On a computer, for now in the US, in English, with a personal Google Account, for people 18 and over. **History** has to be on.

1. At [gemini.google.com](https://gemini.google.com), open **Settings › Connected Apps**. If it is not there, open **Personal Intelligence** first.
2. Under **Custom apps**, press **Add a custom app**, paste `https://api.routinerun.com/mcp` and press **Next**.
3. Sign in, and type the code it shows on your iPhone as above.

Connected on the web, it works in the Gemini app on your phone too.

## Grok

1. Open [grok.com/connectors](https://grok.com/connectors) and press **New Connector**, then **Custom**.
2. Paste `https://api.routinerun.com/mcp`.
3. Sign in, and type the code it shows on your iPhone as above.

On Business and Enterprise an admin sets the connector up first.

## Mistral

In Vibe Work, which was Le Chat:

1. Open **Connectors**, press **+ Add Connector**, and choose **Custom MCP Connector**.
2. Name it **routine-run**, without a space, paste `https://api.routinerun.com/mcp`, and press **Connect**.
3. Sign in, and type the code it shows on your iPhone as above.

On Free, Pro and Max you can add it yourself. In an organisation an admin does.

## Claude Code

```
claude mcp add --transport http --scope user routine-run https://api.routinerun.com/mcp
```

`--scope user` adds it for all your projects. Without it, it is there only in the project you are in.

Then `/mcp` inside Claude Code, choose **routine-run** and sign in.

## Cursor, VS Code, Perplexity and others

Anything that takes a remote MCP server by its address works. In Cursor, now called Grok Build, `~/.cursor/mcp.json`:

```
{ "mcpServers": { "routine-run": { "url": "https://api.routinerun.com/mcp" } } }
```

In VS Code, open the Command Palette, choose **MCP: Add Server**, then **HTTP**, and paste the address.

In Perplexity, look for **Add custom** among its connectors, and choose the MCP one.

Each opens the same sign-in page with a code the first time it is used.

## Somebody helping you with one routine

A friend, a coach or we can help with a routine without seeing anything else of yours. Their assistant reads that one routine and suggests changes to it. Each change waits on your phone until you look it over and save it.

1. They add `https://api.routinerun.com/mcp` to their own assistant, as above, and sign in. The page shows a code. They send you the code.
2. On your iPhone: **More › Connections** (before 1.8: More › Events from elsewhere › Connections), **Add a connection…**, **Somebody helping you**. Choose the routine, say who it is, type the code, and **Connect**.
3. They ask their assistant for the change. It arrives as a notification under their name and waits in **Inbox**, where **Save** writes it and **Drop** lets it go.

They cannot read your other routines, your runs or your notes, and cannot start or move a run, publish or comment. Your phone refuses all of that whatever their assistant asks. A change they suggest is never saved without you, even if you set your own assistant to save without asking. Remove the connection and they are signed out at once. To let them help with a second routine, connect them again and choose it.

## What to ask it

- "What is on my phone in Routine Run?"
- "Start my Pomodoro."
- "Where is my morning run? Mark the step I am on as done."
- "Write me a routine for packing for a trip and send it to my phone."
- "Make me a checklist for testing the new build and start it now." — a run of its own, which stays out of Routines unless you keep it.
- "How did my week go? Which steps do I keep skipping?"
- "Pause my run" or "Put this step last."
- "Plan Morning for tomorrow at seven."
- "Look at my evening routine and suggest a shorter version."

Claude and ChatGPT also list ready-made requests from Routine Run — **Write me a routine**, **Review my week**, **Plan tomorrow**, **A checklist for right now**, **Tidy a routine**, **Where am I?** — in the menu where they keep prompts. **Write me a routine** asks what it is for, looks for one of yours or a ready one that is close, asks at most three questions about a time you have to keep or what you already have, and sends the routine to your phone to look over. The public address offers it too, and there it ends with a link that opens the routine in the app.

A new routine or a change arrives as a notification, and waits under **Suggested** in **Inbox** until you answer it. Tap either and the app shows it the way it would be saved; nothing is written until you press **Save**, and **Drop** in Inbox lets it go.

A routine an assistant wants to publish at `routinerun.com/c/<code>` asks you first, whatever the assistant was told (from 1.5). It waits under **Suggested** in **Inbox**; **Publish…** opens exactly what would be public: the name and description, each step's name, words and minutes, and every button's link, number, address or words to copy. If it would replace a code the assistant published before, it says which. Nothing goes up until you press **Publish** there, and **Drop** says no. The assistant then has the code. Ask it to take the code down, or write to support with it.

An assistant can leave a note on a step of a run that has not come up yet (from 1.5): ask it to check the forecast each morning and say so on **Get ready for the walk**, and you are told on the Lock Screen when the run gets to that step, not when it wrote it. The note stays on the step, with the assistant's name, like any note.

An assistant can also leave a **comment** on a routine you share with people, on one of its steps or on a run of it (from 1.5), when you ask it to say something to them. It is signed with your name and marked with the assistant's name as your Connections page shows it, so nobody takes its words for yours. It waits under **Suggested** for **Post** unless you turned on **Save without asking** for that assistant. It cannot read comments: what the people you share with write in comments never reaches an assistant.

**Ask before starting**, on the same page, makes every run it starts or plans wait in **Inbox** for **Start**, and its notification opens Inbox. Without it a run begins at once — Stop undoes it — but you can still say "ask me first" in the chat, and that one run waits.

An assistant does not see a run's notes and values unless you turn on **Read notes and values** on its page in **More › Connections**.

## Let it walk you through something in another app

**Soon in 1.8.**

An assistant cannot press anything in another app, but it can put you in front of the right screen and wait. Ask it: "Walk me through turning this on", "Help me find the order number and fill in the return form." It starts a run with one step for each trip: a button that opens the place, and what to press there.

When you come back to Routine Run, the step asks you about it:

- **Did it work?** Press **Yes** and the run moves on. **Not yet** leaves it where it is, and **Next** asks again.
- **What did you bring?** Copy it over there, press **Paste** in the field, look at it, and press **Done**. iOS may ask whether Routine Run may paste. **Next** keeps what is in the field too.

**A whole page to bring?** In Safari, press **Share**, choose **Routine Run** and press **Add**: what the page says goes into the step instead of what you would have copied by hand. [More about page text](share-into-it.md).

**Claude will see this** under the field means that an assistant you let read notes and values can read what you put there. Without that line, no connected assistant can, and you would tell it in the chat instead. Routine Run reads the clipboard only when you press **Paste**, and cannot see what you did in the other app: only that you left and came back.

Passwords, sign-in codes and card numbers stay out of that field, whoever asks for them.

Any step of your own works the same way, with no assistant, where it opens something and has a question or a value under **Before a step can be left**.

## Change a run as it goes, and keep what worked

**Soon in 1.8.**

A run an assistant started for you, or one of a routine of yours, is not fixed once it is going. Say what is wrong in the chat, and it changes the run you are standing in:

- **"There is no such button."** It rewrites the step, in place, and your phone shows the new words.
- **"I don't need that one."** It takes the step out of this run. The step in hand gone, the run goes on to the next.
- **"Add one for the receipt."** It adds a step, next or at the end.

None of it asks, and none of it touches the routine: only this run is different. What you have done stays as it was, and a step that waits for your approval or somebody's signature is not the assistant's to take out. To put a step back, find it under **Not in this run**, after the run's steps, swipe it and press **Put it back**. A button that would reach past your phone still waits for **Allow**.

**Then keep it.** When the run worked, say so: "Save that for next time", "Keep the new second step, the rest was just today". The assistant asks your phone to save what you named, and only that. **Inbox** shows each thing it would save, and **Save** writes it into the routine, for every run after this one. The routine as it was is in **Earlier versions**. It works after the run has ended too.

- **A run that had no routine** becomes one: the steps it ended up with, without the ones taken out, under the name you give it.
- **A step you took out for today** stays in the routine, even when you say to save everything. Say "leave that step out for good" and it is turned off there.
- **To save at once, with no question**, the assistant needs both **Save without asking** and **Read notes and values** on its page, and the routine has to be yours alone. What is saved into a routine is read with it, by the assistant and by everybody you share the routine with, so otherwise you see it first.

Saying nothing is fine. The run goes on asking you about what is its own, on its page, as it always has.

## Let it run your shortcuts

**Soon in 1.8.**

An assistant can run one of your own shortcuts when you ask it to, and read what the shortcut gives back: "What does my Weather Now shortcut say?", "Log 250 ml with Log Water." It works on iOS 26 and needs nothing else on the phone.

1. On your iPhone, open the assistant in **More › Connections** and turn on **Ask to run your shortcuts**.
2. Ask the assistant for something one of your shortcuts does, and name the shortcut the way Shortcuts spells it. If a Routine Run Bridge has ever run on this phone, the assistant can see the names of all your shortcuts, as of the last time it did, and pick one.
3. A notification says which shortcut it is and what it would be handed, or the start of it when it is long. **Inbox** has all of it. Press **Allow Once**: Shortcuts opens, runs it, and brings you back to Routine Run. **Don't Allow** says no for an hour.
4. The assistant reads the text the shortcut gives back. End the shortcut with **Stop and Output** or with an action that has a result, or there is nothing to read.

When the shortcut fails, or there is none by that name, you are brought back with the reason, and the assistant gets it too. Stay in Shortcuts until it has ended: come back sooner and the assistant is told that it did not finish. The first time, Shortcuts may ask whether to give its text to Routine Run. Without that yes there is nothing for the assistant to read.

A request also waits in **Inbox** for an hour. A shortcut that asks something while it runs, such as Ask for Input, waits on the phone for you, so one that asks nothing works best. Text goes to the assistant, what is inside a text file included. A picture, a contact card or any other file stays on the phone: the assistant is told its name, and its size where the bridge ran the shortcut. A document is the exception: when Allow opened Shortcuts, the words in a PDF can go to the assistant as text. No run or routine is needed for any of this. A script of yours can ask the same way: [Connections](https://routinerun.com/help/connections).

**Without opening Shortcuts.** On iOS 27, add the newest Routine Run Bridge ([Do it in the background](in-the-background.md)), with no older copy beside it. What you allow then runs in the background, with the phone locked too, the assistant sees an up-to-date list of your shortcuts' names, and the two things below work.

**Always Allow**, beside **Allow Once**, stops the asking for that one shortcut and that one assistant. It wants the phone unlocked. From then on the shortcut runs as soon as the assistant asks, with whatever the assistant hands it, and a quiet notification says that it ran. Everything else it asks for, and every other assistant, still waits for you. Routine Run cannot see what is inside a shortcut, so keep this for ones that do no harm run twice or run at the wrong moment.

- **Change the shortcut and it asks again.** Routine Run holds it to when it was last changed in Shortcuts and how many actions it has, so another shortcut put under the same name asks first. Changing the iPhone's language can make it ask once more too.
- **To take it back**, open the assistant in **More › Connections** and swipe the shortcut away under **Runs without asking**. Turning **Ask to run your shortcuts** off takes all of them back.
- **Some always ask**: ours that send something to somebody, such as **Messages via Routine Run**, and any request too long to read on the notification, until you open it in **Inbox**.
- **When one fails in the background**, the assistant is told that it did not finish, two minutes on, and a quiet notification tells you. The Shortcuts app shows you the reason and does not hand it to other apps, so the shortcut has to say it: where something can go wrong, add Routine Run's **Say What Happened** to it, put the shortcut's own name in **Name**, turn **Ran** off, and write **What went wrong**. The assistant then gets those words at once.
- **No Always Allow on the notification?** The bridge has not said yet how your shortcuts stand. That takes the newest Routine Run Bridge, run once.

**It can wait for an answer**, with the bridge. Ask for something like "Text Anna about seven, and tell me what she says", and the request can wait for a reply once the shortcut has run: from one name, in one app, for up to a day. The notification says whom it waits for before you allow it, and a request that waits asks you every time.

- **The app has to be one the bridge hears.** Calendar and Reminders are there from the start. For Messages or another app, open **Routine Run Bridge** in Shortcuts, and add the app to its notification automation.
- **The assistant is told that an answer came, and not what it says.** To let it read the words of that one notification, open it in **More › Connections** and turn on **Read the answers it waits for**. A message that reads like a sign-in code is never handed over.
- **For an hour after it has read an answer, everything asks**, shortcuts you always allow too: somebody else wrote those words.
- **Back to the chat.** A chat on your iPhone cannot be woken from another app, so what came waits in **Inbox** for a day. **Copy** takes it with what the assistant said it was for, ready to paste into that chat or a new one, and **Open the chat** is there where the assistant gave its address. Or open the chat yourself and ask "So?".
- **The app shows a notification, or there is nothing to hear.** With the conversation open on the screen, or notifications off for it, no answer comes.

Your shortcuts can reach your messages, your home and your health, so read what a request says before you allow it. Turn the switch off and it stops seeing their names at once.

## Webhooks on runs it starts

A webhook an assistant writes does nothing until you open it on the step and press **Allow**; from 1.8 **Allow…** is on the step's card too, beside the button. On a run it starts for you, a button whose webhook goes somewhere a rule can name — https, an address written out in full — also offers **Allow from Claude from now on**. Press it once, and the buttons on runs Claude starts that send the same request arrive allowed: the same address to the letter, the same method, and no secret but the ones it carried when you allowed it. What else the request says can differ each time.

A button can also say **Next presses it too**, on its page under **When it runs**. Pressing **Next** on that step then presses the button as well, once: if you pressed it already, Next leaves it alone. That is for the button at the end of a run that asks for the next one, so finishing the step is enough. Your own Next presses it, from the app, the Lock Screen, a notification, the watch or Siri. A timer running out, the step's time passing, or the assistant moving the run on past the step does not, and an allowed rule covers such a button exactly as it covers any other.

**One kind of step presses it without you: a step that is an agent's.** There is no Next for you on it, so your phone presses those buttons by itself the moment the run reaches the step, whoever or whatever moved the run there, the assistant included. If you allowed that webhook before, it is sent right then, with no press from you. If you have not, nothing is sent: the button stays on the step until you press **Allow** and then press it. An address you allowed from now on is taken back under **Webhooks it may send**, below. [An agent prepares, you decide](https://routinerun.com/help/an-agent-prepares) has more about such steps.

Everything else still waits for you: a new address, a new secret, another method, a webhook set to go when its step is reached rather than put on a button, a button on a step the assistant adds to a run later, and anything another assistant or connection writes. The rule is for runs it starts, never for routines you keep, so keeping one of those runs as a routine asks once more.

The rules are listed under **Webhooks it may send** on the assistant's page in **More › Connections**. Swipe one away to take it back: its buttons ask again, on the runs going now too. Removing the assistant takes all of them with it.

A script that starts runs through an **Any system** address gets the same answer, under its own name. See [Connections](connections.md).

To skip the review, turn on **Save without asking** on the assistant's page in **More › Connections**. New routines are then saved as they arrive and can be deleted like any other; a change keeps the routine as it was in **Earlier versions**; and a comment it writes on a routine you share is posted at once, for everybody in it to read, which you can take back but not unread. Starting, pausing, stopping and moving runs never ask either way, and publishing always does. From 1.8, changing the steps of a run that is going never asks either; saving from a run asks unless **Read notes and values** is on too and nobody shares the routine.

## When it goes wrong

- **The assistant says the phone did not answer.** Reading needs the phone reachable: on, online, and with notifications for Routine Run allowed.
- **A run starts only when you tap the notification.** On iOS 26 that is how it is. On iOS 27, with the Routine Run bridge, it starts by itself.
- **It worked, then stopped after you installed another build.** A new build of the app gets a new push address from Apple. Remove the connection in **More › Connections** and connect again.
- **To sign it out**, remove it in **More › Connections**. Its token stops working at once.

The menus above are each assistant's own, last checked against their help on 25 December 2026, and they move. If a name here does not match what you see, the address and the code are what matter.
