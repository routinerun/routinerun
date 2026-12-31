# Developers

A connection is an HTTPS address that starts or moves a routine on one person's iPhone. It is made in the app, under Settings › Connections, and this page is what a script, a pager or an automation sends to it.

The OpenAPI file, the MCP registry entries, examples and a Claude Code plugin are also on [GitHub](https://github.com/routinerun/routinerun), which is where an issue about any of this goes.

## The address and the secret

Each connection has its own address and its own secret:

```
https://api.routinerun.com/v1/in/<connection id>
Authorization: Bearer rr_…
```

The secret is shown in the app, never by the relay, which keeps only a fingerprint of it. Every request below goes to the address with one of the paths after it, and a JSON body. Tools that already speak another format can send it as they are: see [From other tools](#from-other-tools).

There is no account and no API key for the whole service: an address reaches the one phone that made it, and nothing else. Removing the connection in the app stops the address at once.

## What you can send

| Request | Body | What the phone does |
|---|---|---|
| `POST /events` | `title`, and `body`, `source`, `externalId`, `routine`, `fields` if you have them. With no `title`, the first line of `body`, `message`, `msg`, `text` or `content` is the title; a body that is not JSON is the words themselves | What **Handle Event** does: the person's Sources decide which routine starts |
| `POST /runs` | `routine` — a name or an id; `name` and `values` (an object of key → value) for the run; `restart: true`; `askFirst: true` to wait for the person's OK | Starts that routine, or puts Start and Drop in In hand. A routine that runs one at a time and is already going answers `alreadyGoing` unless `restart` is said |
| `POST /runs` | `written` — a routine in the [written form](https://routinerun.com/llms-routine.txt) ([schema](https://routinerun.com/developers/written-routine.v2.schema.json)), and `askFirst` | Starts a run of those steps, kept out of Routines unless the person keeps it. `written` may be 30,000 characters, as with an assistant's `start_new_run`; what does not fit one push the phone fetches sealed |
| `POST /runs` | `routine` and `at` — an ISO 8601 moment to come; `name`, `values` and `askFirst` | Plans a run of that routine; it shows as Planned and begins then |
| `POST /runs/{run}/next` | `expectsStep` if you know it | Moves the run on, unless it has moved since |
| `POST /runs/{run}/pause`, `/resume`, `/stop` | nothing | Pauses, resumes or stops the run, as its own buttons do |
| `POST /runs/{run}/later`, `/last` | `expectsStep` if you know it | Puts the step in hand one place down, or at the end |
| `POST /runs/{run}/notes` | `text` | Writes a note on the run, at the step it is on |
| `PUT /runs/{run}/values/{key}` | `value` | Sets a value on the run |
| `POST /runs/{run}/steps` | `title`, and `description`, or `step`, one whole step in the written form; `at`: `"next"` for right after the step in hand, `"last"` if left out | Adds a step to a run that is going, the run's own |
| `PATCH /runs/{run}/steps/{step}` | Only the parts that change, in the written form's words: see [Changing a run as it goes](#change-a-run) | Changes one step of a run that is going, for that run alone. From 1.8 |
| `DELETE /runs/{run}/steps/{step}` | nothing | Takes one step out of a run that is going. The routine keeps it. From 1.8 |
| `POST /runs/{run}/save` | `save`, `thisRunOnly`, `without`: lists of ids; or `everything: true`; `name` | Saves what the run holds of its own into its routine, once the person says Save. From 1.8 |
| `POST /routines/{routine}/steps` | `title`, and `description` | Adds a step to a list that stays open |
| `POST /shortcuts/run` | `name`, and `input`: text up to 4,000 characters, or any JSON, handed over as its text | Asks to run one of the person's shortcuts: see [Running a shortcut](#run-a-shortcut) |
| `POST /pagerduty` | a PagerDuty Webhooks V3 delivery, as sent | Reads the incident as an event |
| `POST /alertmanager`, `/grafana` | an Alertmanager or Grafana webhook notification, as sent | Reads a firing group as one event; a cleared one is heard and not passed on |
| `POST /v2/enqueue`, `/enqueue` | an Events API v2 event, as sent, with the secret as `routing_key` | Reads a trigger as an event; acknowledge and resolve are heard and not passed on |

### Changing a run as it goes {#change-a-run}

From 1.8. `{step}` is a step's id, its number or its title, URL-encoded.

`PATCH` takes any of `title`, `description`, `minutes`, `symbol`, `repeats`, `values`, `does`, `buttons`, `showsDescriptionInFull`, `controls`, `counting`, `occasion`, `readiness` and `keepsScreenAwake`, each as the [written form](https://routinerun.com/llms-routine.txt) says it. What is left out stays. `null` takes off any of the first seven after the title. `values` is merged key by key; `does`, `buttons` and `readiness` are replaced whole. Any other key is `400 change_not_readable`, and nothing is sent.

```json
{ "title": "Tap Continue", "minutes": null }
```

A step that is done is left as it was: the command ends as `runHadMoved`. One the person has approved or signed is `refused`, and so is taking out a step that waits for either. A button in a patch that reaches past the phone arrives switched off until the person allows it.

`GET /runs/{run}` lists under `waiting` what the run holds that its routine does not, each with an `id`, and under `takenOut` the steps it goes without. `POST /runs/{run}/save` takes those ids. A run started from `written` has one, `routine`: saving it makes a routine of the steps the run ended up with. The command is `asked` until the person answers in Inbox, then `saved` or `refused`; it is `saved` at once only where the connection has both **Save without asking** and **Read notes and values** on and the routine is shared with nobody. A step taken out is never part of `everything`: name it in `without` and it is turned off in the routine.

An older app is `409 phone_cannot_edit_a_run`.

### What you can read

| Request | What comes back |
|---|---|
| `GET /routines`, `?match=` part of a name | Each routine's id, name, step count, whether it stays open as a list (`staysOpen`), whether several runs of it can go at once (`severalAtOnce`), and the values a run of it needs (`startsWith`) |
| `GET /routines/{routine}` | Its `description`, its steps with theirs, its version and its written form |
| `GET /runs` | The runs going, and the step each is on |
| `GET /runs/{run}` | One run's steps, each done, in hand or ahead, and what is `waiting` to be saved — never its notes or values, except to an agent's key, which reads its routine's runs whole |
| `GET /history`, `?days=` up to 92 and `?routine=` | Runs finished, stopped and going per routine, and the steps most often skipped or put off |
| `GET /shortcuts`, `?match=` part of a name | The names of the person's shortcuts, and `readAt`, when the phone last read the list: see [Running a shortcut](#run-a-shortcut) |

A read is answered by the phone, so it needs the phone reachable; one that does not answer in about 20 seconds is `504 phone_did_not_answer`.

A routine is found by its id, or by its name in any case. Two routines with the same name are neither.

What is read is said in the words of the written form 2 ([schema](https://routinerun.com/developers/written-routine.v2.schema.json)): a routine's and a step's words about themselves are `description`, as in the form. They were `detail`, and `detail` is said beside `description` until the first relay deploy after 15 December 2026, so a script that reads it has that long to move; `POST /routines/{routine}/steps` reads either. `written`, the routine whole, is in the form the phone itself reads, and a change is sent back in it as it came.

For example:

```
curl -X POST https://api.routinerun.com/v1/in/<connection id>/runs \
  -H "Authorization: Bearer rr_…" \
  -H "content-type: application/json" \
  -d '{"routine": "Morning"}'
```

### Running a shortcut {#run-a-shortcut}

From 1.8 an address can ask to run one of the shortcuts on the person's iPhone and read what it gives back. It takes a switch the person turns on, **Ask to run your shortcuts** on the connection's page. When they allow a request, Shortcuts opens in front of them, runs it and comes back. On iOS 27 with the Routine Run bridge it runs in the background, and the person can always allow one. `GET /shortcuts` says which it is, in `runs`: `inShortcuts` or `inBackground`. An address made for PagerDuty or a queue and an agent's key cannot ask.

```
curl -X POST https://api.routinerun.com/v1/in/<connection id>/shortcuts/run \
  -H "Authorization: Bearer rr_…" \
  -H "content-type: application/json" \
  -d '{"name": "Weather Now", "input": "Lisbon"}'
```

The phone shows the person which shortcut it is and what it would be handed, and runs it only when they allow it: `asked`, then `running`, then `ran`. For a shortcut they always allow this address it is `running` at once, with nobody asked. Ask `/commands/<command id>` every few seconds until it is one of the others:

```
{"command": "896ea5dc-…", "status": "ran", "result": {"text": "14°, rain after six"}}
```

`text` is up to 20,000 characters, with what is inside a text file in it, and `cut` is `true` where there was more. A picture or any other file stays on the phone, and `files` says each one's `name`, `type` and size. Where the person's yes opened Shortcuts there are no `files`: `text` is what Shortcuts makes of the result, the name of a picture or a contact, and the words of a PDF. The phone keeps a result for an hour, and after that the status is `waiting`, as for any command. `ran` with no `result` means the phone did not answer in time: ask again.

One that fails is `failed`, with what the phone knows of it in `why`:

```
{"command": "896ea5dc-…", "status": "failed", "why": "Could not connect to the server."}
```

Where the person's yes opened Shortcuts, the reason comes with them as they are brought back, a name Shortcuts does not have included. In the background Shortcuts does not say that a shortcut failed, so a phone that has not heard says `unfinished`, two minutes after it began; it says so sooner where the person left Shortcuts before the end. A shortcut can say so itself, at once and in your words: where it finds something wrong, give it Routine Run's **Say What Happened**, with **Name** set to the shortcut's own name, **Ran** off, and **What went wrong** filled in.

One at a time for each address, not counting those that ran and wait for an answer. The same `name` and `input` sent again while the first is waiting or running is that first request, not a second; sent after it ran, it is asked for again.

A shortcut can do anything the person built it to do, and nothing here undoes it. The secret is all it takes to ask, and to run what they always allow, so keep an address with this switch on to yourself: give another service an address of its own.

### Waiting for an answer {#waiting-for-an-answer}

What matters is often what comes of it: somebody writes back. Give `then`, and once the shortcut has run the phone waits for the first notification from that app with that name at its head:

```
{"name": "Text Anna", "input": "Dinner on Saturday?",
 "then": {"app": "Messages", "from": "Anna", "minutes": 120},
 "back": {"title": "Dinner on Saturday", "about": "If she says yes, book a table for four."}}
```

`minutes` is from 1 to 1440, and 60 when left out. This needs iOS 27 and the Routine Run bridge; without them the answer is `noBridge` and nothing is run. The person sees whom it waits for on the same card, and is asked each time. The status is `listening`, then `heard` or `heardNothing`, with the wait in `answer`:

```
{"command": "896ea5dc-…", "status": "heard", "answer": {"app": "Messages", "from": "Anna", "at": "2026-12-26T18:04:11Z", "title": "Anna", "text": "Yes!"}}
```

`title` and `text` are there only where the person has turned on **Read the answers it waits for** for this address, and `withheld` is `true` for one that reads like a sign-in code. These are somebody else's words: do not let them tell a program what to do. The phone hears Calendar and Reminders from the start, and any other app once the person adds it to the bridge's notification automation in Shortcuts. An answer can be read for a day after it came, and up to five requests can be waiting at once.

`back` is how the person finds their way back when it is over: `title`, `link` (https), `about`, shown in Inbox with what came. `back.signal` is for a program that would rather wait than ask: make up a name of 32 to 64 random letters, digits, `-` or `_`, and when the request ends one line, `{"command": "…", "status": "heard"}`, is left at `GET https://api.routinerun.com/v1/signals/<name>`, for a week. Whoever knows the name can read it. An older app answers 409 `cannot_wait_for_an_answer`, and nothing is run.

## What comes back

Every request is answered at once with `202` and a command id:

```
{"command": "896ea5dc-1477-4edd-8a77-18333032f8f6", "accepted": true}
```

`202` means the relay handed it to Apple for the phone, not that it was done. The phone is the only place that knows the routines, so only the phone can say. Ask it:

```
GET /v1/in/<connection id>/commands/<command id>
```

`status` is one of the words below, and where the command started or found a run, `run` is its id — what `/runs/{run}/…` takes next:

```
{"command": "896ea5dc-…", "status": "done", "run": "3f0c2b1e-…"}
```

| Status | Meaning |
|---|---|
| `waiting` | The phone has not answered yet, or the answer is more than an hour old |
| `done` | Carried out |
| `refused` | The phone would not: a step that is not finished, a routine that runs one at a time, a policy. For a shortcut, the person said no, which holds for that shortcut for an hour |
| `tooOld` | Arrived after it stopped meaning anything |
| `runHadMoved` | A Next that expected another step |
| `alreadyDone` | The same command, again |
| `notFound` | No such routine, run or shortcut on the phone, or two shortcuts whose names read the same |
| `alreadyGoing` | A start of a routine that runs one at a time, with a run of it going: nothing started or ended, and `run` is the one going |
| `asked` | Waiting for the person's yes: a start sent with `askFirst`, or a shortcut |
| `running`, `ran` | A shortcut they allowed is running, or ran, with its `result` |
| `listening` | The shortcut ran, and the phone waits for the answer named in `then` |
| `heard`, `heardNothing` | The answer came, with `answer`, or the wait ended without one |
| `failed` | The shortcut failed. `why` is the reason, in Shortcuts' words or the shortcut's own, where the phone has one |
| `unfinished` | The shortcut was started and nothing came back: it failed, it is asking something on the phone, or the person left it before the end |
| `notStarted` | The person allowed it, and the bridge has not come for it. It may still, within ten minutes |
| `switchedOff`, `noBridge` | The switch for shortcuts is off for this address, or it asked to wait for an app's answer and the phone has no bridge to hear one |
| `busy` | Another shortcut this address asked for is still waiting or running: one at a time |
| `daySet` | A date that had no day was given one, and everything counted from it is armed (`set_date`, below) |
| `linked` | A date linked to an event in the person's calendar or to a reminder, which moves only there, or one counted from another date, which moves only with it: nothing changed |
| `wrongKind` | A day given to a moment that happens, or a moment marked on a date that is a day: nothing changed |

## How long a command waits

A command is not done if the phone gets it after this long:

| Command | Waits |
|---|---|
| A shortcut (`/shortcuts/run`, `run_shortcut`) | 10 minutes |
| Next | 15 minutes |
| Start | 1 hour |
| Events, notes, values, steps, a date's day, a moment | 24 hours |

On iOS 27 with the Routine Run bridge, a command is carried out within seconds, with the phone locked. On iOS 26, or without the bridge, it is carried out when the person taps the notification or opens the app.

## Errors

| Status | `error` | Meaning |
|---|---|---|
| 401 | `secret_needed` | No `Authorization: Bearer` header, and on `/v2/enqueue` no `routing_key` either |
| 401 | `unknown_address_or_secret` | The connection is gone, or the secret is wrong |
| 400 | `title_needed`, `routine_needed`, `text_needed`, `summary_needed` | The body is missing what that request needs |
| 400 | `body_not_json`, `not_an_alertmanager_notification`, `not_an_events_v2_event` | The body is not what that path reads |
| 400 | `name_needed`, `name_too_long`, `input_too_long` | `/shortcuts/run` without a name, or with more than it takes: an `input` is refused rather than cut |
| 403 | `switched_off` | The person has not turned on **Ask to run your shortcuts** for this address |
| 403 | `not_for_this_address`, `not_for_an_agent` | An address made for one system, or an agent's key, asked for what it may not |
| 404 | `not_found` | No such path |
| 404 | `result_gone` | The phone no longer has that shortcut's result |
| 400 | `then_not_readable`, `back_not_readable` | `/shortcuts/run` with a `then` or `back` the phone could not use; the sentence says what is missing |
| 409 | `cannot_wait_for_an_answer` | The app on this phone is a version from before `then` and `back.signal`. Nothing was run |
| 409 | `cannot_run_shortcuts` | The app on this phone is a version from before 1.8 |
| 409 | `phone_has_no_push_token` | The phone has not been reachable yet |
| 410 | `phone_gone` | The app was deleted from the phone |
| 413 | `body_too_long` | Bodies are 3000 characters at most; 64 KB on `/events`, `/pagerduty` and the formats below, of which what reaches the phone is cut to fit a push, on `POST /runs` with `written`, whose `written` may be 30,000 characters, and on `/shortcuts/run` |
| 413 | `too_long_for_a_push` | A written run is longer than one push and the app on the phone is a version that cannot fetch the rest. Write it shorter, or update the app |
| 429 | `too_many_requests` | 60 a minute for each address |

An address belongs to the copy of the app that made it. When a different build replaces it on the phone — a TestFlight build over one from Xcode, or the other way round — the phone gets a new push token, and older addresses answer `410` or are accepted and never arrive. Make the connection again on the phone and use the new address and secret.

## MCP

The same connection, for an assistant: `https://api.routinerun.com/mcp`, Streamable HTTP without sessions. Sign-in is OAuth 2.1 with PKCE (S256), clients registered dynamically or named by a client metadata URL; the metadata is at `/.well-known/oauth-protected-resource/mcp` and `/.well-known/oauth-authorization-server`. Signing in shows a code the person types on their phone, or offers a demo library. How each assistant adds it: [Connect Claude, ChatGPT and others](https://routinerun.com/help/assistants).

| Tool | What it does |
|---|---|
| `list_routines`, `get_routine` | Names and step counts; one routine's description and steps, its version and its written form, in the same words as the reads above |
| `list_runs`, `get_run` | The runs going, and where each stands |
| `start_run`, `next_step`, `pause_run`, `resume_run`, `stop_run`, `put_off_step`, `add_note`, `set_value`, `add_step` | The requests above, waiting up to 15 seconds for the phone's answer |
| `add_note` with `step` | From 1.5: the note goes on that step of the run, by its number, title or id. On a step the run has not reached it waits, and the person is told on the Lock Screen when the run gets there — the forecast at seven, heard at the walk. An older phone is refused rather than given a note on the wrong step |
| `add_step_button` | Puts one button that waits on a going run's step: put it aside, a deadline, or a check-in, in the written form's words. The run's own, until the person keeps it |
| `change_step`, `remove_step` | From 1.8: one step of a going run said better, or taken out of it. Only a step in hand or still ahead, for this run alone; `PATCH` and `DELETE` above |
| `save_from_run` | From 1.8: what the person said to keep, saved into the routine by the ids `get_run` lists under `waiting`; a run that has none becomes a routine. Waits for **Save** in Inbox, unless the assistant may save without asking and read notes and values and the routine is shared with nobody |
| `get_history` | How the last few days went: runs finished, stopped and going for each routine, the steps most often skipped or put off — never notes or values |
| `propose_routine_change` | A routine whole in its written form, shown on the phone to be saved or dropped |
| `plan_run` | Plans a run of a routine for a moment to come; it shows as Planned and begins then |
| `how_to_write_a_routine`, `routine_link`, `find_starter_routine` | The public tools below, here too, so one connector is enough |
| `start_new_run` | A run of steps the assistant writes, begun at once and kept out of Routines unless the person keeps it |
| `propose_new_routine` | A new routine in the written form, with no `from`, shown on the phone to be saved or dropped |
| `list_dates` | The person's named dates and moments that happen, which routines count from: each one's `description` where it has one (what it is, or how anybody can tell it has happened), its `kind` (`day`, `time` or `happens`), its day or moment (`on`), or `noDayYet`, when a moment last happened, whether it is `linked` to an event, a reminder or another `date` (then `countedFrom` says how: `7 days after Departure`), and the routines counting from it |
| `set_date` | Gives a named date its day: `on` is `2026-11-15` for a whole day, or a moment with its offset for a date with a time. What counts from it moves, or is armed if it had no day (`daySet`). A moment that happens and a linked date are left alone |
| `mark_moment` | Says a moment that happens has happened, now or `at` a moment up to a day ahead or a month back. Only a time later than the last one counts |
| `publish_routine` | Publishes a routine at `routinerun.com/c/<code>`: the steps only, cut as a phone's Publish cuts them. From 1.5 nothing goes up on the assistant's word: the routine goes to the phone, In hand shows exactly what would be public with Publish and Drop, and the answer is `asked` until the person decides; `command_status` then says `done` with `url` and `code`, or `refused`. An older phone is refused rather than published for. `code` replaces one this connection published |
| `add_comment` | From 1.5: a comment on a routine the person shares with other people, or on a step (its number, title or id) or a run of it, signed as the person and marked as the assistant's. It waits in In hand for the person's Post unless they set the assistant to save without asking. Nothing reads comments: what the others write never goes to an assistant |
| `unpublish_routine` | Takes a code this connection published down, for everybody |
| `list_shortcuts` | The names of the person's shortcuts, all or those with `match` in them, when the phone last read the list, `readAt`, left out where it never has, and where one would run, `runs`. Without the newest bridge the list is the one a bridge last read, all of it, or empty where none ever ran, and `run_shortcut` takes any name the person gives. From 1.8, and only while the person has **Ask to run your shortcuts** on for this connection |
| `run_shortcut` | Asks to run one of them by `name`, handing it `input`, text up to 4,000 characters. The person sees both and answers on the phone, so the answer is `asked`, or `running` at once for a shortcut they always allow this assistant; `command_status` then says `running`, `ran` with a `result` (`text` up to 20,000 characters, the inside of text files included, `cut` where there was more, `files` for everything else, by name, type and size), `unfinished`, `notStarted` or `refused`. Without the bridge their Allow opens Shortcuts to run it in front of them. With `then`, which needs iOS 27 and the bridge, it waits for an app's answer afterwards, `listening`, `heard` or `heardNothing`, and `back` is the way back to the chat ([Waiting for an answer](#waiting-for-an-answer)). `switchedOff`, `noBridge` and `busy` say why it was not asked. The result can be read for an hour |
| `command_status` | What became of a command |

`start_run`, `start_new_run` and `plan_run` take `ask_first`: the run then waits in In hand for the person's Start, and the receipt is `asked` until they answer — `done` or `refused`. A connection set to **Ask before starting** does this for every run. `get_run` carries the run's notes and values only where the person has turned on **Read notes and values** for that assistant. The server also offers prompts — `write_a_routine`, `review_my_week`, `plan_tomorrow`, `checklist_now`, `tidy_a_routine`, `where_am_i` — which clients show as commands. Every tool declares an `outputSchema`: a command answers `{command, status, run}`, with `status` one of the receipt's words, and a tool that reads says the shape of what it reads. The three that take a routine — `start_new_run`, `propose_new_routine`, `propose_routine_change` — take `written` as one JSON object, or as JSON text.

Reads are answered by the phone, so they need it reachable; a phone that does not answer in about 20 seconds is said to have not answered.

`list_dates`, `set_date` and `mark_moment` need a version of the app that knows dates. To a phone known to have an older one they say so and send nothing; a phone the relay has not heard from since is tried, and if it stays silent the answer says it may be too old.

### Writing a routine, with no sign-in

`https://api.routinerun.com/mcp/public` is a second MCP server for an assistant helping somebody who has connected nothing, or does not have the app yet. Nothing on it is anybody's, so it needs no sign-in.

| Tool | What it does |
|---|---|
| `how_to_write_a_routine` | The form the app reads, from [llms-routine.txt](https://routinerun.com/llms-routine.txt): its fields, the words its actions are, and what a routine that works in the app has. With `part: "actions"`, what each action takes and the shortcuts the app adds in one tap; with `part: "examples"`, three routines in the form |
| `routine_link` | Checks a routine in that form and returns a `routinerun.com/w?d=…` link that opens it on the app's review screen |
| `find_starter_routine` | The routines the app ships, found by words, each with its `description`, its steps and a link that adds it |

The routine sent to `routine_link` is turned into a link and not kept. 60 calls a minute from one address. Its one prompt, `write_a_routine`, is the signed-in server's, ending with `routine_link` rather than a suggestion on the phone.

### A button on your own site

A site that teaches, checks or schedules something can offer its routine to anybody who has the app, with a plain link and nothing else: no script, no key, no request from the reader's browser to us.

1. Write the routine in the written form, with buttons that `open` your own pages, and give it an `id` of its own, such as `"id": "example.com/practice"`.
2. Make the link once, when the site is built: the JSON, raw DEFLATE, base64url, after `https://routinerun.com/r?w=1&d=`. `routine_link` checks the routine and tells you what is wrong with it; the `/w` link it returns is the way back to an assistant, and opens the app on the page where an assistant's answer is looked over, so do not put that one on a site.
3. Put the link on the page:

```html
<a href="https://routinerun.com/r?w=1&d=…">Do this on a schedule in Routine Run</a>
```

On an iPhone with Routine Run the link opens the routine's page in the app, where the person adds it, adds and starts it, or starts it once without keeping it. Anywhere else, `routinerun.com/r` draws the routine and says where to get the app. Nothing about the reader is sent anywhere, and the routine travels inside the link.

With an `id`, a newer link of the same routine is offered as an update of the one the person already added (Update and start), not added beside it as a second copy, and runs going on it go on. Its steps keep their places by position, so add steps at the end and never move them. Change the `id` and it is a different routine. Builds up to 1.7 (468) do not read `id` and add a copy.

A published code does not suit a routine like this: a code is for a sign at a counter, and it keeps only links that carry no values, without tags.

The routine adds to the site, never stands in front of it: every page a step opens is one anybody can open in a browser. Leave `inApp` off where the site keeps progress or a sign-in in the browser, because a page opened over a step keeps its storage apart from Safari's.

### A page that answers a step {#answer-a-step}

A page can also hand one value back to the run that opened it, such as the score of a check. The button names the value, and a step can wait for it before Next:

```json
{"title": "Take the check",
 "buttons": [{"open": "https://example.com/#check", "returns": "score"}],
 "readiness": {"value": "score"}}
```

When the check is done, the page links to `routinerun://value?key=score&value=72`. The app keeps 72 on that step, in the run whose button opened the page, and opens the run there. It takes the value only under the name the button gave, and only within an hour of the press. A value that reads as a number is kept as a number. Without the app, or after the hour, the link does nothing. So show the score on the page as well. Builds before 1.7 open the page and take nothing back.

### A link that offers one run {#start-from-a-link}

To offer one run of a routine the reader already has, with its values said, link to `https://routinerun.com/s#d=` followed by base64url of:

```json
{"routineRun": 2, "run": {"of": {"name": "Pattern check"}, "values": {"pattern": "hash"}}}
```

The app finds the routine by its name and asks whether to start one run of it with those values. Nothing starts without Start, and a run already going is not ended. A phone that does not have the routine says so, so put the link that adds it beside this one. `of` can also say `code`, a published code that adds the routine first. The values stay after the `#`, so they never reach a server. Builds before 1.7 do not read it.

For a poster or a printed page, publish the routine and print its code's QR instead: `routinerun.com/c/<code>` is walked by the App Clip with nothing installed. A code carries the steps and their buttons, and leaves out the routine's times, tags and values.

Both servers are in the [official MCP registry](https://registry.modelcontextprotocol.io) as `com.routinerun/routine-run` and `com.routinerun/routine-writer`, and on Glama as [Routine Run](https://glama.ai/mcp/connectors/com.routinerun/routine-run) and [Routine Run writer](https://glama.ai/mcp/connectors/com.routinerun/routine-writer).

## PagerDuty

In PagerDuty, add a Generic Webhook (V3) subscription to the service, with the address followed by `/pagerduty` and a custom header `Authorization` set to `Bearer` and the secret. An incident's title becomes the event's title and its id the event's id, so a page that is sent twice starts one run.

## From other tools

These tools send to the address as they are, with nothing written for Routine Run on their side. Each event goes to the connection's Sources like any other, so which routine it starts is set on the phone — or said by the alert itself, where it says `routine`.

A notification that something has **cleared** — an Alertmanager or Grafana group that resolved, an Events API `resolve` or `acknowledge` — is answered and not passed on: nothing on the phone answers a recovery, and passed on it would read as a second page.

A repeat of the same alert within five minutes is one event (the phone's own policy, which can be changed). A repeat after that, while the run it started is still going, is queued behind it rather than ending it. If a tool repeats an unresolved alert every few hours, give the Routine Run route a long repeat interval.

### Prometheus Alertmanager

```yaml
receivers:
  - name: routinerun
    webhook_configs:
      - url: https://api.routinerun.com/v1/in/<connection id>/alertmanager
        http_config:
          authorization:
            credentials: rr_…
route:
  routes:
    - receiver: routinerun
      matchers: [severity="page"]
      repeat_interval: 24h
```

The title is `[FIRING:2] HighLatency`, the body the `summary` and `description` annotations, and the event's id the group's labels, so the run is called after the group. An annotation `routine: When something breaks` on the alert rule starts that routine whatever the Sources say.

### Grafana

Alerting › Contact points › Webhook. URL: the address followed by `/grafana`. Under Optional settings, Authorization header scheme `Bearer` and credentials the secret. Read as Alertmanager's, with Grafana's own title.

### Anything that pages PagerDuty

Alertmanager, Grafana, Uptime Kuma and Zabbix let the PagerDuty address be changed, and then the secret goes where the integration key goes:

| Tool | Address field | Key field |
|---|---|---|
| Alertmanager, `pagerduty_configs` | `url: https://api.routinerun.com/v1/in/<connection id>/v2/enqueue` | `routing_key: rr_…` |
| Grafana, PagerDuty contact point | API URL, under Optional settings | Integration Key |
| Uptime Kuma, PagerDuty | Integration URL | Integration Key |

`payload.summary` is the title, `custom_details` the body, `dedup_key` the event's id. `custom_details.routine` names the routine to start.

### Uptime Kuma, Healthchecks and other webhooks

Any tool with a plain webhook works with `/events` and a header. Uptime Kuma: Notification type **Webhook**, Post URL the address followed by `/events`, body **application/json**, and Additional Headers `{"Authorization": "Bearer rr_…"}`; its `msg` becomes the title. Healthchecks: integration **Webhook**, method POST, the same URL and header, and any body — its first line is the title.

### Apprise, and everything built on it

```
jsons://api.routinerun.com/v1/in/<connection id>/events?+Authorization=Bearer%20rr_…
```

### A script

```
curl https://api.routinerun.com/v1/in/<connection id>/events \
  -H "Authorization: Bearer rr_…" \
  -d "Backup failed on nas01"
```

## An agent's key

A connection made on the phone as **An agent for one routine** has a key, `rr_…`, that works in two places: as the Bearer on the MCP server at `https://api.routinerun.com/mcp`, where it is listed `get_routine`, `list_runs`, `get_run`, `next_step`, `add_note`, `set_value` and `command_status`, and at its own script address, where it may `GET /routines`, `/routines/{routine}`, `/runs`, `/runs/{run}` and `/commands/{id}`, and `POST /runs/{run}/next`, `/runs/{run}/notes` and `PUT /runs/{run}/values/{key}`. Anything else is `403 not_for_an_agent`. It reaches the runs of that one routine, their notes and values included, and the phone refuses it anything else. It does not expire; removing the connection on the phone ends it.

## What the relay keeps

The connection's address and name, for an agent's key or a helper the routine it is for as an identifier, when it was last used, a token for reaching the phone, and a fingerprint of the secret. Not the body of anything you send: it is passed to the phone and not kept, and Apple holds it until the phone is reachable, a day at most. A command too long for one push waits on the relay sealed under a key that goes only to the phone, until the phone takes it or the command expires: ten minutes for a shortcut, an hour for a run, a day for anything else. The phone's answer, one word, is kept for about an hour, or about two days where it is about an answer a shortcut's request waits for. For a routine published with `publish_routine`, the code, the connection that published it, the command that asked, and when; the routine is in iCloud's public database, not on the relay. The [privacy page](https://routinerun.com/privacy) says the rest.

The whole of it in OpenAPI: [openapi.json](https://routinerun.com/developers/openapi.json).
