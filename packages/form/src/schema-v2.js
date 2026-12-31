// Written by the app's own reader (WrittenRoutineSchema.swift); do not edit. A test
// in the app fails while this is not what the reader would write.
export default {
  "$defs" : {
    "action" : {
      "anyOf" : [
        {
          "description" : "runs a Shortcuts shortcut by its exact name, handing it the input if there is one",
          "properties" : {
            "shortcut" : {
              "anyOf" : [
                {
                  "type" : "string"
                },
                {
                  "properties" : {
                    "input" : {
                      "type" : "string"
                    },
                    "name" : {
                      "type" : "string"
                    }
                  },
                  "required" : [
                    "name",
                    "input"
                  ],
                  "type" : "object"
                }
              ]
            }
          },
          "required" : [
            "shortcut"
          ],
          "type" : "object"
        },
        {
          "description" : "opens a link; to show where to press on a web page, end its address with #:~:text= and words exactly as they stand there, URL-encoded (#:~:text=Start%20a%20return), and Safari scrolls to them and marks them",
          "properties" : {
            "open" : {
              "pattern" : "^[A-Za-z][A-Za-z0-9+.-]*:",
              "type" : "string"
            }
          },
          "required" : [
            "open"
          ],
          "type" : "object"
        },
        {
          "description" : "says the words out loud, in my phone's language unless \"lang\" names another",
          "properties" : {
            "say" : {
              "anyOf" : [
                {
                  "type" : "string"
                },
                {
                  "properties" : {
                    "lang" : {
                      "type" : "string"
                    },
                    "language" : {
                      "type" : "string"
                    },
                    "text" : {
                      "type" : "string"
                    }
                  },
                  "required" : [
                    "text"
                  ],
                  "type" : "object"
                }
              ]
            }
          },
          "required" : [
            "say"
          ],
          "type" : "object"
        },
        {
          "description" : "puts the text on the clipboard",
          "properties" : {
            "copy" : {
              "type" : "string"
            }
          },
          "required" : [
            "copy"
          ],
          "type" : "object"
        },
        {
          "description" : "asks me to write a note, with this as the prompt",
          "properties" : {
            "note" : {
              "anyOf" : [
                {
                  "type" : "string"
                },
                {
                  "additionalProperties" : false,
                  "properties" : {
                    "kind" : {
                      "description" : "Asked for with these words as the prompt, written with them, somebody picked from Contacts (their name kept under value, their number and address as phone and email), asked with the phone's model offering to write it from a line, written by the phone's model from these words as its prompt (model: the answer kept under value, or as a note), or a picture Image Playground makes from them (picture: kept as a note). Left out, asked.",
                      "enum" : [
                        "asked",
                        "written",
                        "contact",
                        "helped",
                        "model",
                        "picture"
                      ]
                    },
                    "text" : {
                      "type" : "string"
                    },
                    "value" : {
                      "description" : "Asked only: the run value the answer is kept under, so {param:…} can say it later. Left out, a note.",
                      "type" : "string"
                    }
                  },
                  "required" : [
                    "text"
                  ],
                  "type" : "object"
                }
              ]
            }
          },
          "required" : [
            "note"
          ],
          "type" : "object"
        },
        {
          "description" : "adds one to a number value",
          "properties" : {
            "count" : {
              "anyOf" : [
                {
                  "type" : "string"
                },
                {
                  "additionalProperties" : false,
                  "properties" : {
                    "key" : {
                      "type" : "string"
                    },
                    "on" : {
                      "description" : "A value of the run, or of the step in hand. Left out, the run.",
                      "enum" : [
                        "run",
                        "step"
                      ]
                    }
                  },
                  "required" : [
                    "key"
                  ],
                  "type" : "object"
                }
              ]
            }
          },
          "required" : [
            "count"
          ],
          "type" : "object"
        },
        {
          "description" : "sets a value to the current moment",
          "properties" : {
            "now" : {
              "type" : "string"
            }
          },
          "required" : [
            "now"
          ],
          "type" : "object"
        },
        {
          "description" : "keeps how long this step took",
          "properties" : {
            "howLong" : {
              "type" : "string"
            }
          },
          "required" : [
            "howLong"
          ],
          "type" : "object"
        },
        {
          "description" : "moves the run on: next, pause, finish or stop, or to a step by its number with {\"run\": \"step\", \"step\": 2}",
          "properties" : {
            "run" : {
              "enum" : [
                "next",
                "pause",
                "finish",
                "stop",
                "step",
                "anotherRound",
                "keepAsking",
                "startOver"
              ]
            }
          },
          "required" : [
            "run"
          ],
          "type" : "object"
        },
        {
          "description" : "puts this step aside and brings it back then, while the run goes on — \"followUp\" is the step's own followUp, a name is one of my own Not now answers, an object is a followUp said here",
          "properties" : {
            "putAside" : {
              "anyOf" : [
                {
                  "description" : "\"followUp\" for the step's own followUp, or the name of one of my own Not now answers.",
                  "type" : "string"
                },
                {
                  "properties" : {
                    "alarm" : {
                      "type" : "boolean"
                    },
                    "at" : {
                      "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
                      "type" : "string"
                    },
                    "days" : {
                      "type" : "integer"
                    },
                    "hours" : {
                      "type" : "number"
                    },
                    "name" : {
                      "type" : "string"
                    },
                    "soonerIf" : {
                      "type" : "string"
                    },
                    "wholeRun" : {
                      "type" : "boolean"
                    },
                    "workdays" : {
                      "type" : "boolean"
                    }
                  },
                  "type" : "object"
                }
              ]
            }
          },
          "required" : [
            "putAside"
          ],
          "type" : "object"
        },
        {
          "description" : "gives this step a deadline counted from the press: \"hours\" from now, or \"at\" the next time it is that time (\"days\" on); \"kind\" is by or startBy, \"late\" skip, keep or ask, \"tellMe\" as for a step",
          "properties" : {
            "deadline" : {
              "properties" : {
                "at" : {
                  "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
                  "type" : "string"
                },
                "days" : {
                  "type" : "integer"
                },
                "hours" : {
                  "type" : "number"
                },
                "kind" : {
                  "enum" : [
                    "by",
                    "startBy"
                  ]
                },
                "late" : {
                  "enum" : [
                    "skip",
                    "keep",
                    "ask"
                  ]
                },
                "tellMe" : {
                  "enum" : [
                    "alarm",
                    "notification",
                    "calendar",
                    "reminders"
                  ]
                },
                "workdays" : {
                  "type" : "boolean"
                }
              },
              "type" : "object"
            }
          },
          "required" : [
            "deadline"
          ],
          "type" : "object"
        },
        {
          "description" : "asks a question about this step, or the run with \"about\": \"run\", once (\"hours\" or \"at\") or \"every\" so many minutes, hours or days until it is answered; meanwhile the step goes to the end or the run pauses unless \"meanwhile\" is false, and a run waiting on somebody's reply says Waiting rather than Paused with \"waitsOnSomebody\": true; \"answers\" are now, later, last or skip for a step and resume, pause, next, finish or stop for a run",
          "properties" : {
            "checkIn" : {
              "properties" : {
                "about" : {
                  "enum" : [
                    "step",
                    "run"
                  ]
                },
                "answers" : {
                  "items" : {
                    "anyOf" : [
                      {
                        "enum" : [
                          "now",
                          "later",
                          "last",
                          "skip",
                          "keepAsking",
                          "startOver",
                          "resume",
                          "pause",
                          "next",
                          "finish",
                          "stop"
                        ]
                      },
                      {
                        "additionalProperties" : false,
                        "properties" : {
                          "answer" : {
                            "enum" : [
                              "now",
                              "later",
                              "last",
                              "skip",
                              "keepAsking",
                              "startOver",
                              "resume",
                              "pause",
                              "next",
                              "finish",
                              "stop",
                              "step"
                            ]
                          },
                          "label" : {
                            "description" : "What the answer is called on the card, in place of the word's own.",
                            "type" : "string"
                          },
                          "step" : {
                            "description" : "For \"step\": the step of the run it goes back to, counted from 1.",
                            "type" : "integer"
                          }
                        },
                        "required" : [
                          "answer"
                        ],
                        "type" : "object"
                      }
                    ]
                  },
                  "type" : "array"
                },
                "at" : {
                  "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
                  "type" : "string"
                },
                "atTheEnd" : {
                  "additionalProperties" : false,
                  "description" : "What happens when endsAfter runs out with nobody answering. Left out: comesBack, the step or the run back in hand.",
                  "properties" : {
                    "answer" : {
                      "description" : "For \"answer\": which of its answers, counted from 1.",
                      "minimum" : 1,
                      "type" : "integer"
                    },
                    "does" : {
                      "enum" : [
                        "comesBack",
                        "markLate",
                        "answer",
                        "stop"
                      ]
                    }
                  },
                  "required" : [
                    "does"
                  ],
                  "type" : "object"
                },
                "days" : {
                  "type" : "integer"
                },
                "endsAfter" : {
                  "description" : "Beside every: stops asking after so many asks. Left out, it asks until it is answered.",
                  "minimum" : 1,
                  "type" : "integer"
                },
                "every" : {
                  "additionalProperties" : false,
                  "description" : "One unit and how many.",
                  "minProperties" : 1,
                  "properties" : {
                    "days" : {
                      "minimum" : 1,
                      "type" : "integer"
                    },
                    "hours" : {
                      "minimum" : 1,
                      "type" : "integer"
                    },
                    "minutes" : {
                      "minimum" : 1,
                      "type" : "integer"
                    }
                  },
                  "type" : "object"
                },
                "hours" : {
                  "type" : "number"
                },
                "meanwhile" : {
                  "type" : "boolean"
                },
                "pattern" : {
                  "description" : "Beside every: how the gap changes. lessOften doubles it after each Not yet, up to a month, and asks again after the same gap when nobody answers; moreOften halves it after each ask.",
                  "enum" : [
                    "same",
                    "lessOften",
                    "moreOften"
                  ]
                },
                "question" : {
                  "type" : "string"
                },
                "quietly" : {
                  "type" : "boolean"
                },
                "tellMe" : {
                  "description" : "How it reaches you. Left out: a card each time. calendar: each ask an event in the day. reminders: the next ask waits in Reminders. alarm: every ask rings, in the alarm hours set on the phone.",
                  "enum" : [
                    "notification",
                    "calendar",
                    "reminders",
                    "alarm"
                  ]
                },
                "waitsOnSomebody" : {
                  "type" : "boolean"
                },
                "when" : {
                  "description" : "\"ask\": the day and time are picked when it is pressed. With every beside it, it asks then and on that rhythm after; without, once, then.",
                  "enum" : [
                    "ask"
                  ]
                },
                "workdays" : {
                  "type" : "boolean"
                }
              },
              "type" : "object"
            }
          },
          "required" : [
            "checkIn"
          ],
          "type" : "object"
        },
        {
          "description" : "sets a value",
          "properties" : {
            "set" : {
              "properties" : {
                "key" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : "string"
                },
                "to" : {
                  "type" : "string"
                }
              },
              "required" : [
                "key"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "set"
          ],
          "type" : "object"
        },
        {
          "description" : "adds a number to a value",
          "properties" : {
            "add" : {
              "properties" : {
                "key" : {
                  "type" : "string"
                },
                "number" : {
                  "type" : "number"
                }
              },
              "required" : [
                "key"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "add"
          ],
          "type" : "object"
        },
        {
          "description" : "adds a line to a text value",
          "properties" : {
            "addLine" : {
              "properties" : {
                "key" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : "string"
                },
                "to" : {
                  "type" : "string"
                }
              },
              "required" : [
                "key"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "addLine"
          ],
          "type" : "object"
        },
        {
          "description" : "shows only routines and runs tagged with this word until this run stops, finishes or is paused, so everything else is out of sight while it goes",
          "properties" : {
            "focus" : {
              "type" : "string"
            }
          },
          "required" : [
            "focus"
          ],
          "type" : "object"
        },
        {
          "description" : "sends a request to a server; method is GET, POST, PUT or DELETE, POST if left out",
          "properties" : {
            "webhook" : {
              "properties" : {
                "body" : {

                },
                "headers" : {
                  "additionalProperties" : {
                    "type" : "string"
                  },
                  "type" : "object"
                },
                "method" : {
                  "enum" : [
                    "GET",
                    "POST",
                    "PUT",
                    "DELETE"
                  ]
                },
                "url" : {
                  "pattern" : "^https?://",
                  "type" : "string"
                }
              },
              "required" : [
                "url"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "webhook"
          ],
          "type" : "object"
        },
        {
          "description" : "puts an event in my calendar, starting in so many minutes and lasting so many",
          "properties" : {
            "event" : {
              "properties" : {
                "in" : {
                  "type" : "integer"
                },
                "minutes" : {
                  "type" : "integer"
                },
                "notes" : {
                  "type" : "string"
                },
                "title" : {
                  "type" : "string"
                }
              },
              "required" : [
                "title"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "event"
          ],
          "type" : "object"
        },
        {
          "description" : "adds a reminder to Reminders, due in so many minutes",
          "properties" : {
            "reminder" : {
              "properties" : {
                "in" : {
                  "type" : "integer"
                },
                "list" : {
                  "type" : "string"
                },
                "notes" : {
                  "type" : "string"
                },
                "title" : {
                  "type" : "string"
                }
              },
              "required" : [
                "title"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "reminder"
          ],
          "type" : "object"
        },
        {
          "description" : "rings an alarm in so many minutes",
          "properties" : {
            "alarm" : {
              "properties" : {
                "in" : {
                  "type" : "integer"
                },
                "title" : {
                  "type" : "string"
                }
              },
              "required" : [
                "title",
                "in"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "alarm"
          ],
          "type" : "object"
        },
        {
          "description" : "runs a Home scene by its exact name",
          "properties" : {
            "scene" : {
              "anyOf" : [
                {
                  "type" : "string"
                },
                {
                  "properties" : {
                    "home" : {
                      "type" : "string"
                    },
                    "name" : {
                      "type" : "string"
                    }
                  },
                  "required" : [
                    "name"
                  ],
                  "type" : "object"
                }
              ]
            }
          },
          "required" : [
            "scene"
          ],
          "type" : "object"
        },
        {
          "description" : "writes to Health: water (ml), mindful (minutes) or weight (kg)",
          "properties" : {
            "health" : {
              "properties" : {
                "amount" : {
                  "type" : [
                    "number",
                    "string"
                  ]
                },
                "log" : {
                  "enum" : [
                    "water",
                    "mindful",
                    "weight"
                  ]
                }
              },
              "required" : [
                "log",
                "amount"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "health"
          ],
          "type" : "object"
        },
        {
          "description" : "calls a Home Assistant service; \"data\" adds fields, \"address\" is where it answers if not homeassistant.local",
          "properties" : {
            "homeassistant" : {
              "properties" : {
                "address" : {
                  "type" : "string"
                },
                "call" : {
                  "type" : "string"
                },
                "data" : {
                  "type" : "object"
                },
                "entity" : {
                  "type" : "string"
                },
                "secret" : {
                  "type" : "string"
                }
              },
              "required" : [
                "call"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "homeassistant"
          ],
          "type" : "object"
        },
        {
          "description" : "posts to a Slack channel through its incoming webhook",
          "properties" : {
            "slack" : {
              "properties" : {
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : "string"
                }
              },
              "required" : [
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "slack"
          ],
          "type" : "object"
        },
        {
          "description" : "pushes a message through ntfy, to a topic I name",
          "properties" : {
            "ntfy" : {
              "properties" : {
                "server" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : "string"
                },
                "title" : {
                  "type" : "string"
                },
                "topic" : {
                  "type" : "string"
                }
              },
              "required" : [
                "topic",
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "ntfy"
          ],
          "type" : "object"
        },
        {
          "description" : "triggers, acknowledges or resolves a PagerDuty incident; trigger needs a summary",
          "properties" : {
            "pagerduty" : {
              "properties" : {
                "action" : {
                  "type" : "string"
                },
                "key" : {
                  "type" : "string"
                },
                "secret" : {
                  "type" : "string"
                },
                "severity" : {
                  "type" : "string"
                },
                "summary" : {
                  "type" : "string"
                }
              },
              "required" : [
                "action"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "pagerduty"
          ],
          "type" : "object"
        },
        {
          "description" : "fires an IFTTT webhook event with up to three values",
          "properties" : {
            "ifttt" : {
              "properties" : {
                "event" : {
                  "type" : "string"
                },
                "secret" : {
                  "type" : "string"
                },
                "values" : {
                  "items" : {
                    "type" : "string"
                  },
                  "type" : "array"
                }
              },
              "required" : [
                "event"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "ifttt"
          ],
          "type" : "object"
        },
        {
          "description" : "starts one of your Claude Code routines with the run and your answer",
          "properties" : {
            "claudecode" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "claudecode"
          ],
          "type" : "object"
        },
        {
          "description" : "starts one of your Claude Code routines with the run and your answer",
          "properties" : {
            "preset:claudecode" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "preset:claudecode"
          ],
          "type" : "object"
        },
        {
          "description" : "posts a message to a Discord channel through the channel's webhook",
          "properties" : {
            "discord" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "discord"
          ],
          "type" : "object"
        },
        {
          "description" : "posts a message to a Discord channel through the channel's webhook",
          "properties" : {
            "preset:discord" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "preset:discord"
          ],
          "type" : "object"
        },
        {
          "description" : "starts a workflow in your repository with the run and your answer",
          "properties" : {
            "githubactions" : {
              "additionalProperties" : false,
              "properties" : {
                "branch" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                },
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "branch",
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "githubactions"
          ],
          "type" : "object"
        },
        {
          "description" : "starts a workflow in your repository with the run and your answer",
          "properties" : {
            "preset:githubactions" : {
              "additionalProperties" : false,
              "properties" : {
                "branch" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                },
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "branch",
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "preset:githubactions"
          ],
          "type" : "object"
        },
        {
          "description" : "posts a message to a Google Chat space through its webhook",
          "properties" : {
            "googlechat" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "googlechat"
          ],
          "type" : "object"
        },
        {
          "description" : "posts a message to a Google Chat space through its webhook",
          "properties" : {
            "preset:googlechat" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "preset:googlechat"
          ],
          "type" : "object"
        },
        {
          "description" : "tells a Healthchecks.io check that this happened, so it can say when one day it did not",
          "properties" : {
            "healthchecks" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                }
              },
              "type" : "object"
            }
          },
          "required" : [
            "healthchecks"
          ],
          "type" : "object"
        },
        {
          "description" : "tells a Healthchecks.io check that this happened, so it can say when one day it did not",
          "properties" : {
            "preset:healthchecks" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                }
              },
              "type" : "object"
            }
          },
          "required" : [
            "preset:healthchecks"
          ],
          "type" : "object"
        },
        {
          "description" : "pushes a notification to your devices through Pushover; \"title\" may be left out",
          "properties" : {
            "pushover" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                },
                "title" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "pushover"
          ],
          "type" : "object"
        },
        {
          "description" : "pushes a notification to your devices through Pushover; \"title\" may be left out",
          "properties" : {
            "preset:pushover" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                },
                "title" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "preset:pushover"
          ],
          "type" : "object"
        },
        {
          "description" : "sends a message from your own Telegram bot to a chat you name",
          "properties" : {
            "telegram" : {
              "additionalProperties" : false,
              "properties" : {
                "chat" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                },
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "chat",
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "telegram"
          ],
          "type" : "object"
        },
        {
          "description" : "sends a message from your own Telegram bot to a chat you name",
          "properties" : {
            "preset:telegram" : {
              "additionalProperties" : false,
              "properties" : {
                "chat" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                },
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "required" : [
                "chat",
                "text"
              ],
              "type" : "object"
            }
          },
          "required" : [
            "preset:telegram"
          ],
          "type" : "object"
        },
        {
          "description" : "starts a Zap that begins with Webhooks by Zapier, Catch Hook, handing it the run, the step and a message; \"text\" may be left out",
          "properties" : {
            "zapier" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "type" : "object"
            }
          },
          "required" : [
            "zapier"
          ],
          "type" : "object"
        },
        {
          "description" : "starts a Zap that begins with Webhooks by Zapier, Catch Hook, handing it the run, the step and a message; \"text\" may be left out",
          "properties" : {
            "preset:zapier" : {
              "additionalProperties" : false,
              "properties" : {
                "secret" : {
                  "type" : "string"
                },
                "text" : {
                  "type" : [
                    "string",
                    "number",
                    "boolean"
                  ]
                }
              },
              "type" : "object"
            }
          },
          "required" : [
            "preset:zapier"
          ],
          "type" : "object"
        },
        {
          "description" : "A word this version does not know. It is read as a step action that does nothing, named on the import screen, and kept as it was written.",
          "minProperties" : 1,
          "not" : {
            "anyOf" : [
              {
                "required" : [
                  "shortcut"
                ]
              },
              {
                "required" : [
                  "open"
                ]
              },
              {
                "required" : [
                  "say"
                ]
              },
              {
                "required" : [
                  "copy"
                ]
              },
              {
                "required" : [
                  "note"
                ]
              },
              {
                "required" : [
                  "count"
                ]
              },
              {
                "required" : [
                  "now"
                ]
              },
              {
                "required" : [
                  "howLong"
                ]
              },
              {
                "required" : [
                  "run"
                ]
              },
              {
                "required" : [
                  "putAside"
                ]
              },
              {
                "required" : [
                  "deadline"
                ]
              },
              {
                "required" : [
                  "checkIn"
                ]
              },
              {
                "required" : [
                  "set"
                ]
              },
              {
                "required" : [
                  "add"
                ]
              },
              {
                "required" : [
                  "addLine"
                ]
              },
              {
                "required" : [
                  "focus"
                ]
              },
              {
                "required" : [
                  "webhook"
                ]
              },
              {
                "required" : [
                  "event"
                ]
              },
              {
                "required" : [
                  "reminder"
                ]
              },
              {
                "required" : [
                  "alarm"
                ]
              },
              {
                "required" : [
                  "scene"
                ]
              },
              {
                "required" : [
                  "health"
                ]
              },
              {
                "required" : [
                  "homeassistant"
                ]
              },
              {
                "required" : [
                  "slack"
                ]
              },
              {
                "required" : [
                  "ntfy"
                ]
              },
              {
                "required" : [
                  "pagerduty"
                ]
              },
              {
                "required" : [
                  "ifttt"
                ]
              },
              {
                "required" : [
                  "claudecode"
                ]
              },
              {
                "required" : [
                  "preset:claudecode"
                ]
              },
              {
                "required" : [
                  "discord"
                ]
              },
              {
                "required" : [
                  "preset:discord"
                ]
              },
              {
                "required" : [
                  "githubactions"
                ]
              },
              {
                "required" : [
                  "preset:githubactions"
                ]
              },
              {
                "required" : [
                  "googlechat"
                ]
              },
              {
                "required" : [
                  "preset:googlechat"
                ]
              },
              {
                "required" : [
                  "healthchecks"
                ]
              },
              {
                "required" : [
                  "preset:healthchecks"
                ]
              },
              {
                "required" : [
                  "pushover"
                ]
              },
              {
                "required" : [
                  "preset:pushover"
                ]
              },
              {
                "required" : [
                  "telegram"
                ]
              },
              {
                "required" : [
                  "preset:telegram"
                ]
              },
              {
                "required" : [
                  "zapier"
                ]
              },
              {
                "required" : [
                  "preset:zapier"
                ]
              }
            ]
          },
          "type" : "object"
        }
      ],
      "description" : "One word and what it is about, like {\"say\": \"Good morning\"}."
    },
    "button" : {
      "allOf" : [
        {
          "$ref" : "#/$defs/action"
        },
        {
          "properties" : {
            "actionButton" : {
              "description" : "The Action button may press it too, with nobody looking.",
              "type" : "boolean"
            },
            "comeBack" : {
              "description" : "With {\"run\": \"anotherRound\"}: once the new round is in hand, the run is put down until then. {\"hours\": 24} is the same time tomorrow.",
              "properties" : {
                "alarm" : {
                  "type" : "boolean"
                },
                "at" : {
                  "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
                  "type" : "string"
                },
                "days" : {
                  "type" : "integer"
                },
                "hours" : {
                  "type" : "number"
                },
                "name" : {
                  "type" : "string"
                },
                "soonerIf" : {
                  "type" : "string"
                },
                "workdays" : {
                  "type" : "boolean"
                }
              },
              "type" : "object"
            },
            "inApp" : {
              "description" : "Beside \"open\" only: an https page opens over the step, and closing it comes back to the step. Left out, it opens in Safari.",
              "type" : "boolean"
            },
            "label" : {
              "type" : "string"
            },
            "nextWhenDone" : {
              "description" : "The step moves on once this has done its job: a message or mail it opens is sent, or what it asks for is kept.",
              "type" : "boolean"
            },
            "onNext" : {
              "type" : "boolean"
            },
            "pass" : {
              "$ref" : "#/$defs/pass"
            },
            "returns" : {
              "description" : "Beside \"open\" only: the name of the one value the page may hand back, with routinerun://value?key=<name>&value=<value>, within an hour of the press. It is kept on this step in this run; a name the button did not give is not taken.",
              "type" : "string"
            },
            "step" : {
              "description" : "With {\"run\": \"step\"}: the number of the step the run goes to.",
              "minimum" : 1,
              "type" : "integer"
            },
            "then" : {
              "description" : "What else the press does, after this, in order: [{\"run\": \"pause\"}].",
              "items" : {
                "$ref" : "#/$defs/action"
              },
              "type" : "array"
            },
            "title" : {
              "type" : "string"
            }
          }
        }
      ]
    },
    "controls" : {
      "additionalProperties" : false,
      "description" : "Which buttons a run's card carries on the Lock Screen and in the Dynamic Island. Each left out is as usual.",
      "properties" : {
        "again" : {
          "description" : "When Again is offered: \"byItself\" where the step is done more than once (the usual), \"always\", or \"never\".",
          "enum" : [
            "byItself",
            "always",
            "never"
          ]
        },
        "decideLater" : {
          "description" : "Decide later. Left out, on.",
          "type" : "boolean"
        },
        "next" : {
          "description" : "Next. Left out, on.",
          "type" : "boolean"
        },
        "putOff" : {
          "description" : "Later and Last. Left out, on.",
          "type" : "boolean"
        }
      },
      "type" : "object"
    },
    "deadline" : {
      "additionalProperties" : false,
      "description" : "When the step has to be done by, or begun by.",
      "properties" : {
        "at" : {
          "description" : "A time of day, or a date and time.",
          "pattern" : "^(([01]?[0-9]|2[0-3]):[0-5][0-9]|[0-9]{4}-[0-9]{2}-[0-9]{2}([ T][0-9]{2}:[0-9]{2}(:[0-9]{2})?)?)$",
          "type" : "string"
        },
        "day" : {
          "description" : "Which day of the run, counting the first as 1.",
          "minimum" : 1,
          "type" : "integer"
        },
        "from" : {
          "anyOf" : [
            {
              "properties" : {
                "date" : {
                  "type" : "string"
                },
                "days" : {
                  "type" : "number"
                },
                "hours" : {
                  "type" : "number"
                }
              },
              "required" : [
                "date"
              ],
              "type" : "object"
            },
            {
              "properties" : {
                "days" : {
                  "type" : "number"
                },
                "hours" : {
                  "type" : "number"
                },
                "value" : {
                  "pattern" : "\\S",
                  "type" : "string"
                }
              },
              "required" : [
                "value"
              ],
              "type" : "object"
            }
          ],
          "description" : "Counted from a named date or a value the routine or run carries, instead of a time of day. Negative is before."
        },
        "kind" : {
          "description" : "Whether the step is done by then or begun by then. Left out, done by.",
          "enum" : [
            "doneBy",
            "startBy"
          ]
        },
        "late" : {
          "enum" : [
            "skip",
            "keep",
            "ask"
          ]
        },
        "tellMe" : {
          "enum" : [
            "alarm",
            "notification",
            "calendar",
            "reminders"
          ]
        },
        "warn" : {
          "allOf" : [
            {
              "additionalProperties" : false,
              "minProperties" : 1,
              "properties" : {
                "days" : {
                  "type" : "number"
                },
                "hours" : {
                  "type" : "number"
                },
                "minutes" : {
                  "type" : "number"
                }
              },
              "type" : "object"
            }
          ],
          "description" : "How far ahead it is said as well. Left out, a day ahead for anything more than a day off."
        },
        "window" : {
          "allOf" : [
            {
              "additionalProperties" : false,
              "minProperties" : 1,
              "properties" : {
                "days" : {
                  "type" : "number"
                },
                "hours" : {
                  "type" : "number"
                },
                "minutes" : {
                  "type" : "number"
                }
              },
              "type" : "object"
            }
          ],
          "description" : "How long before its time the step still counts, for something only good so close to it: a certificate, a test. Done earlier, or left behind by a date that moves, the run asks whether it still counts. Left out, any time before."
        },
        "within" : {
          "allOf" : [
            {
              "additionalProperties" : false,
              "minProperties" : 1,
              "properties" : {
                "days" : {
                  "type" : "number"
                },
                "hours" : {
                  "type" : "number"
                },
                "minutes" : {
                  "type" : "number"
                }
              },
              "type" : "object"
            }
          ],
          "description" : "So long after the run starts, instead of a time of day."
        }
      },
      "type" : "object"
    },
    "doing" : {
      "allOf" : [
        {
          "$ref" : "#/$defs/action"
        },
        {
          "properties" : {
            "inApp" : {
              "description" : "Beside \"open\" only: an https page opens over the step, and closing it comes back to the step. Left out, it opens in Safari.",
              "type" : "boolean"
            },
            "pass" : {
              "$ref" : "#/$defs/pass"
            },
            "returns" : {
              "description" : "Beside \"open\" only: the name of the one value the page may hand back, with routinerun://value?key=<name>&value=<value>, within an hour of the press. It is kept on this step in this run; a name the button did not give is not taken.",
              "type" : "string"
            }
          }
        }
      ]
    },
    "occasion" : {
      "additionalProperties" : false,
      "description" : "Whether the step is in this run at all: some days ({\"weekdays\": [\"sat\"]}), not done lately ({\"notDoneFor\": {\"days\": 7}}), a value ({\"value\": \"mood\", \"kind\": \"oneOf\", \"words\": [\"calm\"]}), or several: {\"match\": \"any\", \"rules\": [...]}. A run walks past a step it is not for.",
      "properties" : {
        "dayOfMonth" : {
          "anyOf" : [
            {
              "maximum" : 31,
              "minimum" : 1,
              "type" : "integer"
            },
            {
              "const" : "last"
            }
          ]
        },
        "kind" : {
          "enum" : [
            "oneOf",
            "matches",
            "between"
          ]
        },
        "match" : {
          "description" : "How several \"rules\" go together. Left out, all.",
          "enum" : [
            "all",
            "any"
          ]
        },
        "max" : {
          "type" : "number"
        },
        "min" : {
          "type" : "number"
        },
        "month" : {
          "maximum" : 12,
          "minimum" : 1,
          "type" : "integer"
        },
        "notDoneFor" : {
          "allOf" : [
            {
              "additionalProperties" : false,
              "minProperties" : 1,
              "properties" : {
                "days" : {
                  "type" : "number"
                },
                "hours" : {
                  "type" : "number"
                },
                "minutes" : {
                  "type" : "number"
                }
              },
              "type" : "object"
            }
          ],
          "description" : "Only when it was last done this long ago, or never: {\"days\": 7}."
        },
        "nth" : {
          "description" : "Which of those weekdays in the month: 2 is the second, -1 the last.",
          "maximum" : 5,
          "minimum" : -1,
          "type" : "integer"
        },
        "pattern" : {
          "description" : "For \"matches\": a regular expression.",
          "type" : "string"
        },
        "rules" : {
          "items" : {
            "$ref" : "#/$defs/occasion"
          },
          "type" : "array"
        },
        "value" : {
          "description" : "Only when the value under this name says so; \"kind\" says how.",
          "type" : "string"
        },
        "weekdays" : {
          "items" : {
            "enum" : [
              "mon",
              "tue",
              "wed",
              "thu",
              "fri",
              "sat",
              "sun"
            ]
          },
          "type" : "array"
        },
        "words" : {
          "description" : "For \"oneOf\": the words it may be, without case.",
          "items" : {
            "pattern" : "\\S",
            "type" : "string"
          },
          "type" : "array"
        }
      },
      "type" : "object"
    },
    "pass" : {
      "anyOf" : [
        {
          "enum" : [
            "everyTime",
            "firstTime",
            "afterTheFirst",
            "lastTime",
            "everyTimeButTheLast"
          ]
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "kind" : {
              "enum" : [
                "onlyOn",
                "everyOther"
              ]
            },
            "value" : {
              "minimum" : 1,
              "type" : "integer"
            }
          },
          "required" : [
            "kind",
            "value"
          ],
          "type" : "object"
        }
      ],
      "description" : "Which times through the step it happens on. Left out, every time."
    },
    "reaction" : {
      "properties" : {
        "does" : {
          "items" : {
            "$ref" : "#/$defs/action"
          },
          "minItems" : 1,
          "type" : "array"
        },
        "on" : {
          "anyOf" : [
            {
              "enum" : [
                "finish",
                "stop",
                "pause",
                "blocked",
                "anyStatus",
                "anyStep",
                "firstStep",
                "lastStep",
                "anyDeadline"
              ]
            },
            {
              "properties" : {
                "step" : {
                  "minimum" : 1,
                  "type" : "integer"
                }
              },
              "required" : [
                "step"
              ],
              "type" : "object"
            },
            {
              "properties" : {
                "deadline" : {
                  "minimum" : 1,
                  "type" : "integer"
                }
              },
              "required" : [
                "deadline"
              ],
              "type" : "object"
            }
          ]
        }
      },
      "required" : [
        "on",
        "does"
      ],
      "type" : "object"
    },
    "readiness" : {
      "anyOf" : [
        {
          "enum" : [
            "confirm",
            "confirmSaying",
            "nothingLeftUnplaced",
            "whileFocusIsOn"
          ]
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "notBefore" : {
              "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
              "type" : "string"
            }
          },
          "required" : [
            "notBefore"
          ],
          "type" : "object"
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "after" : {
              "additionalProperties" : false,
              "minProperties" : 1,
              "properties" : {
                "days" : {
                  "type" : "number"
                },
                "hours" : {
                  "type" : "number"
                },
                "minutes" : {
                  "type" : "number"
                }
              },
              "type" : "object"
            }
          },
          "required" : [
            "after"
          ],
          "type" : "object"
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "waitsFor" : {
              "pattern" : "\\S",
              "type" : "string"
            }
          },
          "required" : [
            "waitsFor"
          ],
          "type" : "object"
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "value" : {
              "pattern" : "\\S",
              "type" : "string"
            }
          },
          "required" : [
            "value"
          ],
          "type" : "object"
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "asks" : {
              "pattern" : "\\S",
              "type" : "string"
            }
          },
          "required" : [
            "asks"
          ],
          "type" : "object"
        },
        {
          "description" : "Several, every one of them holding, in the order they are checked.",
          "items" : {
            "anyOf" : [
              {
                "enum" : [
                  "confirm",
                  "confirmSaying",
                  "nothingLeftUnplaced",
                  "whileFocusIsOn"
                ]
              },
              {
                "additionalProperties" : false,
                "properties" : {
                  "notBefore" : {
                    "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
                    "type" : "string"
                  }
                },
                "required" : [
                  "notBefore"
                ],
                "type" : "object"
              },
              {
                "additionalProperties" : false,
                "properties" : {
                  "after" : {
                    "additionalProperties" : false,
                    "minProperties" : 1,
                    "properties" : {
                      "days" : {
                        "type" : "number"
                      },
                      "hours" : {
                        "type" : "number"
                      },
                      "minutes" : {
                        "type" : "number"
                      }
                    },
                    "type" : "object"
                  }
                },
                "required" : [
                  "after"
                ],
                "type" : "object"
              },
              {
                "additionalProperties" : false,
                "properties" : {
                  "waitsFor" : {
                    "pattern" : "\\S",
                    "type" : "string"
                  }
                },
                "required" : [
                  "waitsFor"
                ],
                "type" : "object"
              },
              {
                "additionalProperties" : false,
                "properties" : {
                  "value" : {
                    "pattern" : "\\S",
                    "type" : "string"
                  }
                },
                "required" : [
                  "value"
                ],
                "type" : "object"
              },
              {
                "additionalProperties" : false,
                "properties" : {
                  "asks" : {
                    "pattern" : "\\S",
                    "type" : "string"
                  }
                },
                "required" : [
                  "asks"
                ],
                "type" : "object"
              }
            ]
          },
          "minItems" : 1,
          "type" : "array"
        }
      ],
      "description" : "What Next waits for before it moves on: {\"value\": \"name\"} until that value is said, {\"asks\": \"Did you send it?\"} for the question the first Next asks, the second going. A list for several: [{\"value\": \"draft\"}, {\"asks\": \"Sent it?\"}]."
    },
    "step" : {
      "properties" : {
        "agent" : {
          "description" : "A step the agent does rather than the person: arriving at it, the run is held for the agent with no Next, the step's buttons that Next presses are pressed, and only the agent's own move takes it on.",
          "properties" : {
            "prompt" : {
              "description" : "What the phone's own model is to do here, where it is the agent; the run's values are handed to it. Left out, the agent is an assistant or a service somewhere else.",
              "type" : "string"
            },
            "waits" : {
              "allOf" : [
                {
                  "additionalProperties" : false,
                  "minProperties" : 1,
                  "properties" : {
                    "days" : {
                      "type" : "number"
                    },
                    "hours" : {
                      "type" : "number"
                    },
                    "minutes" : {
                      "type" : "number"
                    }
                  },
                  "type" : "object"
                }
              ],
              "description" : "How long the agent has before the run comes back to In hand. Left out, half an hour."
            }
          },
          "type" : "object"
        },
        "buttons" : {
          "description" : "What waits for a tap.",
          "items" : {
            "$ref" : "#/$defs/button"
          },
          "type" : "array"
        },
        "colour" : {
          "anyOf" : [
            {
              "enum" : [
                "red",
                "orange",
                "yellow",
                "green",
                "mint",
                "teal",
                "blue",
                "indigo",
                "purple",
                "pink",
                "brown",
                "grey"
              ]
            },
            {
              "pattern" : "^#[0-9A-Fa-f]{6}$",
              "type" : "string"
            }
          ]
        },
        "controls" : {
          "allOf" : [
            {
              "$ref" : "#/$defs/controls"
            }
          ],
          "description" : "Its own Lock Screen buttons. Left out, the routine's."
        },
        "counting" : {
          "description" : "How its \"repeats\" count: again each time the run arrives (the usual), or over the whole run.",
          "enum" : [
            "eachVisit",
            "wholeRun"
          ]
        },
        "deadline" : {
          "$ref" : "#/$defs/deadline"
        },
        "description" : {
          "description" : "How or why, in Markdown.",
          "type" : "string"
        },
        "does" : {
          "description" : "What happens on arriving at the step.",
          "items" : {
            "$ref" : "#/$defs/doing"
          },
          "type" : "array"
        },
        "followUp" : {
          "properties" : {
            "alarm" : {
              "type" : "boolean"
            },
            "at" : {
              "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
              "type" : "string"
            },
            "days" : {
              "type" : "integer"
            },
            "hours" : {
              "type" : "number"
            },
            "name" : {
              "type" : "string"
            },
            "soonerIf" : {
              "type" : "string"
            },
            "wholeRun" : {
              "type" : "boolean"
            },
            "workdays" : {
              "type" : "boolean"
            }
          },
          "type" : "object"
        },
        "keepsScreenAwake" : {
          "description" : "The screen stays on while the step is in hand.",
          "type" : "boolean"
        },
        "links" : {
          "items" : {
            "properties" : {
              "title" : {
                "type" : "string"
              },
              "url" : {
                "pattern" : "^https?://",
                "type" : "string"
              }
            },
            "required" : [
              "title",
              "url"
            ],
            "type" : "object"
          },
          "type" : "array"
        },
        "minutes" : {
          "description" : "How long it runs, where it has a clock.",
          "minimum" : 0,
          "type" : "number"
        },
        "notes" : {
          "description" : "Notes on the step, one string each, in Markdown.",
          "items" : {
            "pattern" : "\\S",
            "type" : "string"
          },
          "type" : "array"
        },
        "occasion" : {
          "$ref" : "#/$defs/occasion"
        },
        "readiness" : {
          "$ref" : "#/$defs/readiness"
        },
        "repeats" : {
          "description" : "How many times it is done in all.",
          "minimum" : 1,
          "type" : "integer"
        },
        "review" : {
          "description" : "A step the person answers rather than does: what an agent prepared, answered Approve, Request changes with a note, or Reject. The answer is written on the run as the values @verdict and @note (on the step with \"after\": \"next\"), and the step's buttons that Next presses are pressed with it.",
          "properties" : {
            "after" : {
              "description" : "Who moves the run on after the answer. \"agent\" (left out): the run waits on this step for the agent. \"next\": the person walks on, and the answer is written on this step as @verdict and @note, for a review of many things in one run.",
              "enum" : [
                "agent",
                "next"
              ]
            },
            "waits" : {
              "allOf" : [
                {
                  "additionalProperties" : false,
                  "minProperties" : 1,
                  "properties" : {
                    "days" : {
                      "type" : "number"
                    },
                    "hours" : {
                      "type" : "number"
                    },
                    "minutes" : {
                      "type" : "number"
                    }
                  },
                  "type" : "object"
                }
              ],
              "description" : "How long the agent has before the run comes back to In hand. Left out, half an hour."
            }
          },
          "type" : "object"
        },
        "showsDescriptionInFull" : {
          "description" : "Its description opens whole on its card (true) or folds (false). Left out, as the routine says.",
          "type" : "boolean"
        },
        "symbol" : {
          "type" : "string"
        },
        "tags" : {
          "description" : "Words the step is filed under.",
          "items" : {
            "pattern" : "\\S",
            "type" : "string"
          },
          "type" : "array"
        },
        "timeUp" : {
          "$ref" : "#/$defs/timeUp"
        },
        "title" : {
          "description" : "What to do, as an instruction.",
          "pattern" : "\\S",
          "type" : "string"
        },
        "triggers" : {
          "description" : "Check-ins: each asks a \"question\" while a run is on this step.",
          "items" : {
            "$ref" : "#/$defs/trigger"
          },
          "type" : "array"
        },
        "values" : {
          "additionalProperties" : {
            "$ref" : "#/$defs/value"
          },
          "description" : "Named values, as \"name\": value — words, a number, true or false, or a link.",
          "type" : "object"
        },
        "waitsOut" : {
          "description" : "Next waits until \"minutes\" have run out. Ignored on a step with no \"minutes\".",
          "type" : "boolean"
        },
        "was" : {
          "minimum" : 1,
          "type" : "integer"
        }
      },
      "required" : [
        "title"
      ],
      "type" : "object"
    },
    "timeUp" : {
      "additionalProperties" : false,
      "description" : "What happens when the step's minutes run out. Left out, it says so and stays.",
      "properties" : {
        "advances" : {
          "description" : "The run moves on by itself.",
          "type" : "boolean"
        },
        "does" : {
          "items" : {
            "$ref" : "#/$defs/doing"
          },
          "type" : "array"
        },
        "reminds" : {
          "description" : "It says so. Left out, it does.",
          "type" : "boolean"
        },
        "tellMe" : {
          "enum" : [
            "alarm",
            "notification",
            "calendar",
            "reminders"
          ]
        }
      },
      "type" : "object"
    },
    "trigger" : {
      "properties" : {
        "answers" : {
          "description" : "A check-in's answers. Left out, next.",
          "items" : {
            "enum" : [
              "offer",
              "start",
              "next",
              "pause",
              "resume",
              "later",
              "stop",
              "finish"
            ]
          },
          "type" : "array"
        },
        "does" : {
          "enum" : [
            "offer",
            "start",
            "next",
            "pause",
            "resume",
            "later",
            "stop",
            "finish"
          ]
        },
        "name" : {
          "type" : "string"
        },
        "question" : {
          "description" : "Makes it a check-in, asked until it is answered. On a step only.",
          "type" : "string"
        },
        "tellMe" : {
          "enum" : [
            "notification",
            "alarm",
            "calendar",
            "reminders"
          ]
        },
        "when" : {
          "$ref" : "#/$defs/when"
        }
      },
      "required" : [
        "when"
      ],
      "type" : "object"
    },
    "value" : {
      "anyOf" : [
        {
          "type" : [
            "string",
            "number",
            "boolean"
          ]
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "text" : {
              "type" : "string"
            }
          },
          "required" : [
            "text"
          ],
          "type" : "object"
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "number" : {
              "type" : "number"
            }
          },
          "required" : [
            "number"
          ],
          "type" : "object"
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "day" : {
              "pattern" : "^[0-9]{4}-[0-9]{2}-[0-9]{2}([ T][0-9]{2}:[0-9]{2}(:[0-9]{2})?)?$",
              "type" : "string"
            }
          },
          "required" : [
            "day"
          ],
          "type" : "object"
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "date" : {
              "pattern" : "^[0-9]{4}-[0-9]{2}-[0-9]{2}([ T][0-9]{2}:[0-9]{2}(:[0-9]{2})?)?$",
              "type" : "string"
            }
          },
          "required" : [
            "date"
          ],
          "type" : "object"
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "time" : {
              "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
              "type" : "string"
            }
          },
          "required" : [
            "time"
          ],
          "type" : "object"
        },
        {
          "additionalProperties" : false,
          "properties" : {
            "url" : {
              "pattern" : "^https?://",
              "type" : "string"
            }
          },
          "required" : [
            "url"
          ],
          "type" : "object"
        }
      ]
    },
    "when" : {
      "description" : "One moment. Exactly one kind is said.",
      "properties" : {
        "arrive" : {
          "description" : "A saved place, by name.",
          "type" : "string"
        },
        "at" : {
          "description" : "A time of day, with weekdays, a day of the month or a date.",
          "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
          "type" : "string"
        },
        "between" : {
          "description" : "The hours of the day an \"every\" is held to.",
          "items" : {
            "maximum" : 24,
            "minimum" : 0,
            "type" : "integer"
          },
          "maxItems" : 2,
          "minItems" : 2,
          "type" : "array"
        },
        "dayOfMonth" : {
          "anyOf" : [
            {
              "maximum" : 31,
              "minimum" : 1,
              "type" : "integer"
            },
            {
              "const" : "last"
            }
          ]
        },
        "eventAlert" : {
          "description" : "The title of one of your own calendar events, whose alert it answers.",
          "type" : "string"
        },
        "every" : {
          "allOf" : [
            {
              "additionalProperties" : false,
              "minProperties" : 1,
              "properties" : {
                "days" : {
                  "type" : "number"
                },
                "hours" : {
                  "type" : "number"
                },
                "minutes" : {
                  "type" : "number"
                }
              },
              "type" : "object"
            }
          ],
          "description" : "Every so often, by the clock."
        },
        "focus" : {
          "enum" : [
            "on",
            "off"
          ]
        },
        "leave" : {
          "description" : "A saved place, by name.",
          "type" : "string"
        },
        "month" : {
          "maximum" : 12,
          "minimum" : 1,
          "type" : "integer"
        },
        "nth" : {
          "maximum" : 5,
          "minimum" : 1,
          "type" : "integer"
        },
        "on" : {
          "description" : "Once, on this date.",
          "pattern" : "^[0-9]{4}-[0-9]{2}-[0-9]{2}([ T][0-9]{2}:[0-9]{2}(:[0-9]{2})?)?$",
          "type" : "string"
        },
        "reminderAlert" : {
          "description" : "The title of one of your reminders, whose alert it answers.",
          "type" : "string"
        },
        "settle" : {
          "description" : "A saved place, by name.",
          "type" : "string"
        },
        "weekdays" : {
          "items" : {
            "enum" : [
              "mon",
              "tue",
              "wed",
              "thu",
              "fri",
              "sat",
              "sun"
            ]
          },
          "type" : "array"
        },
        "workoutEnds" : {
          "type" : "boolean"
        }
      },
      "type" : "object"
    }
  },
  "$id" : "https://routinerun.com/schema/routine.v2.json",
  "$schema" : "https://json-schema.org/draft/2020-12/schema",
  "description" : "A routine as an assistant or a person writes one, in the app's own words: names rather than identifiers, step numbers rather than ids, one word per action. Form 1 is still read, and turned into this one by one table (WrittenForm in the app, upgrade in @routinerun/form).",
  "properties" : {
    "asksWhatToKeep" : {
      "description" : "Whether a run asks what to keep when it ends. Left out, it asks.",
      "type" : "boolean"
    },
    "buttons" : {
      "description" : "Buttons on every step of every run, each said as a step's button is. Written once here rather than on each step. Read from 1.7; an earlier build skips it.",
      "items" : {
        "$ref" : "#/$defs/button"
      },
      "type" : "array"
    },
    "catalogue" : {
      "description" : "Where a starter sits in the catalogue: its file name, its shelf, what it needs. The app reads a routine with one and ignores it.",
      "properties" : {
        "dependsOn" : {
          "items" : {
            "type" : "string"
          },
          "type" : "array"
        },
        "firstShelf" : {
          "type" : "boolean"
        },
        "group" : {
          "type" : "string"
        },
        "licence" : {
          "type" : "string"
        },
        "release" : {
          "minimum" : 1,
          "type" : "integer"
        },
        "shortcuts" : {
          "items" : {
            "type" : "string"
          },
          "type" : "array"
        },
        "slug" : {
          "pattern" : "^[a-z0-9]+(-[a-z0-9]+)*$",
          "type" : "string"
        },
        "startsByItself" : {
          "type" : "boolean"
        },
        "web" : {
          "pattern" : "^https://",
          "type" : "string"
        }
      },
      "required" : [
        "slug",
        "group"
      ],
      "type" : "object"
    },
    "colour" : {
      "anyOf" : [
        {
          "enum" : [
            "red",
            "orange",
            "yellow",
            "green",
            "mint",
            "teal",
            "blue",
            "indigo",
            "purple",
            "pink",
            "brown",
            "grey"
          ]
        },
        {
          "pattern" : "^#[0-9A-Fa-f]{6}$",
          "type" : "string"
        }
      ]
    },
    "comesRoundAgain" : {
      "anyOf" : [
        {
          "const" : "atOnce"
        },
        {
          "additionalProperties" : false,
          "minProperties" : 1,
          "properties" : {
            "after" : {
              "additionalProperties" : false,
              "minProperties" : 1,
              "properties" : {
                "days" : {
                  "type" : "number"
                },
                "hours" : {
                  "type" : "number"
                },
                "minutes" : {
                  "type" : "number"
                }
              },
              "type" : "object"
            },
            "atOnce" : {
              "type" : "boolean"
            },
            "from" : {
              "description" : "What the gap counts from. Left out, the run finishing.",
              "enum" : [
                "finished",
                "started",
                "firstStep"
              ]
            },
            "spaced" : {
              "description" : "1, 3, 7, 21 then 60 days, or 1, 2, 4, 8 then 16 weeks.",
              "enum" : [
                "days",
                "weeks"
              ]
            }
          },
          "type" : "object"
        }
      ],
      "description" : "Whether a run of this is offered again after it, and how soon."
    },
    "controls" : {
      "$ref" : "#/$defs/controls"
    },
    "dates" : {
      "items" : {
        "description" : "A date the steps and starts are counted from, by name.",
        "properties" : {
          "name" : {
            "pattern" : "\\S",
            "type" : "string"
          },
          "on" : {
            "description" : "The day, or the day and time. Left out while it is not known.",
            "pattern" : "^[0-9]{4}-[0-9]{2}-[0-9]{2}([ T][0-9]{2}:[0-9]{2}(:[0-9]{2})?)?$",
            "type" : "string"
          }
        },
        "required" : [
          "name"
        ],
        "type" : "object"
      },
      "type" : "array"
    },
    "deadline" : {
      "allOf" : [
        {
          "$ref" : "#/$defs/deadline"
        }
      ],
      "description" : "The time every run answers to, from the moment it starts: {\"within\": {\"days\": 3}}, or a time of day."
    },
    "description" : {
      "description" : "What it is for, in Markdown.",
      "type" : "string"
    },
    "emoji" : {
      "description" : "One emoji, drawn as the mark in place of the symbol, which is still what a watch face draws.",
      "pattern" : "\\S",
      "type" : "string"
    },
    "from" : {
      "description" : "Which routine this is, where it already exists on the phone: eight characters of its identifier. Left exactly as it was handed out, and never invented.",
      "type" : "string"
    },
    "id" : {
      "description" : "A name of its own that the author gives the routine and keeps the same in every copy handed out, such as \"learn.routinerun.com/algorithms\". A newer copy under the same id is offered as an update of the one already added, rather than added beside it, and keeps its steps' places: add steps at the end, never move them. Only for routines handed out by a link or a file.",
      "pattern" : "\\S",
      "type" : "string"
    },
    "name" : {
      "description" : "What the routine is called.",
      "pattern" : "\\S",
      "type" : "string"
    },
    "notes" : {
      "description" : "Notes on the routine, one string each, in Markdown.",
      "items" : {
        "pattern" : "\\S",
        "type" : "string"
      },
      "type" : "array"
    },
    "nudge" : {
      "description" : "For a list that stays open, the time of day it says how much is waiting.",
      "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
      "type" : "string"
    },
    "once" : {
      "description" : "Something that happens once: finishing its run puts it away.",
      "type" : "boolean"
    },
    "order" : {
      "description" : "How freely somebody walking it may move about its steps: \"inOrder\", \"oneAtATime\" or \"free\".",
      "enum" : [
        "free",
        "inOrder",
        "oneAtATime"
      ]
    },
    "places" : {
      "description" : "Saved places it belongs to, by name. A name the phone has not saved is left out.",
      "items" : {
        "pattern" : "\\S",
        "type" : "string"
      },
      "type" : "array"
    },
    "reactions" : {
      "description" : "What happens when a run gets somewhere.",
      "items" : {
        "$ref" : "#/$defs/reaction"
      },
      "type" : "array"
    },
    "readiness" : {
      "allOf" : [
        {
          "$ref" : "#/$defs/readiness"
        }
      ],
      "description" : "What every step waits for before the run may leave it, where the step says nothing."
    },
    "requiresApproval" : {
      "description" : "An event handed over by something else asks before it starts a run. Only true is read.",
      "type" : "boolean"
    },
    "rounds" : {
      "description" : "Steps that go round, by number, counting from one. No \"repeats\" is until I have had enough.",
      "properties" : {
        "called" : {
          "description" : "What one lap is called in the steps' names: \"chapter\" makes \"Read · chapter 3\". Left out, \"round\".",
          "type" : "string"
        },
        "from" : {
          "minimum" : 1,
          "type" : "integer"
        },
        "repeats" : {
          "minimum" : 1,
          "type" : "integer"
        },
        "through" : {
          "minimum" : 1,
          "type" : "integer"
        }
      },
      "required" : [
        "from",
        "through"
      ],
      "type" : "object"
    },
    "routineRun" : {
      "const" : 2,
      "description" : "The form this is written in. 2 for this one; 1 is still read."
    },
    "runName" : {
      "description" : "What each run is called, naming a value: \"Due diligence: {param:company}\".",
      "type" : "string"
    },
    "severalAtOnce" : {
      "description" : "Several runs may go at once.",
      "type" : "boolean"
    },
    "showsDescriptionInFull" : {
      "description" : "Every step's description opens whole on its card rather than folded to two blocks. Left out, folded; a step may say otherwise.",
      "type" : "boolean"
    },
    "showsLiveActivity" : {
      "description" : "Whether a run is shown on the Lock Screen and in the Dynamic Island. Left out, it is.",
      "type" : "boolean"
    },
    "startsFrom" : {
      "items" : {
        "description" : "A start offered so many days before (negative) or after a named date.",
        "properties" : {
          "at" : {
            "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
            "type" : "string"
          },
          "date" : {
            "type" : "string"
          },
          "days" : {
            "type" : "integer"
          },
          "minutes" : {
            "type" : "integer"
          }
        },
        "required" : [
          "date"
        ],
        "type" : "object"
      },
      "type" : "array"
    },
    "staysOpen" : {
      "description" : "A list that is never done: it waits when it is empty rather than finishing.",
      "type" : "boolean"
    },
    "steps" : {
      "description" : "The steps, in order. Empty only for a list that stays open.",
      "items" : {
        "$ref" : "#/$defs/step"
      },
      "type" : "array"
    },
    "stepsBelongToEachRun" : {
      "description" : "Each run is written out as it goes: the steps here are only where every run starts. A list that stays open says it by staying open.",
      "type" : "boolean"
    },
    "suggestWhen" : {
      "additionalProperties" : false,
      "description" : "When it is offered under Start, said rather than guessed. Every part said must hold.",
      "properties" : {
        "after" : {
          "description" : "For a while after this named date.",
          "type" : "string"
        },
        "dayOfMonth" : {
          "anyOf" : [
            {
              "maximum" : 31,
              "minimum" : 1,
              "type" : "integer"
            },
            {
              "const" : "last"
            }
          ]
        },
        "from" : {
          "description" : "From this time of day.",
          "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
          "type" : "string"
        },
        "month" : {
          "maximum" : 12,
          "minimum" : 1,
          "type" : "integer"
        },
        "nth" : {
          "description" : "Which of those weekdays in the month: 2 is the second, -1 the last.",
          "maximum" : 5,
          "minimum" : -1,
          "type" : "integer"
        },
        "place" : {
          "description" : "While you are at this saved place, by name.",
          "type" : "string"
        },
        "until" : {
          "description" : "Until this time of day; before \"from\", it runs past midnight.",
          "pattern" : "^([01]?[0-9]|2[0-3]):[0-5][0-9]$",
          "type" : "string"
        },
        "weekdays" : {
          "items" : {
            "enum" : [
              "mon",
              "tue",
              "wed",
              "thu",
              "fri",
              "sat",
              "sun"
            ]
          },
          "type" : "array"
        },
        "within" : {
          "allOf" : [
            {
              "additionalProperties" : false,
              "minProperties" : 1,
              "properties" : {
                "days" : {
                  "type" : "number"
                },
                "hours" : {
                  "type" : "number"
                },
                "minutes" : {
                  "type" : "number"
                }
              },
              "type" : "object"
            }
          ],
          "description" : "How long after \"after\". Left out, two hours."
        }
      },
      "type" : "object"
    },
    "symbol" : {
      "description" : "An SF Symbols name.",
      "type" : "string"
    },
    "tags" : {
      "description" : "Words it is filed under.",
      "items" : {
        "pattern" : "\\S",
        "type" : "string"
      },
      "type" : "array"
    },
    "triggers" : {
      "description" : "When it offers to start, or starts. A time with weekdays and nothing else offers to start.",
      "items" : {
        "$ref" : "#/$defs/trigger"
      },
      "type" : "array"
    },
    "values" : {
      "additionalProperties" : {
        "$ref" : "#/$defs/value"
      },
      "description" : "Named values, as \"name\": value — words, a number, true or false, or a link.",
      "type" : "object"
    }
  },
  "required" : [
    "routineRun",
    "name",
    "steps"
  ],
  "title" : "Routine Run: a routine, written (form 2)",
  "type" : "object"
};
