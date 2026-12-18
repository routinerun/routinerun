# The written form

A routine leaves Routine Run in one shape: the **written form**. It is what an assistant writes when asked for a routine, what the MCP tools and `POST /runs` take, and what a share link, a published code and a file an organisation hosts carry.

It is pinned by JSON Schemas (draft 2020-12): form 2, the one written now, by [`written-routine.v2.schema.json`](written-routine.v2.schema.json), and form 1 by [`written-routine.v1.schema.json`](written-routine.v1.schema.json), both published under `https://routinerun.com/developers/`. The app writes those files from its own reader's tables, and a test fails while a committed copy differs, so a schema cannot describe a form the app does not read.

## Versions

Every routine says its form in `"routineRun"`. The app reads forms **1** and **2**, and teaches and hands out form 2.

Form 2, pinned by [`written-routine.v2.schema.json`](written-routine.v2.schema.json) (`$id`: `https://routinerun.com/schema/routine.v2.json`), says the same routine in the app's own words:
- `description` for `about`;
- `repeats` for a step's `times`;
- one `deadline` object for a step's ten deadline keys;
- `triggers` for a routine's `times`.

It also says what form 1 could not: notes, places, a step's tags and check-ins, other triggers, reactions, and a value's kind where reading it plainly would be wrong.

And it says every setting a starter carries, because the starters are form 2 files and nothing else (`routines/` in the public repository):
- a step's `readiness`, what Next waits for: `"confirm"`, `"confirmSaying"`, `"nothingLeftUnplaced"`, `"whileFocusIsOn"`, `{"notBefore": "09:00"}`, `{"after": {"minutes": 20}}` or `{"waitsFor": "the courier"}`;
- a step's `keepsScreenAwake`;
- a step's `timeUp`, what happens when its minutes run out: `{"advances": true, "reminds": false, "does": [{"say": "Walk"}]}`, with `tellMe` as in `deadline`. Left out, it says so and stays;
- `pass` beside an action in `does`, `timeUp.does` or `buttons`, for which times through the step it happens on: `"firstTime"`, `"afterTheFirst"`, `"lastTime"`, `"everyTimeButTheLast"`, or `{"kind": "onlyOn", "value": 3}` and `{"kind": "everyOther", "value": 1}`. Left out, every time;
- `actionButton: true` on a button the Action button may press too;
- `inApp: true` beside an `open` whose address is an `https` page, which then opens over the step, and closing it comes back to the step. A reader that does not know it opens the same page in Safari. A page opened over the step keeps its cookies and storage apart from Safari's, so a site that keeps somebody's sign-in or progress in the browser is better left to Safari;
- `returns` beside an `open`: the name of the one value the page may hand back with `routinerun://value?key=<name>&value=<value>`, within an hour of the press. It is kept on that step in that run, and a step can wait for it with `"readiness": {"value": "<name>"}`. A reader that does not know it opens the page and takes nothing back;
- `{"note": {"text": "…", "kind": "written"}}` for a note the step writes itself rather than asks for, and `{"count": {"key": "reps", "on": "step"}}` for a count kept on the step rather than the run;
- the routine's `comesRoundAgain`: `"atOnce"`, `{"after": {"days": 1}}` or `{"spaced": "days"}`, with `"from": "started"` or `"firstStep"` where the gap is not counted from the run finishing.

None of these is ever written into form 1. Form 1 is read for ever and turned into form 2 by one table, the app's and `@routinerun/form`'s alike. Links, codes and hosted files carry form 2, which every build since 1.3 reads; a link still says `w=1`, because 1.3 refuses a higher number there, and a reader goes by `routineRun` inside. The request to an assistant has taught form 2 since 15 November 2026, and the relay's tools ask for it; an answer in form 1 is still read.

- A reader takes every form up to the newest it knows, and refuses a newer one with a sentence naming both numbers. The relay that carries routines to the phone does the same.
- A form changes number only when something already valid would be read differently. Adding an optional field, an action word or a colour does not.

## What is allowed and what is read

The schema says what a writer should write. The app reads a little more, because a model on the phone writes it and nobody is there to send it back: a capital in a colour, `"Monday"` for `"mon"`, `"9.30"` for `"09:30"`, a label beside an action, or its kind named in a `"type"` field.

**An action word the reader does not know is not an error.** It becomes a step action that does nothing and says it needs a newer version, the import screen names the word, and it is written back out exactly as it came, so the version that knows the word reads it whole.

**A webhook preset** (`telegram`, `discord`, …) is written under its id, or as `preset:<id>`. A bare id that is also one of the app's own words is the app's word, so a preset whose id is a word is always written with the prefix.

**A colour** is one of the twelve names, or `#RRGGBB` for any other. A model is told the names; the hex is what the app writes for a colour somebody chose by hand.

## Where it travels

| Where | Shape |
|---|---|
| Share link | `https://routinerun.com/r?w=1&d=…`: the JSON, raw DEFLATE, base64url. One routine is an object, several are a list. Links with `v=1` carry the app's own bundle and are still read — and are what the app writes until the build that reads `w=1` has reached the App Store, so a link never reaches a phone that cannot open it. |
| Published code | The JSON as text in the public record's `bundle` field. A record from before holds the app's bundle there; the two are told apart by `"routineRun"`. |
| An organisation's file | `<path>.json` beside the page, the JSON itself. |
| `routine_link`, `/w` | The JSON, as the assistant wrote it, deflated onto `https://routinerun.com/w?d=…`. |

A link and a code carry no phone's identity: no `from`, no step `was`; those are for an assistant changing a routine that is already on the phone. A routine handed out by a link or a file can carry an `id` of its author's, the same in every copy, such as `"learn.routinerun.com/algorithms"`: a newer copy under the same `id` is then offered as an update of the one already added rather than added beside it, and its steps keep their places by position, so steps are added at the end. Without an `id`, every link arrives as a routine of its own. Read from the build after 1.7 (468).
