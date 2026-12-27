// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG4K02",
  "version": 1,
  "title": "心動不如行動",
  "gateTitle": "走進兩個和尚的故事",
  "introduction": "你是窮和尚，和朋友有同一個願望。跟著故事走一趟，看看兩個人的結果有什麼不同。",
  "assetBase": "assets/situation/115BG4K02/",
  "paragraphCounts": [
    6,
    7,
    8,
    10,
    8,
    13,
    9
  ],
  "sentenceCount": 61,
  "storySentenceCount": 61,
  "summaryLast": true,
  "speakers": {
    "1:0": "",
    "1:1": "",
    "1:2": "",
    "1:3": "",
    "1:4": "",
    "1:5": "",
    "2:0": "",
    "2:1": "",
    "2:2": "",
    "2:3": "",
    "2:4": "",
    "2:5": "窮和尚",
    "2:6": "窮和尚",
    "3:0": "",
    "3:1": "富和尚",
    "3:2": "富和尚",
    "3:3": "富和尚",
    "3:4": "富和尚",
    "3:5": "富和尚",
    "3:6": "富和尚",
    "3:7": "富和尚",
    "4:0": "",
    "4:1": "窮和尚",
    "4:2": "窮和尚",
    "4:3": "窮和尚",
    "4:4": "窮和尚",
    "4:5": "窮和尚",
    "4:6": "",
    "4:7": "",
    "4:8": "富和尚",
    "4:9": "富和尚",
    "5:0": "",
    "5:1": "",
    "5:2": "",
    "5:3": "",
    "5:4": "",
    "5:5": "",
    "5:6": "",
    "5:7": "",
    "6:0": "",
    "6:1": "",
    "6:2": "",
    "6:3": "窮和尚",
    "6:4": "窮和尚",
    "6:5": "",
    "6:6": "",
    "6:7": "富和尚",
    "6:8": "富和尚",
    "6:9": "富和尚",
    "6:10": "富和尚",
    "6:11": "富和尚",
    "6:12": "富和尚",
    "7:0": "",
    "7:1": "窮和尚",
    "7:2": "窮和尚",
    "7:3": "窮和尚",
    "7:4": "窮和尚",
    "7:5": "窮和尚",
    "7:6": "窮和尚",
    "7:7": "窮和尚",
    "7:8": "窮和尚"
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第2、4題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "窮和尚",
    "context": "你用窮和尚的眼睛和雙手，走進這個故事。",
    "safety": "只操作畫面中的物件。真的要出遠門時，先告訴家人，和大人一起去。"
  },
  "meter": {
    "title": "富和尚的反應",
    "subject": "富和尚",
    "states": [
      "為難",
      "不以為然",
      "既感動又慚愧"
    ],
    "faces": [
      "😟",
      "🤨",
      "🥹"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 3,
        "n": 0,
        "state": 0,
        "level": 2
      },
      {
        "para": 4,
        "n": 7,
        "state": 1,
        "level": 2
      },
      {
        "para": 6,
        "n": 6,
        "state": 2,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "富和尚小心準備，窮和尚馬上行動。你比較贊成誰的做法？說說你的理由。"
    ]
  ],
  "ending": {
    "title": "想做就去做",
    "refs": [
      {
        "para": 7,
        "sentences": [
          5,
          6,
          7,
          8
        ],
        "sha": [
          "fb634b27",
          "0016776d",
          "a900a690",
          "70e829f5"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "monk-1",
      "act": 1,
      "title": "兩個人的願望",
      "goal": "翻開經書一起讀",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K02/",
      "art": {
        "images": [
          "study.webp",
          "bookopen.webp",
          "gaze.webp"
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
          2
        ],
        "actStepImages": [
          0,
          1,
          2
        ],
        "resultImage": 2
      },
      "operation": {
        "type": "observe",
        "steps": [
          "open",
          "far"
        ],
        "objects": [
          {
            "action": "open",
            "label": "藍色的經書",
            "x": 49.7,
            "y": 72,
            "width": 8,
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
            "action": "far",
            "label": "窗外的遠山",
            "x": 50,
            "y": 26,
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
            "toStep": 1
          }
        ],
        "prompts": [
          "翻開經書一起讀",
          "看看窗外的遠方"
        ],
        "focus": [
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
          "state": 0,
          "level": 0
        },
        {
          "state": 0,
          "level": 0
        },
        {
          "state": 0,
          "level": 0
        }
      ],
      "beats": {
        "intro": [
          {
            "para": 1,
            "sentences": [
              0,
              1,
              2,
              3,
              4,
              5
            ],
            "sha": [
              "5775dbef",
              "597704c7",
              "a04fad80",
              "dfce5ff5",
              "050593bd",
              "bc576220"
            ]
          }
        ],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 2,
            "sentences": [
              0,
              1,
              2,
              3
            ],
            "sha": [
              "23742851",
              "8b866d8f",
              "7c0f006c",
              "4012b0d8"
            ]
          },
          {
            "para": 2,
            "sentences": [
              4,
              5,
              6
            ],
            "sha": [
              "f80230e9",
              "f646b24b",
              "4b0658e3"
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
          "id": "monk-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "5775dbef",
                "597704c7",
                "a04fad80",
                "dfce5ff5",
                "050593bd",
                "bc576220"
              ]
            },
            {
              "para": 2,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "23742851",
                "8b866d8f",
                "7c0f006c",
                "4012b0d8"
              ]
            },
            {
              "para": 2,
              "sentences": [
                4,
                5,
                6
              ],
              "sha": [
                "f80230e9",
                "f646b24b",
                "4b0658e3"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "monk-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "兩個和尚都想去南海求經書",
            "桌上有一本書",
            "窗外有高高的山"
          ],
          "answer": 0,
          "why": [
            "這張卡說出兩個人共同的願望。",
            "書只是桌上的東西，沒有說出他們想做什麼。",
            "山只是窗外的風景，沒有說出他們想做什麼。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "兩個和尚都想去南海求經書",
          "refs": [
            {
              "para": 2,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5,
                6
              ],
              "sha": [
                "23742851",
                "8b866d8f",
                "7c0f006c",
                "4012b0d8",
                "f80230e9",
                "f646b24b",
                "4b0658e3"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-wish.webp",
            "sprites/summary-book.webp",
            "sprites/summary-hill.webp"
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
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "5775dbef",
                "597704c7",
                "a04fad80",
                "dfce5ff5",
                "050593bd",
                "bc576220"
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
              "para": 2,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "23742851",
                "8b866d8f",
                "7c0f006c",
                "4012b0d8"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "act",
          "imageIndex": 1
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                4,
                5,
                6
              ],
              "sha": [
                "f80230e9",
                "f646b24b",
                "4b0658e3"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "result",
          "imageIndex": 2
        },
        {
          "kind": "question",
          "imageIndex": 2
        }
      ],
      "strategies": [],
      "meterRevealAt": {
        "para": 3,
        "n": 0
      }
    },
    {
      "id": "monk-2",
      "act": 2,
      "title": "準備好了嗎",
      "goal": "看看他準備的東西",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K02/",
      "art": {
        "images": [
          "rich.webp",
          "table.webp",
          "hold1.webp",
          "hold2.webp",
          "dismiss.webp",
          "compare.webp"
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
          3
        ],
        "actStepImages": [
          0,
          1,
          2,
          3
        ],
        "resultImage": 5
      },
      "operation": {
        "type": "observe",
        "steps": [
          "goods",
          "bottle",
          "bowl"
        ],
        "objects": [
          {
            "action": "goods",
            "label": "一大堆東西",
            "x": 54.5,
            "y": 64,
            "width": 8,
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
            "action": "bottle",
            "label": "水瓶",
            "x": 46,
            "y": 65,
            "width": 7,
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
            "action": "bowl",
            "label": "缽",
            "x": 53.7,
            "y": 67,
            "width": 7,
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
          "看看他準備的東西",
          "拿起水瓶",
          "拿起缽"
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
          "state": 0,
          "level": 2
        },
        {
          "state": 0,
          "level": 2
        },
        {
          "state": 0,
          "level": 2
        },
        {
          "state": 0,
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
            "para": 3,
            "sentences": [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7
            ],
            "sha": [
              "c266ebd2",
              "b03eb647",
              "45a7a34e",
              "274ff472",
              "3263c288",
              "dca8f84e",
              "d2fb2d9b",
              "3cb2b696"
            ]
          },
          {
            "para": 4,
            "sentences": [
              0,
              1,
              2,
              3,
              4,
              5
            ],
            "sha": [
              "678b6a61",
              "0cc678f9",
              "4f547566",
              "96dfb415",
              "5d7a7839",
              "e54eadc0"
            ]
          },
          {
            "para": 4,
            "sentences": [
              6,
              7,
              8,
              9
            ],
            "sha": [
              "670c7833",
              "ccadb73c",
              "ce67253a",
              "cd02cac6"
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
          "id": "monk-evidence-2",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "c266ebd2",
                "b03eb647",
                "45a7a34e",
                "274ff472",
                "3263c288",
                "dca8f84e",
                "d2fb2d9b",
                "3cb2b696"
              ]
            },
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "678b6a61",
                "0cc678f9",
                "4f547566",
                "96dfb415",
                "5d7a7839",
                "e54eadc0"
              ]
            },
            {
              "para": 4,
              "sentences": [
                6,
                7,
                8,
                9
              ],
              "sha": [
                "670c7833",
                "ccadb73c",
                "ce67253a",
                "cd02cac6"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "monk-need",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "窮和尚覺得要準備什麼？",
          "options": [
            "一個水瓶和一個缽",
            "一艘船和很多物品",
            "很多錢"
          ],
          "answer": 0,
          "why": [
            "他說只要這兩樣東西就夠了。",
            "這是富和尚想準備的，不是窮和尚。",
            "他沒有說要準備錢。他打算沿路化緣，在小廟借宿。"
          ],
          "hints": [
            "看看窮和尚的兩隻手，拿著什麼？",
            "他說肚子餓了、走累了，要怎麼辦？",
            "讀第4段的第2句。"
          ],
          "explanation": "窮和尚覺得一個水瓶和一個缽就夠了。",
          "refs": [
            {
              "para": 4,
              "sentences": [
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "0cc678f9",
                "4f547566",
                "96dfb415",
                "5d7a7839",
                "e54eadc0"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "monk-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "一個說沒準備好，一個覺得夠了",
            "水瓶可以裝水",
            "箱子上有草帽"
          ],
          "answer": 0,
          "why": [
            "這張卡說出兩個人不同的想法。",
            "這張卡只說水瓶的用處，沒有說兩個人的想法。",
            "草帽只是其中一樣東西，沒有說兩個人的想法。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "一個說沒準備好，一個覺得夠了",
          "refs": [
            {
              "para": 3,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "274ff472",
                "3263c288",
                "dca8f84e"
              ]
            },
            {
              "para": 4,
              "sentences": [
                1
              ],
              "sha": [
                "0cc678f9"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-compare.webp",
            "sprites/summary-bottle.webp",
            "sprites/summary-hat.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "c266ebd2",
                "b03eb647",
                "45a7a34e",
                "274ff472",
                "3263c288",
                "dca8f84e",
                "d2fb2d9b",
                "3cb2b696"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "monk-why",
          "imageIndex": 0
        },
        {
          "kind": "act",
          "imageIndex": 0,
          "untilStep": 1
        },
        {
          "kind": "act",
          "imageIndex": 1,
          "untilStep": 2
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
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "678b6a61",
                "0cc678f9",
                "4f547566",
                "96dfb415",
                "5d7a7839",
                "e54eadc0"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 4,
              "sentences": [
                6,
                7,
                8,
                9
              ],
              "sha": [
                "670c7833",
                "ccadb73c",
                "ce67253a",
                "cd02cac6"
              ]
            }
          ],
          "imageIndex": 4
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
          "id": "monk-why",
          "type": "causeEffect",
          "prompt": "他為什麼還沒出發？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "旁邊堆了這麼多東西，他覺得夠不夠？",
          "explanation": "他想準備很多東西，一直覺得不夠，所以還沒出發。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "274ff472",
                "3263c288",
                "dca8f84e"
              ]
            }
          ],
          "options": [
            {
              "label": "總覺得準備不夠",
              "x": 54.5,
              "y": 62,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    3,
                    4,
                    5
                  ],
                  "sha": [
                    "274ff472",
                    "3263c288",
                    "dca8f84e"
                  ]
                }
              ]
            },
            {
              "label": "不想要經書",
              "x": 43.5,
              "y": 58,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    1,
                    2,
                    3
                  ],
                  "sha": [
                    "8b866d8f",
                    "7c0f006c",
                    "4012b0d8"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "monk-3",
      "act": 3,
      "title": "出發去南海",
      "goal": "走出家門",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K02/",
      "art": {
        "images": [
          "gate.webp",
          "mountain.webp",
          "alms.webp",
          "lodge.webp",
          "walk.webp",
          "sea.webp"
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
          3,
          4,
          5
        ],
        "actStepImages": [
          0,
          1,
          2,
          3,
          4,
          5
        ],
        "resultImage": 5
      },
      "operation": {
        "type": "observe",
        "steps": [
          "leave",
          "climb",
          "alms",
          "rest",
          "reach"
        ],
        "objects": [
          {
            "action": "leave",
            "label": "門外的路",
            "x": 50,
            "y": 60,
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
            "action": "climb",
            "label": "往上的石階",
            "x": 55,
            "y": 70,
            "width": 7,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "path": [
              [
                55,
                70
              ],
              [
                54.6,
                45
              ],
              [
                53.2,
                22
              ]
            ],
            "drawPath": [
              [
                55,
                70
              ],
              [
                55,
                65.69
              ],
              [
                54.98,
                61.44
              ],
              [
                54.93,
                57.25
              ],
              [
                54.84,
                53.11
              ],
              [
                54.74,
                49.03
              ],
              [
                54.6,
                45
              ],
              [
                54.44,
                41.03
              ],
              [
                54.24,
                37.11
              ],
              [
                54.03,
                33.25
              ],
              [
                53.78,
                29.44
              ],
              [
                53.5,
                25.69
              ],
              [
                53.2,
                22
              ]
            ],
            "tolerance": 6,
            "tapCue": true,
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "alms",
            "label": "手上的缽",
            "x": 47.5,
            "y": 52,
            "width": 8,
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
            "action": "rest",
            "label": "小廟的門口",
            "x": 50,
            "y": 56,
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
            "action": "reach",
            "label": "前面的路",
            "x": 50,
            "y": 60,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 4,
            "toStep": 4
          }
        ],
        "prompts": [
          "走出家門",
          "沿著山路往上走",
          "捧著缽，沿路化緣",
          "在小廟借宿休息",
          "不怕風雨，繼續走"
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
        "regions": {},
        "tracePrompt": "沿著線慢慢往上走",
        "traceDark": true
      },
      "meter": [
        {
          "state": 1,
          "level": 2
        },
        {
          "state": 1,
          "level": 2
        },
        {
          "state": 1,
          "level": 2
        },
        {
          "state": 1,
          "level": 2
        },
        {
          "state": 1,
          "level": 2
        },
        {
          "state": 1,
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
              1
            ],
            "sha": [
              "099735e2",
              "78069eb6"
            ]
          },
          {
            "para": 5,
            "sentences": [
              2
            ],
            "sha": [
              "d500555e"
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
              "7c8800ee",
              "42e6fbbb",
              "a1287a44"
            ]
          },
          {
            "para": 5,
            "sentences": [
              6,
              7
            ],
            "sha": [
              "79486d78",
              "1d1dbed1"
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
          "id": "monk-evidence-3",
          "refs": [
            {
              "para": 5,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "099735e2",
                "78069eb6"
              ]
            },
            {
              "para": 5,
              "sentences": [
                2
              ],
              "sha": [
                "d500555e"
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
                "7c8800ee",
                "42e6fbbb",
                "a1287a44"
              ]
            },
            {
              "para": 5,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "79486d78",
                "1d1dbed1"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "monk-hard",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "他遇到辛苦時，怎麼做？",
          "options": [
            "不怕辛苦，繼續走",
            "先回家，再多準備",
            "請富和尚來幫忙"
          ],
          "answer": 0,
          "why": [
            "他有信心，也一直堅持，所以走到了。",
            "他沒有回家，一直走到南海。",
            "路上沒有富和尚，他是自己走的。"
          ],
          "hints": [
            "風雨很大的那張圖，他停下來了嗎？",
            "他對自己有沒有信心？",
            "讀第5段，找出他怎麼面對辛苦。"
          ],
          "explanation": "他不怕辛苦，有信心又堅持，走了一年多，終於到了南海。",
          "refs": [
            {
              "para": 5,
              "sentences": [
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "7c8800ee",
                "42e6fbbb",
                "a1287a44",
                "79486d78",
                "1d1dbed1"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "monk-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他不怕辛苦，走到了南海",
            "他在小廟過夜",
            "山路上有石階"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他怎麼做，還有最後的結果。",
            "過夜是路上的一段，沒有說他走到哪裡。",
            "石階是路的樣子，沒有說他走到哪裡。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他不怕辛苦，走到了南海",
          "refs": [
            {
              "para": 5,
              "sentences": [
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "78069eb6",
                "d500555e",
                "7c8800ee",
                "42e6fbbb",
                "a1287a44",
                "79486d78",
                "1d1dbed1"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-sea.webp",
            "sprites/summary-night.webp",
            "sprites/summary-stairs.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "strategy",
          "id": "monk-guess",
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
                1
              ],
              "sha": [
                "099735e2",
                "78069eb6"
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
          "kind": "act",
          "imageIndex": 3,
          "untilStep": 4
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 5,
              "sentences": [
                2
              ],
              "sha": [
                "d500555e"
              ]
            }
          ],
          "imageIndex": 3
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
                "7c8800ee",
                "42e6fbbb",
                "a1287a44"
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
              "para": 5,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "79486d78",
                "1d1dbed1"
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
          "id": "monk-guess",
          "type": "predict",
          "prompt": "窮和尚到得了南海嗎？",
          "options": [
            "到得了",
            "到不了",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 5,
            "n": 7
          },
          "refs": [
            {
              "para": 5,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "79486d78",
                "1d1dbed1"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "monk-4",
      "act": 4,
      "title": "三年以後",
      "goal": "敲敲富和尚家的門",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K02/",
      "art": {
        "images": [
          "door.webp",
          "greet.webp",
          "room.webp",
          "sutra.webp",
          "receive.webp",
          "reply.webp",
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
        "resultImage": 6
      },
      "operation": {
        "type": "observe",
        "steps": [
          "visit",
          "look",
          "give"
        ],
        "objects": [
          {
            "action": "visit",
            "label": "富和尚家的門",
            "x": 50,
            "y": 55,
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
            "action": "look",
            "label": "三年前的行李",
            "x": 54,
            "y": 64,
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
            "label": "佛經",
            "x": 50,
            "y": 56,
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
          "敲敲富和尚家的門",
          "看看屋裡的東西",
          "雙手送上佛經"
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
          "level": 2
        },
        {
          "state": 1,
          "level": 2
        },
        {
          "state": 1,
          "level": 2
        },
        {
          "state": 2,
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
            "para": 6,
            "sentences": [
              0
            ],
            "sha": [
              "86cbdb92"
            ]
          },
          {
            "para": 6,
            "sentences": [
              1
            ],
            "sha": [
              "45558b15"
            ]
          },
          {
            "para": 6,
            "sentences": [
              2,
              3,
              4
            ],
            "sha": [
              "6bbe60bc",
              "9b3f9da9",
              "b972c3cf"
            ]
          },
          {
            "para": 6,
            "sentences": [
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
            ],
            "sha": [
              "d0227b18",
              "0b0fcc06",
              "5925fbd7",
              "c8ccc759",
              "b3c47624",
              "320c3059",
              "abf3e08c",
              "4e449cb0"
            ]
          },
          {
            "para": 7,
            "sentences": [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8
            ],
            "sha": [
              "0fd40f29",
              "611fd20f",
              "6ac26b02",
              "182ddbdb",
              "33c4f8dc",
              "fb634b27",
              "0016776d",
              "a900a690",
              "70e829f5"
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
          "id": "monk-evidence-4",
          "refs": [
            {
              "para": 6,
              "sentences": [
                0
              ],
              "sha": [
                "86cbdb92"
              ]
            },
            {
              "para": 6,
              "sentences": [
                1
              ],
              "sha": [
                "45558b15"
              ]
            },
            {
              "para": 6,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "6bbe60bc",
                "9b3f9da9",
                "b972c3cf"
              ]
            },
            {
              "para": 6,
              "sentences": [
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12
              ],
              "sha": [
                "d0227b18",
                "0b0fcc06",
                "5925fbd7",
                "c8ccc759",
                "b3c47624",
                "320c3059",
                "abf3e08c",
                "4e449cb0"
              ]
            },
            {
              "para": 7,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8
              ],
              "sha": [
                "0fd40f29",
                "611fd20f",
                "6ac26b02",
                "182ddbdb",
                "33c4f8dc",
                "fb634b27",
                "0016776d",
                "a900a690",
                "70e829f5"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "monk-still",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "為什麼富和尚還沒去南海？",
          "options": [
            "想得太多，一直沒出發",
            "他不想要經書",
            "他走到一半就回家"
          ],
          "answer": 0,
          "why": [
            "他自己說，顧慮太多，到今天還沒出發。",
            "他很想要經書，還雙手接下佛經。",
            "他從來沒有出發，所以沒有走到一半。"
          ],
          "hints": [
            "三年後，那堆行李有沒有動過？",
            "富和尚說自己哪裡不像窮和尚？",
            "讀第6段最後四句。"
          ],
          "explanation": "富和尚想得太多，一直沒有行動，所以三年後還沒出發。",
          "refs": [
            {
              "para": 6,
              "sentences": [
                8,
                9,
                10,
                11
              ],
              "sha": [
                "c8ccc759",
                "b3c47624",
                "320c3059",
                "abf3e08c"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "monk-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "兩人都想去南海",
            "窮和尚出發上路",
            "走到南海邊",
            "帶回一部佛經"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "故事一開始，兩個人有同樣的願望。",
            "過了幾天，窮和尚先出發。",
            "走了一年多，他到了南海。",
            "三年後，他帶著佛經去看富和尚。"
          ],
          "hints": [
            "先找故事的開頭和最後的結果。",
            "他是先到南海，還是先帶回佛經？",
            "照願望、出發、到達、回來的經過排。"
          ],
          "explanation": "兩個人都想去南海，窮和尚出發，走到南海，最後帶回一部佛經。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                1,
                2,
                3
              ],
              "sha": [
                "8b866d8f",
                "7c0f006c",
                "4012b0d8"
              ]
            },
            {
              "para": 5,
              "sentences": [
                1
              ],
              "sha": [
                "78069eb6"
              ]
            },
            {
              "para": 5,
              "sentences": [
                7
              ],
              "sha": [
                "1d1dbed1"
              ]
            },
            {
              "para": 6,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "9b3f9da9",
                "b972c3cf"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "monk-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他帶回佛經，說想做就要行動",
            "行李上有灰塵",
            "富和尚打開門"
          ],
          "answer": 0,
          "why": [
            "這張卡說出最後的結果，還有故事的道理。",
            "灰塵是一個線索，沒有說出故事的道理。",
            "開門只是一個動作，沒有說出最後的結果。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他帶回佛經，說想做就要行動",
          "refs": [
            {
              "para": 6,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "9b3f9da9",
                "b972c3cf"
              ]
            },
            {
              "para": 7,
              "sentences": [
                5,
                6,
                7,
                8
              ],
              "sha": [
                "fb634b27",
                "0016776d",
                "a900a690",
                "70e829f5"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-give.webp",
            "sprites/summary-dust.webp",
            "sprites/summary-open.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                0
              ],
              "sha": [
                "86cbdb92"
              ]
            }
          ],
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
              "para": 6,
              "sentences": [
                1
              ],
              "sha": [
                "45558b15"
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
              "para": 6,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "6bbe60bc",
                "9b3f9da9",
                "b972c3cf"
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
              "para": 6,
              "sentences": [
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12
              ],
              "sha": [
                "d0227b18",
                "0b0fcc06",
                "5925fbd7",
                "c8ccc759",
                "b3c47624",
                "320c3059",
                "abf3e08c",
                "4e449cb0"
              ]
            }
          ],
          "imageIndex": 4
        },
        {
          "kind": "strategy",
          "id": "monk-moved",
          "imageIndex": 4
        },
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
                5,
                6,
                7,
                8
              ],
              "sha": [
                "0fd40f29",
                "611fd20f",
                "6ac26b02",
                "182ddbdb",
                "33c4f8dc",
                "fb634b27",
                "0016776d",
                "a900a690",
                "70e829f5"
              ]
            }
          ],
          "imageIndex": 5
        },
        {
          "kind": "result",
          "imageIndex": 6
        },
        {
          "kind": "question",
          "imageIndex": 6
        }
      ],
      "strategies": [
        {
          "id": "monk-moved",
          "type": "emotionClue",
          "prompt": "看到什麼他很感動？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "窮和尚特地為他帶回什麼？",
          "refs": [
            {
              "para": 6,
              "sentences": [
                4,
                5,
                6
              ],
              "sha": [
                "b972c3cf",
                "d0227b18",
                "0b0fcc06"
              ]
            }
          ],
          "options": [
            {
              "label": "窮和尚帶回的佛經",
              "x": 49.5,
              "y": 60,
              "states": [
                2
              ],
              "refs": [
                {
                  "para": 6,
                  "sentences": [
                    4,
                    5,
                    6
                  ],
                  "sha": [
                    "b972c3cf",
                    "d0227b18",
                    "0b0fcc06"
                  ]
                }
              ]
            },
            {
              "label": "房間裡的行李",
              "x": 58.3,
              "y": 55,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    3
                  ],
                  "sha": [
                    "274ff472"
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
