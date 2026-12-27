// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG1H08",
  "readings": [
    {
      "lessonId": "115BG1H07",
      "paragraphs": 4
    },
    {
      "lessonId": "115BG1H08",
      "paragraphs": 4
    }
  ],
  "version": 1,
  "title": "借筆和兩張卡片",
  "gateTitle": "走進小可和大光的故事",
  "introduction": "你是小可，大光是你的好朋友。跟著第7課和第8課的故事，看看他們發生了什麼事。",
  "assetBase": "assets/situation/115BG1H08/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    3,
    8,
    3,
    4,
    6,
    6,
    6,
    3
  ],
  "sentenceCount": 39,
  "storySentenceCount": 39,
  "summaryLast": true,
  "speakers": {
    "1:0": "",
    "1:1": "",
    "1:2": "",
    "2:0": "",
    "2:1": "",
    "2:2": "",
    "2:3": "大光",
    "2:4": "",
    "2:5": "小可",
    "2:6": "小可",
    "2:7": "",
    "3:0": "",
    "3:1": "",
    "3:2": "",
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": "",
    "5:0": "",
    "5:1": "",
    "5:2": "",
    "5:3": "",
    "5:4": "",
    "5:5": "",
    "6:0": "",
    "6:1": "",
    "6:2": "小可",
    "6:3": "小可",
    "6:4": "",
    "6:5": "",
    "7:0": "",
    "7:1": "大光",
    "7:2": "大光",
    "7:3": "",
    "7:4": "小可",
    "7:5": "小可",
    "8:0": "",
    "8:1": "",
    "8:2": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "7課官方第3、7題，8課官方第2題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "小可",
    "context": "你用小可的眼睛和雙手，走進這個故事。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "兩個人的心情",
    "subject": "兩個人",
    "subjects": [
      "大光",
      "大光",
      "小可",
      "兩個人"
    ],
    "states": [
      "很著急",
      "很不高興",
      "不好意思",
      "高高興興"
    ],
    "faces": [
      "😟",
      "😠",
      "😳",
      "😄"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 2,
        "n": 1,
        "state": 0,
        "level": 3
      },
      {
        "para": 2,
        "n": 7,
        "state": 1,
        "level": 3
      },
      {
        "para": 6,
        "n": 1,
        "state": 2,
        "level": 2
      },
      {
        "para": 8,
        "n": 1,
        "state": 3,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "大光和小可都說了對不起，後來又一起玩。說說看，他們是怎麼和好的？"
    ]
  ],
  "ending": {
    "title": "又一起回家",
    "refs": [
      {
        "para": 8,
        "sentences": [
          0,
          1,
          2
        ],
        "sha": [
          "40ab940a",
          "cf979468",
          "01092c12"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "pen-1",
      "act": 1,
      "title": "筆不見了",
      "goal": "看看大光的座位",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG1H08/",
      "art": {
        "images": [
          "desk.webp",
          "desk-gone.webp",
          "search.webp",
          "ask.webp",
          "frown.webp"
        ],
        "aspect": [
          2400,
          1024
        ],
        "hotspots": {},
        "effects": {},
        "views": {
          "work": 0.5
        },
        "orientationFocus": {
          "landscape": 50,
          "portrait": 50
        },
        "readingZoom": false,
        "stepImages": [
          0,
          2,
          3,
          4
        ],
        "actStepImages": [
          0,
          2,
          3,
          4
        ],
        "resultImage": 4
      },
      "operation": {
        "type": "observe",
        "steps": [
          "seat",
          "search",
          "give"
        ],
        "objects": [
          {
            "action": "seat",
            "label": "大光的座位",
            "x": 48,
            "y": 45,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "search",
            "label": "大光",
            "x": 49.5,
            "y": 46,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "give",
            "label": "大光的筆",
            "x": 52,
            "y": 84,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "hand-pencil",
            "region": "hand",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "give-target",
            "label": "把物件移到這裡",
            "x": 42,
            "y": 70,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "hand",
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "看看大光的座位",
          "看看大光怎麼了",
          "把筆還給大光"
        ],
        "focus": [
          47,
          50,
          47,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {
          "hand": {
            "left": 37.5,
            "right": 46.5,
            "top": 60,
            "bottom": 80
          }
        },
        "dropDark": true
      },
      "meter": [
        {
          "state": 0,
          "level": 0
        },
        {
          "state": 0,
          "level": 0
        },
        {
          "state": 0,
          "level": 3
        },
        {
          "state": 1,
          "level": 3
        }
      ],
      "beats": {
        "intro": [
          {
            "para": 1,
            "sentences": [
              0
            ],
            "sha": [
              "d3f07f9c"
            ]
          }
        ],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 1,
            "sentences": [
              1
            ],
            "sha": [
              "d620b8d6"
            ]
          },
          {
            "para": 1,
            "sentences": [
              2
            ],
            "sha": [
              "e5c8dec8"
            ]
          },
          {
            "para": 2,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "3c1ab9a4",
              "54176c83"
            ]
          },
          {
            "para": 2,
            "sentences": [
              2,
              3
            ],
            "sha": [
              "79c331b5",
              "9e10206a"
            ]
          },
          {
            "para": 2,
            "sentences": [
              4,
              5,
              6,
              7
            ],
            "sha": [
              "153d9fe3",
              "40f621e1",
              "05d04813",
              "6fe166f2"
            ]
          }
        ],
        "result": {
          "view": "work",
          "duration": 1800
        }
      },
      "clues": [
        {
          "id": "pen-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0
              ],
              "sha": [
                "d3f07f9c"
              ]
            },
            {
              "para": 1,
              "sentences": [
                1
              ],
              "sha": [
                "d620b8d6"
              ]
            },
            {
              "para": 1,
              "sentences": [
                2
              ],
              "sha": [
                "e5c8dec8"
              ]
            },
            {
              "para": 2,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "3c1ab9a4",
                "54176c83"
              ]
            },
            {
              "para": 2,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "79c331b5",
                "9e10206a"
              ]
            },
            {
              "para": 2,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "153d9fe3",
                "40f621e1",
                "05d04813",
                "6fe166f2"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "pen-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "小可沒先問就拿筆，大光不高興",
            "筆在桌上"
          ],
          "answer": 0,
          "why": [
            "這張卡說出小可做了什麼，還有大光的心情。",
            "這張卡只說筆在哪裡，沒有說發生什麼事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "小可沒先問就拿筆，大光不高興",
          "refs": [
            {
              "para": 1,
              "sentences": [
                2
              ],
              "sha": [
                "e5c8dec8"
              ]
            },
            {
              "para": 2,
              "sentences": [
                7
              ],
              "sha": [
                "6fe166f2"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-noask.webp",
            "sprites/summary-desk.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "intro",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0
              ],
              "sha": [
                "d3f07f9c"
              ]
            }
          ],
          "imageIndex": 0,
          "hideOperations": true
        },
        {
          "kind": "act",
          "imageIndex": 0,
          "untilStep": 1
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 1,
              "sentences": [
                1
              ],
              "sha": [
                "d620b8d6"
              ]
            }
          ],
          "imageIndex": 0,
          "focus": 47
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 1,
              "sentences": [
                2
              ],
              "sha": [
                "e5c8dec8"
              ]
            }
          ],
          "imageIndex": 1,
          "focus": 47
        },
        {
          "kind": "act",
          "imageIndex": 2,
          "untilStep": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "3c1ab9a4",
                "54176c83"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "79c331b5",
                "9e10206a"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "act",
          "imageIndex": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "153d9fe3",
                "40f621e1",
                "05d04813",
                "6fe166f2"
              ]
            }
          ],
          "imageIndex": 4
        },
        {
          "kind": "strategy",
          "id": "pen-cause",
          "imageIndex": 4
        },
        {
          "kind": "result",
          "imageIndex": 4
        },
        {
          "kind": "question",
          "imageIndex": 4
        }
      ],
      "strategies": [
        {
          "id": "pen-cause",
          "type": "causeEffect",
          "prompt": "大光為什麼不高興？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "小可拿筆以前，有沒有先問大光？",
          "explanation": "小可沒有先問，就把筆拿走了，所以大光不高興。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "d620b8d6",
                "e5c8dec8"
              ]
            },
            {
              "para": 2,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "153d9fe3",
                "40f621e1",
                "05d04813",
                "6fe166f2"
              ]
            }
          ],
          "options": [
            {
              "label": "沒先問就拿他的筆",
              "x": 43,
              "y": 66,
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    2
                  ],
                  "sha": [
                    "e5c8dec8"
                  ]
                },
                {
                  "para": 2,
                  "sentences": [
                    6
                  ],
                  "sha": [
                    "05d04813"
                  ]
                }
              ]
            },
            {
              "label": "他要自己先回家",
              "x": 58,
              "y": 48,
              "refs": [
                {
                  "para": 4,
                  "sentences": [
                    3
                  ],
                  "sha": [
                    "ebe45526"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 2,
        "n": 1
      }
    },
    {
      "id": "pen-2",
      "act": 2,
      "title": "大光先走了",
      "goal": "看看大光的臉",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG1H08/",
      "art": {
        "images": [
          "frown.webp",
          "silent.webp",
          "gate.webp",
          "memory.webp",
          "gate-far.webp"
        ],
        "aspect": [
          2400,
          1024
        ],
        "hotspots": {},
        "effects": {},
        "views": {
          "work": 0.5
        },
        "orientationFocus": {
          "landscape": 50,
          "portrait": 50
        },
        "readingZoom": false,
        "stepImages": [
          0,
          2,
          2,
          4
        ],
        "actStepImages": [
          0,
          2,
          2,
          4
        ],
        "resultImage": 4
      },
      "operation": {
        "type": "observe",
        "steps": [
          "face",
          "before",
          "leave"
        ],
        "objects": [
          {
            "action": "face",
            "label": "大光",
            "x": 49,
            "y": 46,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "before",
            "label": "以前的回憶",
            "x": 55,
            "y": 32,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "thought",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "leave",
            "label": "大光",
            "x": 48.5,
            "y": 45,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "看看大光的臉",
          "想一想以前放學",
          "看大光往哪裡走"
        ],
        "focus": [
          50,
          50,
          50,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {}
      },
      "meter": [
        {
          "state": 1,
          "level": 3
        },
        {
          "state": 1,
          "level": 3
        },
        {
          "state": 1,
          "level": 3
        },
        {
          "state": 1,
          "level": 3
        }
      ],
      "beats": {
        "intro": [],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 3,
            "sentences": [
              0,
              1,
              2
            ],
            "sha": [
              "a4e15347",
              "226d4dcc",
              "f6ea033b"
            ]
          },
          {
            "para": 4,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "13f5a7c4",
              "5ff8f3b7"
            ]
          },
          {
            "para": 4,
            "sentences": [
              2,
              3
            ],
            "sha": [
              "729f81d3",
              "ebe45526"
            ]
          }
        ],
        "result": {
          "view": "work",
          "duration": 1800
        }
      },
      "clues": [
        {
          "id": "pen-evidence-2",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "a4e15347",
                "226d4dcc",
                "f6ea033b"
              ]
            },
            {
              "para": 4,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "13f5a7c4",
                "5ff8f3b7"
              ]
            },
            {
              "para": 4,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "729f81d3",
                "ebe45526"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "pen-today",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "今天放學，和以前哪裡不同？",
          "options": [
            "大光自己先回家",
            "兩個人一起回家",
            "小可自己先回家"
          ],
          "answer": 0,
          "why": [
            "以前他們一起回家，今天大光自己先走了。",
            "一起回家是以前的事，不是今天。",
            "先走的人是大光，不是小可。"
          ],
          "hints": [
            "以前放學，他們怎麼回家？",
            "今天是誰先背書包走了？",
            "讀第7課最後一段，比一比以前和今天。"
          ],
          "explanation": "以前兩個人一起回家，今天大光自己先走。",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "13f5a7c4",
                "5ff8f3b7",
                "729f81d3",
                "ebe45526"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "pen-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "大光不說話，自己先回家",
            "大光有書包"
          ],
          "answer": 0,
          "why": [
            "這張卡說出大光不高興以後做了什麼。",
            "這張卡只說大光的東西，沒有說他做了什麼。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "大光不說話，自己先回家",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "a4e15347",
                "226d4dcc"
              ]
            },
            {
              "para": 4,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "729f81d3",
                "ebe45526"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-left.webp",
            "sprites/summary-bag.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "act",
          "imageIndex": 0,
          "untilStep": 1
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "a4e15347",
                "226d4dcc",
                "f6ea033b"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "act",
          "imageIndex": 2,
          "untilStep": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "13f5a7c4",
                "5ff8f3b7"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "act",
          "imageIndex": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 4,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "729f81d3",
                "ebe45526"
              ]
            }
          ],
          "imageIndex": 4
        },
        {
          "kind": "result",
          "imageIndex": 4
        },
        {
          "kind": "question",
          "imageIndex": 4
        }
      ],
      "strategies": []
    },
    {
      "id": "pen-3",
      "act": 3,
      "title": "兩張卡片",
      "goal": "第二天，走進教室",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG1H08/",
      "art": {
        "images": [
          "door.webp",
          "room.webp",
          "card.webp",
          "card-open.webp",
          "meet.webp",
          "smile.webp"
        ],
        "aspect": [
          2400,
          1024
        ],
        "hotspots": {},
        "effects": {},
        "views": {
          "work": 0.5
        },
        "orientationFocus": {
          "landscape": 50,
          "portrait": 50
        },
        "readingZoom": false,
        "stepImages": [
          0,
          1,
          2,
          4,
          4,
          5
        ],
        "actStepImages": [
          0,
          1,
          2,
          4,
          4,
          5
        ],
        "resultImage": 5
      },
      "operation": {
        "type": "observe",
        "steps": [
          "enter",
          "take",
          "open",
          "find",
          "give"
        ],
        "objects": [
          {
            "action": "enter",
            "label": "教室的門",
            "x": 54,
            "y": 48,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 0,
            "toStep": 0,
            "viewMotion": "approach"
          },
          {
            "action": "take",
            "label": "桌上的卡片",
            "x": 50,
            "y": 69,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 1,
            "toStep": 1,
            "viewMotion": "approach"
          },
          {
            "action": "open",
            "label": "卡片",
            "x": 50,
            "y": 48,
            "width": 10,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "find",
            "label": "大光",
            "x": 49,
            "y": 27,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "give",
            "label": "小可的卡片",
            "x": 50,
            "y": 86,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "hand-card",
            "region": "hands",
            "fromStep": 4,
            "toStep": 4
          },
          {
            "action": "give-target",
            "label": "把物件移到這裡",
            "x": 50,
            "y": 57,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "hands",
            "fromStep": 4,
            "toStep": 4
          }
        ],
        "prompts": [
          "第二天，走進教室",
          "拿起桌上的卡片",
          "打開卡片看一看",
          "走去找大光",
          "把你的卡片送給他"
        ],
        "focus": [
          50,
          50,
          50,
          50,
          50,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {
          "hands": {
            "left": 43.5,
            "right": 56.5,
            "top": 45,
            "bottom": 69
          }
        },
        "dropDark": true
      },
      "meter": [
        {
          "state": 1,
          "level": 3
        },
        {
          "state": 1,
          "level": 3
        },
        {
          "state": 1,
          "level": 3
        },
        {
          "state": 1,
          "level": 3
        },
        {
          "state": 2,
          "level": 2
        },
        {
          "state": 2,
          "level": 2
        }
      ],
      "beats": {
        "intro": [],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 5,
            "sentences": [
              0,
              1,
              2
            ],
            "sha": [
              "ca1c9a2d",
              "d50da390",
              "07a9a883"
            ]
          },
          {
            "para": 5,
            "sentences": [
              3,
              4,
              5
            ],
            "sha": [
              "dd797938",
              "46c5b7a8",
              "8810e7fd"
            ]
          },
          {
            "para": 6,
            "sentences": [
              0,
              1,
              2,
              3
            ],
            "sha": [
              "fd79487f",
              "dc0bac8d",
              "587ccfea",
              "690d644a"
            ]
          },
          {
            "para": 6,
            "sentences": [
              4,
              5
            ],
            "sha": [
              "8ddcf240",
              "25c189ca"
            ]
          }
        ],
        "result": {
          "view": "work",
          "duration": 1800
        }
      },
      "clues": [
        {
          "id": "pen-evidence-3",
          "refs": [
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "ca1c9a2d",
                "d50da390",
                "07a9a883"
              ]
            },
            {
              "para": 5,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "dd797938",
                "46c5b7a8",
                "8810e7fd"
              ]
            },
            {
              "para": 6,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "fd79487f",
                "dc0bac8d",
                "587ccfea",
                "690d644a"
              ]
            },
            {
              "para": 6,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "8ddcf240",
                "25c189ca"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "pen-why",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "大光為什麼寫卡片？",
          "options": [
            "他沒有等小可一起回家",
            "他想和小可畫畫",
            "他忘了帶彩色筆"
          ],
          "answer": 0,
          "why": [
            "他昨天自己先走，所以寫卡片說對不起。",
            "畫畫課是後來的事，卡片上沒有寫。",
            "忘了帶彩色筆是後來的事，卡片上沒有寫。"
          ],
          "hints": [
            "卡片上寫了什麼？",
            "昨天放學，大光做了什麼？",
            "讀第8課第1段最後兩句。"
          ],
          "explanation": "大光昨天自己先走，沒有等小可，所以寫卡片道歉。",
          "refs": [
            {
              "para": 4,
              "sentences": [
                3
              ],
              "sha": [
                "ebe45526"
              ]
            },
            {
              "para": 5,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "46c5b7a8",
                "8810e7fd"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "pen-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "兩個人都送卡片說對不起",
            "教室有桌子"
          ],
          "answer": 0,
          "why": [
            "這張卡說出兩個人都做了什麼。",
            "這張卡只說教室的東西，沒有說兩個人做了什麼。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "兩個人都送卡片說對不起",
          "refs": [
            {
              "para": 5,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "dd797938",
                "46c5b7a8",
                "8810e7fd"
              ]
            },
            {
              "para": 6,
              "sentences": [
                2,
                3,
                4,
                5
              ],
              "sha": [
                "587ccfea",
                "690d644a",
                "8ddcf240",
                "25c189ca"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-cards.webp",
            "sprites/summary-room.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "strategy",
          "id": "pen-predict",
          "imageIndex": 0
        },
        {
          "kind": "act",
          "imageIndex": 0,
          "untilStep": 1
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "ca1c9a2d",
                "d50da390",
                "07a9a883"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "act",
          "imageIndex": 1,
          "untilStep": 2
        },
        {
          "kind": "act",
          "imageIndex": 2,
          "untilStep": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 5,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "dd797938",
                "46c5b7a8",
                "8810e7fd"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "act",
          "imageIndex": 4,
          "untilStep": 4
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "fd79487f",
                "dc0bac8d",
                "587ccfea",
                "690d644a"
              ]
            }
          ],
          "imageIndex": 4
        },
        {
          "kind": "act",
          "imageIndex": 4
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "8ddcf240",
                "25c189ca"
              ]
            }
          ],
          "imageIndex": 5
        },
        {
          "kind": "result",
          "imageIndex": 5
        },
        {
          "kind": "question",
          "imageIndex": 5
        }
      ],
      "strategies": [
        {
          "id": "pen-predict",
          "type": "predict",
          "prompt": "今天他們會和好嗎？",
          "options": [
            "會和好",
            "不會和好",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 6,
            "n": 5
          },
          "refs": [
            {
              "para": 6,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "8ddcf240",
                "25c189ca"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "pen-4",
      "act": 4,
      "title": "又在一起了",
      "goal": "打開書包拿彩色筆",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG1H08/",
      "art": {
        "images": [
          "shout.webp",
          "table.webp",
          "play.webp",
          "road.webp"
        ],
        "aspect": [
          2400,
          1024
        ],
        "hotspots": {},
        "effects": {},
        "views": {
          "work": 0.5
        },
        "orientationFocus": {
          "landscape": 50,
          "portrait": 50
        },
        "readingZoom": false,
        "stepImages": [
          1,
          1,
          1,
          3,
          3
        ],
        "actStepImages": [
          1,
          1,
          1,
          3,
          3
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "pens",
            "x": 50.5,
            "y": 47.625,
            "width": 8,
            "height": 18.75,
            "fromStep": 2,
            "toStep": 2,
            "imageIndices": [
              1
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "take",
          "put",
          "draw",
          "home"
        ],
        "objects": [
          {
            "action": "take",
            "label": "小可的書包",
            "x": 50,
            "y": 85,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "fromStep": 0,
            "toStep": 0,
            "sprite": "bag-red"
          },
          {
            "action": "put",
            "label": "彩色筆",
            "x": 50,
            "y": 85,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "pens",
            "region": "middle",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "put-target",
            "label": "把物件移到這裡",
            "x": 54.5,
            "y": 57,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "middle",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "draw",
            "label": "彩色筆",
            "x": 45,
            "y": 72,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "hand-pen",
            "path": [
              [
                45,
                72
              ],
              [
                49,
                62
              ],
              [
                53,
                72
              ]
            ],
            "tolerance": 6,
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "home",
            "label": "小可和大光",
            "x": 50,
            "y": 46,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 3,
            "toStep": 3,
            "viewMotion": "approach"
          }
        ],
        "prompts": [
          "打開書包拿彩色筆",
          "放在兩個人中間",
          "一起畫一筆",
          "一起走回家"
        ],
        "focus": [
          50,
          50,
          50,
          50,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {
          "middle": {
            "left": 49.5,
            "right": 59.5,
            "top": 47,
            "bottom": 67
          }
        },
        "dropDark": true,
        "traceDark": true,
        "tracePrompt": "沿著線慢慢畫"
      },
      "meter": [
        {
          "state": 2,
          "level": 2
        },
        {
          "state": 2,
          "level": 2
        },
        {
          "state": 2,
          "level": 2
        },
        {
          "state": 3,
          "level": 3
        },
        {
          "state": 3,
          "level": 3
        }
      ],
      "beats": {
        "intro": [],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 7,
            "sentences": [
              0,
              1,
              2,
              3,
              4,
              5
            ],
            "sha": [
              "03ed81e7",
              "8eb02b89",
              "49e4c3c7",
              "ac32c9b6",
              "bc9b5758",
              "945cd381"
            ]
          },
          {
            "para": 8,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "40ab940a",
              "cf979468"
            ]
          },
          {
            "para": 8,
            "sentences": [
              2
            ],
            "sha": [
              "01092c12"
            ]
          }
        ],
        "result": {
          "view": "work",
          "duration": 1800
        }
      },
      "clues": [
        {
          "id": "pen-evidence-4",
          "refs": [
            {
              "para": 7,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "03ed81e7",
                "8eb02b89",
                "49e4c3c7",
                "ac32c9b6",
                "bc9b5758",
                "945cd381"
              ]
            },
            {
              "para": 8,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "40ab940a",
                "cf979468"
              ]
            },
            {
              "para": 8,
              "sentences": [
                2
              ],
              "sha": [
                "01092c12"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "pen-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "小可拿了筆",
            "兩個人送卡片",
            "一起回家"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "why": [
            "小可先拿了筆，大光才不高興。",
            "第二天，他們送卡片說對不起。",
            "和好以後，他們又一起回家。"
          ],
          "hints": [
            "先找故事最前面的事。",
            "他們是先送卡片，還是先一起回家？",
            "照拿筆、送卡片、回家的經過排。"
          ],
          "explanation": "小可先拿了筆，後來兩個人送卡片，最後又一起回家。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                2
              ],
              "sha": [
                "e5c8dec8"
              ]
            },
            {
              "para": 6,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "690d644a",
                "8ddcf240"
              ]
            },
            {
              "para": 8,
              "sentences": [
                2
              ],
              "sha": [
                "01092c12"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "pen-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他們和好了，又一起玩",
            "今天有畫畫課"
          ],
          "answer": 0,
          "why": [
            "這張卡說出故事最後怎麼了。",
            "這張卡只說上什麼課，沒有說兩個人和好。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他們和好了，又一起玩",
          "refs": [
            {
              "para": 8,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "40ab940a",
                "cf979468",
                "01092c12"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-play.webp",
            "sprites/summary-art.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "read",
          "refs": [
            {
              "para": 7,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "03ed81e7",
                "8eb02b89",
                "49e4c3c7",
                "ac32c9b6",
                "bc9b5758",
                "945cd381"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "act",
          "imageIndex": 1,
          "untilStep": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 8,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "40ab940a",
                "cf979468"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "strategy",
          "id": "pen-happy",
          "imageIndex": 2
        },
        {
          "kind": "act",
          "imageIndex": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 8,
              "sentences": [
                2
              ],
              "sha": [
                "01092c12"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "result",
          "imageIndex": 3
        },
        {
          "kind": "question",
          "imageIndex": 3
        }
      ],
      "strategies": [
        {
          "id": "pen-happy",
          "type": "emotionClue",
          "prompt": "哪裡看出他們很高興？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "看看兩個人的臉。",
          "refs": [
            {
              "para": 8,
              "sentences": [
                1
              ],
              "sha": [
                "cf979468"
              ]
            }
          ],
          "options": [
            {
              "label": "兩個人的笑臉",
              "x": 49,
              "y": 44,
              "states": [
                3
              ],
              "refs": [
                {
                  "para": 8,
                  "sentences": [
                    1
                  ],
                  "sha": [
                    "cf979468"
                  ]
                }
              ]
            },
            {
              "label": "桌上的紙",
              "x": 50,
              "y": 68,
              "refs": [
                {
                  "para": 7,
                  "sentences": [
                    1
                  ],
                  "sha": [
                    "8eb02b89"
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
