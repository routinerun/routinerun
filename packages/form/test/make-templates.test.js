// The site's builder (web/make/): every template it offers compiles to a routine these
// checks take, and an answer pasted back into the form comes out as it went in.
// Run: node --test test/*.test.js
//
// The builder lives in the site, not in this package, so in a copy of the package without
// the site beside it (the public repository, npm) there is nothing to test and these skip.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { problems } from "../src/index.js";
import { linkFor } from "../src/link.js";

const site = new URL("../../../web/make/", import.meta.url);
const here = existsSync(fileURLToPath(new URL("model.js", site)));
const load = async () => ({
  ...(await import(new URL("model.js", site))),
  ...(await import(new URL("templates.js", site))),
  catalogue: (await import(new URL("shortcuts.js", site))).default,
});

test("every template compiles to a routine the app takes, and makes a link", { skip: !here }, async () => {
  const { TEMPLATES, compile, catalogue } = await load();
  for (const [kind, t] of Object.entries(TEMPLATES)) {
    const routine = compile(t.make(), catalogue);
    assert.deepEqual(problems(routine, { needsSteps: true, upTo: 2 }), [], `${kind}: ${problems(routine)[0]}`);
    const { link, problem } = await linkFor(routine);
    assert.equal(problem, undefined, kind);
    assert.ok(link, `${kind} is short enough for a link`);
  }
});

test("a recipe's shopping list is its first step, and a week plan's days are deadlines", { skip: !here }, async () => {
  const { TEMPLATES, compile } = await load();
  const recipe = compile(TEMPLATES.recipe.make());
  assert.equal(recipe.steps[0].title, "Get the ingredients");
  assert.match(recipe.steps[0].description, /^- 4 eggs$/m);
  assert.deepEqual(recipe.values, { serves: 2 });
  const week = compile(TEMPLATES.week.make());
  assert.equal(week.steps.length, 7);
  assert.deepEqual(week.steps[2].deadline, { day: 3, at: "20:00", kind: "doneBy", late: "keep" });
});

test("every kind of button the builder offers is one the app takes", { skip: !here }, async () => {
  const { compile, blankState, blankStep, catalogue } = await load();
  const state = blankState("blank");
  state.name = "Buttons";
  state.when = { mode: "daily", at: "07:30" };
  state.steps = [blankStep({
    title: "Everything",
    ask: { prompt: "Your weight this morning", key: "weight" },
    say: "Here we go",
    buttons: [
      { type: "link", label: "Video", value: "https://example.com/v", input: "" },
      { type: "call", label: "", value: "+1 (555) 010-0100", input: "" },
      { type: "sms", label: "Text me", value: "555 0100", input: "" },
      { type: "directions", label: "", value: "Whole Foods, Union Square", input: "" },
      { type: "copy", label: "Code", value: "SAVE10", input: "" },
      { type: "shortcut", label: "", value: catalogue[0].name, input: "" },
      { type: "link", label: "Not a link", value: "nope", input: "" },
    ],
  })];
  const routine = compile(state, catalogue);
  assert.deepEqual(problems(routine, { needsSteps: true, upTo: 2 }), []);
  const step = routine.steps[0];
  assert.equal(step.buttons.length, 6, "the one that is not a link is left out");
  assert.equal(step.buttons[1].open, "tel:+15550100100");
  assert.equal(step.links[0].url, catalogue[0].link, "a shortcut brings the link to get it");
});

test("an answer pasted back fills the form and comes out as it went in", { skip: !here }, async () => {
  const { TEMPLATES, compile, fromWritten, answerIn, catalogue } = await load();
  for (const kind of ["recipe", "week", "workout", "checklist"]) {
    const routine = compile(TEMPLATES[kind].make(), catalogue);
    const wrapped = `Here it is:\n\n\`\`\`json\n${JSON.stringify(routine, null, 2)}\n\`\`\`\n\nCopy it and open the app.`;
    const back = compile(fromWritten(answerIn(wrapped), catalogue), catalogue);
    assert.deepEqual(back, routine, kind);
  }
  // What the form has no field for is kept as it came.
  const odd = { routineRun: 2, name: "Odd", tags: ["x"], steps: [{ title: "A", buttons: [{ run: "pause" }], does: [{ shortcut: "Somebody's own" }], readiness: "confirm" }] };
  assert.deepEqual(compile(fromWritten(odd, catalogue), catalogue), { ...odd, colour: "blue" });
});

test("Send to… writes the words and no address, and reads back into the form", { skip: !here }, async () => {
  const { compile, fromWritten, blankState, blankStep, catalogue } = await load();
  const state = blankState("blank");
  state.name = "Send";
  state.steps = [blankStep({
    title: "Monday",
    buttons: [
      { type: "send", service: "slack", label: "Tell the group", value: "{param:name} finished Monday", event: "" },
      { type: "send", service: "discord", label: "", value: "Done", event: "" },
      { type: "send", service: "googlechat", label: "", value: "Done", event: "" },
      { type: "send", service: "zapier", label: "", value: "", event: "" },
      { type: "send", service: "ifttt", label: "", value: "Monday", event: "plan finished" },
      { type: "send", service: "slack", label: "", value: "", event: "" },
      { type: "send", service: "ifttt", label: "", value: "x", event: "" },
    ],
  })];
  const routine = compile(state, catalogue);
  assert.deepEqual(problems(routine, { needsSteps: true, upTo: 2 }), []);
  const buttons = routine.steps[0].buttons;
  assert.equal(buttons.length, 5, "a Slack with no words and an IFTTT with no event are left out");
  assert.deepEqual(buttons[0], { slack: { text: "{param:name} finished Monday" }, title: "Tell the group" });
  assert.deepEqual(buttons[3], { zapier: {} });
  assert.deepEqual(buttons[4], { ifttt: { event: "plan_finished", values: ["Monday"] } });
  assert.ok(!JSON.stringify(buttons).includes("http"), "no address travels with it");
  const back = fromWritten(routine, catalogue);
  assert.deepEqual(compile(back, catalogue).steps[0].buttons, buttons);
  // One with a secret's own name has no field in the form, so it is kept as it came.
  const named = { routineRun: 2, name: "N", steps: [{ title: "A", buttons: [{ slack: { text: "Hi", secret: "team" } }] }] };
  assert.deepEqual(compile(fromWritten(named, catalogue), catalogue).steps[0].buttons, named.steps[0].buttons);
});

// Every kind the builder makes, in one routine: the store's build is checked against the
// same routine (scripts are in the session's notes; the test here is the form's own checks).
export async function everyKind() {
  const { compile, blankState, blankStep, catalogue } = await load();
  const state = blankState("week");
  state.name = "Everything";
  state.anchor = { mode: "date", name: "Race day" };
  state.dayTime = "19:30";
  state.steps = [
    blankStep({
      title: "Long run", day: 14, timed: "long run",
      ask: { prompt: "Your weight this morning", key: "weight" },
      buttons: [
        { type: "later", label: "", value: "2", input: "", service: "", event: "" },
        { type: "alarm", label: "", value: "40", input: "Marinade is ready", service: "", event: "" },
        { type: "reminder", label: "", value: "Take the dough out", input: "90", service: "", event: "" },
        { type: "reminder", label: "", value: "Buy shoes", input: "", service: "", event: "" },
        { type: "checkin", label: "Keep asking me", value: "Drank a glass of water?", input: "2", service: "", event: "every" },
        { type: "checkin", label: "", value: "Stretched?", input: "3", service: "", event: "once" },
        { type: "count", label: "+1 set", value: "sets", input: "", service: "", event: "" },
        { type: "line", label: "", value: "Ate: {param:meal}", input: "log", service: "", event: "" },
        { type: "health", label: "", value: "{param:weight}", input: "", service: "weight", event: "" },
        { type: "health", label: "", value: "250", input: "", service: "water", event: "" },
        { type: "scene", label: "", value: "Cooking", input: "", service: "", event: "" },
        { type: "send", label: "", value: "Done", input: "", service: "pushover", event: "" },
        { type: "send", label: "", value: "", input: "", service: "healthchecks", event: "" },
        { type: "send", label: "", value: "Done", input: "", service: "discord", event: "" },
      ],
    }),
    blankStep({ title: "Race", day: 0 }),
  ];
  return { state, routine: compile(state, catalogue) };
}

test("every new kind compiles to what the app takes, and reads back into the form", { skip: !here }, async () => {
  const { compile, fromWritten, catalogue } = await load();
  const { routine } = await everyKind();
  assert.deepEqual(problems(routine, { needsSteps: true, upTo: 2 }), []);
  const [run, race] = routine.steps;
  assert.equal(run.buttons.length, 14);
  assert.deepEqual(run.buttons[0], { putAside: { hours: 2 } });
  assert.deepEqual(run.buttons[1], { alarm: { title: "Marinade is ready", in: 40 } });
  assert.deepEqual(run.buttons[3], { reminder: { title: "Buy shoes" } });
  assert.deepEqual(run.buttons[4], { checkIn: { question: "Drank a glass of water?", about: "run", meanwhile: false, every: { hours: 2 } }, title: "Keep asking me" });
  assert.deepEqual(run.buttons[5].checkIn.hours, 3);
  assert.deepEqual(run.buttons[8], { health: { log: "weight", amount: "{param:weight}" } });
  assert.deepEqual(run.buttons[9], { health: { log: "water", amount: 250 } });
  assert.ok(run.does.some(a => a.howLong === "long-run"));
  assert.deepEqual(run.deadline, { from: { date: "Race day", days: -14, hours: 19.5 }, kind: "doneBy", late: "keep" });
  assert.deepEqual(race.deadline.from.days, -0);
  assert.deepEqual(routine.dates, [{ name: "Race day" }], "the date goes out with no day: each person sets theirs");
  const back = fromWritten(routine, catalogue);
  assert.equal(back.anchor.mode, "date");
  assert.equal(back.dayTime, "19:30");
  assert.deepEqual(compile(back, catalogue), routine);
});

test("a date the builder did not write is kept as it came", { skip: !here }, async () => {
  const { compile, fromWritten, catalogue } = await load();
  const written = {
    routineRun: 2, name: "Exam",
    dates: [{ name: "Exam", on: "2027-01-10" }],
    steps: [{ title: "Revise", deadline: { from: { date: "Exam", days: -3, hours: 9 }, kind: "doneBy", late: "ask" } }],
  };
  const back = fromWritten(written, catalogue);
  assert.equal(back.anchor.mode, "start");
  assert.deepEqual(compile(back, catalogue).steps[0].deadline, written.steps[0].deadline);
  assert.deepEqual(compile(back, catalogue).dates, written.dates);
});
