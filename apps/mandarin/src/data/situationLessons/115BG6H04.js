// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG6H04",
  "version": 1,
  "title": "王戎辨苦李",
  "gateTitle": "走進古書裡的故事",
  "introduction": "你用七歲王戎的眼睛看這個故事。先觀察，再想一想，找出李子是甜還是苦。",
  "assetBase": "assets/situation/115BG6H04/",
  "paragraphCounts": [
    8,
    11,
    13,
    14
  ],
  "sentenceCount": 46,
  "storySentenceCount": 46,
  "summaryLast": true,
  "speakers": {
    "1:0": "",
    "1:1": "",
    "1:2": "",
    "1:3": "",
    "1:4": "",
    "1:5": "",
    "1:6": "",
    "1:7": "",
    "2:0": "",
    "2:1": "",
    "2:2": "",
    "2:3": "",
    "2:4": "",
    "2:5": "",
    "2:6": "",
    "2:7": "王戎",
    "2:8": "王戎",
    "2:9": "",
    "2:10": "",
    "3:0": "",
    "3:1": "",
    "3:2": "",
    "3:3": "",
    "3:4": "",
    "3:5": "",
    "3:6": "",
    "3:7": "",
    "3:8": "王戎",
    "3:9": "王戎",
    "3:10": "王戎",
    "3:11": "",
    "3:12": "",
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": "",
    "4:4": "",
    "4:5": "",
    "4:6": "",
    "4:7": "",
    "4:8": "",
    "4:9": "",
    "4:10": "",
    "4:11": "",
    "4:12": "",
    "4:13": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第1、7題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "王戎",
    "context": "先看介紹，再用王戎的眼睛走進故事。",
    "safety": "只操作畫面中的物件。路邊的果子不可以隨意摘來吃。"
  },
  "meter": {
    "title": "王戎的推理",
    "subject": "王戎",
    "states": [
      "不動",
      "必苦李",
      "信然"
    ],
    "faces": [
      "🧍",
      "💡",
      "✅"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 2,
        "n": 4,
        "state": 0,
        "level": 1
      },
      {
        "para": 2,
        "n": 8,
        "state": 1,
        "level": 2
      },
      {
        "para": 2,
        "n": 10,
        "state": 2,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "大家看見李子就跑去摘，王戎先想一想。你比較像誰？說一件自己先想再做的事。"
    ]
  ],
  "ending": {
    "title": "先觀察，再推理",
    "refs": [
      {
        "para": 4,
        "sentences": [
          12,
          13
        ],
        "sha": [
          "55fd86e9",
          "14bf2b9c"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "plum-1",
      "act": 1,
      "title": "路邊的李樹",
      "goal": "翻開這本古書",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG6H04/",
      "art": {
        "images": [
          "book.webp",
          "path.webp",
          "tree.webp",
          "branch.webp",
          "run.webp"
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
          1,
          2,
          3
        ],
        "actStepImages": [
          0,
          1,
          1,
          2,
          3
        ],
        "resultImage": 4
      },
      "operation": {
        "type": "observe",
        "steps": [
          "turn",
          "walk",
          "see",
          "near"
        ],
        "objects": [
          {
            "action": "turn",
            "label": "翻開的古書",
            "x": 50,
            "y": 50,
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
            "action": "walk",
            "label": "前面的同伴",
            "x": 50,
            "y": 65,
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
            "action": "see",
            "label": "路邊的李樹",
            "x": 64.5,
            "y": 49,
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
            "toStep": 2,
            "viewMotion": "approach"
          },
          {
            "action": "near",
            "label": "下垂的樹枝",
            "x": 53,
            "y": 42,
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
          "翻開這本古書",
          "和同伴一起往前走",
          "看看路邊那棵樹",
          "靠近看下垂的樹枝"
        ],
        "focus": [
          50,
          50,
          60,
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
              5,
              6,
              7
            ],
            "sha": [
              "1066748f",
              "1c19189b",
              "571f2d01",
              "826c5f8a",
              "a2a35294",
              "3939e52f",
              "9ea548b1",
              "f840f8b4"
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
              1
            ],
            "sha": [
              "7e728523",
              "4b707417"
            ]
          },
          {
            "para": 2,
            "sentences": [
              2
            ],
            "sha": [
              "7238f97b"
            ]
          },
          {
            "para": 2,
            "sentences": [
              3
            ],
            "sha": [
              "8fd453b0"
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
          "id": "plum-evidence-1",
          "refs": [
            {
              "para": 1,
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
                "1066748f",
                "1c19189b",
                "571f2d01",
                "826c5f8a",
                "a2a35294",
                "3939e52f",
                "9ea548b1",
                "f840f8b4"
              ]
            },
            {
              "para": 2,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "7e728523",
                "4b707417"
              ]
            },
            {
              "para": 2,
              "sentences": [
                2
              ],
              "sha": [
                "7238f97b"
              ]
            },
            {
              "para": 2,
              "sentences": [
                3
              ],
              "sha": [
                "8fd453b0"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "plum-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "孩子們看見李樹，搶著去摘",
            "王戎今年七歲",
            "樹長在路邊"
          ],
          "answer": 0,
          "why": [
            "這張卡說出誰看見什麼，又做了什麼。",
            "七歲是王戎的年紀，沒有說到發生的事。",
            "樹在路邊是地點，沒有說到大家做了什麼。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "孩子們看見李樹，搶著去摘",
          "refs": [
            {
              "para": 2,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "7238f97b",
                "8fd453b0"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-run.webp",
            "sprites/summary-seven.webp",
            "sprites/summary-road.webp"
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
                5,
                6,
                7
              ],
              "sha": [
                "1066748f",
                "1c19189b",
                "571f2d01",
                "826c5f8a",
                "a2a35294",
                "3939e52f",
                "9ea548b1",
                "f840f8b4"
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
                1
              ],
              "sha": [
                "7e728523",
                "4b707417"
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
          "imageIndex": 1,
          "untilStep": 3
        },
        {
          "kind": "act",
          "imageIndex": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                2
              ],
              "sha": [
                "7238f97b"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                3
              ],
              "sha": [
                "8fd453b0"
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
      "strategies": [],
      "meterRevealAt": {
        "para": 2,
        "n": 4
      }
    },
    {
      "id": "plum-2",
      "act": 2,
      "title": "只有我不動",
      "goal": "看同伴跑過去",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG6H04/",
      "art": {
        "images": [
          "run.webp",
          "feet.webp",
          "tree.webp",
          "branch.webp",
          "ask.webp"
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
          3
        ],
        "actStepImages": [
          0,
          1,
          2,
          3,
          3
        ],
        "resultImage": 4
      },
      "operation": {
        "type": "observe",
        "steps": [
          "watch",
          "feet",
          "road",
          "fruit"
        ],
        "objects": [
          {
            "action": "watch",
            "label": "跑過去的同伴",
            "x": 50,
            "y": 68,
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
            "action": "feet",
            "label": "自己的雙腳",
            "x": 50,
            "y": 72,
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
            "action": "road",
            "label": "樹旁邊的路",
            "x": 45,
            "y": 70,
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
            "action": "fruit",
            "label": "滿樹的李子",
            "x": 50,
            "y": 40,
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
          }
        ],
        "prompts": [
          "看同伴跑過去",
          "低頭看看自己的腳",
          "看看李樹長在哪裡",
          "看看樹上的果子"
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
        "regions": {}
      },
      "meter": [
        {
          "state": 0,
          "level": 1
        },
        {
          "state": 0,
          "level": 1
        },
        {
          "state": 0,
          "level": 1
        },
        {
          "state": 0,
          "level": 1
        },
        {
          "state": 0,
          "level": 1
        }
      ],
      "beats": {
        "intro": [],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 2,
            "sentences": [
              4
            ],
            "sha": [
              "6c35031a"
            ]
          },
          {
            "para": 2,
            "sentences": [
              5
            ],
            "sha": [
              "801d36a8"
            ]
          },
          {
            "para": 2,
            "sentences": [
              6,
              7
            ],
            "sha": [
              "60e01db7",
              "a2685fbf"
            ]
          },
          {
            "para": 2,
            "sentences": [
              8
            ],
            "sha": [
              "e38bc437"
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
          "id": "plum-evidence-2",
          "refs": [
            {
              "para": 2,
              "sentences": [
                4
              ],
              "sha": [
                "6c35031a"
              ]
            },
            {
              "para": 2,
              "sentences": [
                5
              ],
              "sha": [
                "801d36a8"
              ]
            },
            {
              "para": 2,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "60e01db7",
                "a2685fbf"
              ]
            },
            {
              "para": 2,
              "sentences": [
                8
              ],
              "sha": [
                "e38bc437"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "plum-tasted",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "王戎嘗過李子才說苦嗎？",
          "options": [
            "沒有，是他想出來的",
            "有，他先嘗了一顆",
            "有人先告訴他"
          ],
          "answer": 0,
          "why": [
            "他站著不動，先看再想，就說出答案。",
            "他一直站著不動，沒有去摘，也沒有嘗。",
            "別人是來問他的，沒有告訴他李子苦不苦。"
          ],
          "hints": [
            "大家跑過去的時候，王戎在做什麼？",
            "他的回答裡，說到看見了哪兩件事？",
            "讀第2段，從王戎不動讀到他的回答。"
          ],
          "explanation": "王戎沒有嘗，他看見樹在路邊、果子很多，就推想李子是苦的。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                4
              ],
              "sha": [
                "6c35031a"
              ]
            },
            {
              "para": 2,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "a2685fbf",
                "e38bc437"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "plum-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "只有王戎不動，說李子是苦的",
            "有人問王戎話",
            "樹枝垂得很低"
          ],
          "answer": 0,
          "why": [
            "這張卡說出王戎的做法和他的想法。",
            "有人問話只是中間的事，沒有說王戎怎麼想。",
            "樹枝很低是看到的樣子，沒有說王戎做了什麼。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "只有王戎不動，說李子是苦的",
          "refs": [
            {
              "para": 2,
              "sentences": [
                4
              ],
              "sha": [
                "6c35031a"
              ]
            },
            {
              "para": 2,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "a2685fbf",
                "e38bc437"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-feet.webp",
            "sprites/summary-ask.webp",
            "sprites/summary-low.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "strategy",
          "id": "plum-guess",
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
              "para": 2,
              "sentences": [
                4
              ],
              "sha": [
                "6c35031a"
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
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                5
              ],
              "sha": [
                "801d36a8"
              ]
            }
          ],
          "imageIndex": 4
        },
        {
          "kind": "act",
          "imageIndex": 2,
          "untilStep": 3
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
                6,
                7
              ],
              "sha": [
                "60e01db7",
                "a2685fbf"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                8
              ],
              "sha": [
                "e38bc437"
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
      "strategies": [
        {
          "id": "plum-guess",
          "type": "predict",
          "prompt": "王戎會怎麼做？",
          "options": [
            "跟著跑過去",
            "站著不動",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 2,
            "n": 4
          },
          "refs": [
            {
              "para": 2,
              "sentences": [
                4
              ],
              "sha": [
                "6c35031a"
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 2,
        "n": 4
      }
    },
    {
      "id": "plum-3",
      "act": 3,
      "title": "他怎麼知道",
      "goal": "看同伴嘗一嘗李子",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG6H04/",
      "art": {
        "images": [
          "taste.webp",
          "sour.webp",
          "path.webp",
          "branch.webp",
          "run.webp",
          "feet.webp",
          "board0.webp",
          "board1.webp",
          "tree.webp",
          "ask.webp",
          "board2.webp"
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
          6,
          7,
          7
        ],
        "actStepImages": [
          0,
          6,
          7,
          7
        ],
        "resultImage": 1
      },
      "operation": {
        "type": "observe",
        "steps": [
          "taste",
          "road",
          "fruit"
        ],
        "objects": [
          {
            "action": "taste",
            "label": "拿著李子的同伴",
            "x": 48,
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
            "toStep": 0
          },
          {
            "action": "road",
            "label": "在路邊",
            "x": 45,
            "y": 68,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "clue-road",
            "region": "one",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "road-target",
            "label": "把物件移到這裡",
            "x": 45,
            "y": 38,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "one",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "fruit",
            "label": "果子很多",
            "x": 55,
            "y": 68,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "clue-fruit",
            "region": "two",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "fruit-target",
            "label": "把物件移到這裡",
            "x": 55,
            "y": 38,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "two",
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "看同伴嘗一嘗李子",
          "放進第一個線索",
          "放進第二個線索"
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
        "regions": {
          "one": {
            "left": 40.5,
            "right": 49.5,
            "top": 27.5,
            "bottom": 48.5
          },
          "two": {
            "left": 50.5,
            "right": 59.5,
            "top": 27.5,
            "bottom": 48.5
          }
        },
        "dropDark": true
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
        }
      ],
      "beats": {
        "intro": [],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 2,
            "sentences": [
              9,
              10
            ],
            "sha": [
              "eeb84678",
              "3e539815"
            ]
          },
          {
            "para": 3,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "fbbf7986",
              "1c33e0f9"
            ]
          },
          {
            "para": 3,
            "sentences": [
              2,
              3
            ],
            "sha": [
              "e917fb27",
              "77eb89ae"
            ]
          },
          {
            "para": 3,
            "sentences": [
              4
            ],
            "sha": [
              "d3c76d4a"
            ]
          },
          {
            "para": 3,
            "sentences": [
              5
            ],
            "sha": [
              "a8f5df24"
            ]
          },
          {
            "para": 3,
            "sentences": [
              6,
              7
            ],
            "sha": [
              "25c265b9",
              "63d063a9"
            ]
          },
          {
            "para": 3,
            "sentences": [
              8,
              9,
              10
            ],
            "sha": [
              "49a1b1e4",
              "5d3202bc",
              "0ceb8f84"
            ]
          },
          {
            "para": 3,
            "sentences": [
              11,
              12
            ],
            "sha": [
              "f328c6a5",
              "be682b79"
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
          "id": "plum-evidence-3",
          "refs": [
            {
              "para": 2,
              "sentences": [
                9,
                10
              ],
              "sha": [
                "eeb84678",
                "3e539815"
              ]
            },
            {
              "para": 3,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "fbbf7986",
                "1c33e0f9"
              ]
            },
            {
              "para": 3,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "e917fb27",
                "77eb89ae"
              ]
            },
            {
              "para": 3,
              "sentences": [
                4
              ],
              "sha": [
                "d3c76d4a"
              ]
            },
            {
              "para": 3,
              "sentences": [
                5
              ],
              "sha": [
                "a8f5df24"
              ]
            },
            {
              "para": 3,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "25c265b9",
                "63d063a9"
              ]
            },
            {
              "para": 3,
              "sentences": [
                8,
                9,
                10
              ],
              "sha": [
                "49a1b1e4",
                "5d3202bc",
                "0ceb8f84"
              ]
            },
            {
              "para": 3,
              "sentences": [
                11,
                12
              ],
              "sha": [
                "f328c6a5",
                "be682b79"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "plum-again",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "第二次「取之」是為了什麼？",
          "options": [
            "看看王戎說的對不對",
            "想把李子帶回家",
            "想把李子送給王戎"
          ],
          "answer": 0,
          "why": [
            "大家聽了王戎的話，才摘來嘗，證明他說對了。",
            "課文沒有說要把李子帶回家。",
            "課文沒有說要把李子送給王戎。"
          ],
          "hints": [
            "第一次去摘，是在王戎說話以前還是以後？",
            "摘來以後，大家發現李子是什麼味道？",
            "讀第2段最後兩句。"
          ],
          "explanation": "第一次是看見李子就去摘；第二次是聽了王戎的話，摘來嘗嘗看對不對。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                3
              ],
              "sha": [
                "8fd453b0"
              ]
            },
            {
              "para": 2,
              "sentences": [
                8,
                9,
                10
              ],
              "sha": [
                "e38bc437",
                "eeb84678",
                "3e539815"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "plum-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "嘗了以後，李子果然是苦的",
            "樹上有很多李子",
            "有人跑得很快"
          ],
          "answer": 0,
          "why": [
            "這張卡說出結果，也證明王戎說對了。",
            "李子很多是線索，沒有說到最後的結果。",
            "跑得快是前面的事，沒有說到李子的味道。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "嘗了以後，李子果然是苦的",
          "refs": [
            {
              "para": 2,
              "sentences": [
                9,
                10
              ],
              "sha": [
                "eeb84678",
                "3e539815"
              ]
            },
            {
              "para": 3,
              "sentences": [
                11,
                12
              ],
              "sha": [
                "f328c6a5",
                "be682b79"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-sour.webp",
            "sprites/summary-low.webp",
            "sprites/summary-run.webp"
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
              "para": 2,
              "sentences": [
                9,
                10
              ],
              "sha": [
                "eeb84678",
                "3e539815"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "fbbf7986",
                "1c33e0f9"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "e917fb27",
                "77eb89ae"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                4
              ],
              "sha": [
                "d3c76d4a"
              ]
            }
          ],
          "imageIndex": 4
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                5
              ],
              "sha": [
                "a8f5df24"
              ]
            }
          ],
          "imageIndex": 5
        },
        {
          "kind": "act",
          "imageIndex": 6,
          "untilStep": 2
        },
        {
          "kind": "act",
          "imageIndex": 7
        },
        {
          "kind": "strategy",
          "id": "plum-why",
          "imageIndex": 8
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "25c265b9",
                "63d063a9"
              ]
            }
          ],
          "imageIndex": 9
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                8,
                9,
                10
              ],
              "sha": [
                "49a1b1e4",
                "5d3202bc",
                "0ceb8f84"
              ]
            }
          ],
          "imageIndex": 10
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                11,
                12
              ],
              "sha": [
                "f328c6a5",
                "be682b79"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "result",
          "imageIndex": 1
        },
        {
          "kind": "question",
          "imageIndex": 1
        }
      ],
      "strategies": [
        {
          "id": "plum-why",
          "type": "causeEffect",
          "prompt": "他怎麼知道李子苦？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "路上有很多人走過，為什麼果子還在？",
          "explanation": "路邊人人摘得到，果子卻還有很多，可見李子不好吃。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "a2685fbf",
                "e38bc437"
              ]
            }
          ],
          "options": [
            {
              "label": "在路邊，果子卻還很多",
              "x": 46,
              "y": 66,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    7
                  ],
                  "sha": [
                    "a2685fbf"
                  ]
                }
              ]
            },
            {
              "label": "樹枝垂下來了",
              "x": 58,
              "y": 53,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    2
                  ],
                  "sha": [
                    "7238f97b"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "plum-4",
      "act": 4,
      "title": "看懂怎麼寫",
      "goal": "「競走」說的是誰？",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG6H04/",
      "art": {
        "images": [
          "book.webp",
          "whole.webp",
          "ask.webp",
          "sour.webp",
          "tree.webp"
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
          3,
          3
        ],
        "actStepImages": [
          1,
          1,
          3,
          3
        ],
        "resultImage": 4
      },
      "operation": {
        "type": "observe",
        "steps": [
          "who-run",
          "who-still",
          "true"
        ],
        "objects": [
          {
            "action": "who-run",
            "label": "跑向李樹的孩子",
            "x": 51,
            "y": 55,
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
            "action": "w1",
            "label": "站在路上的王戎",
            "x": 39.8,
            "y": 66,
            "width": 7,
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
            "returnOnTap": "「走」在古文裡是跑的意思"
          },
          {
            "action": "who-still",
            "label": "站在路上的王戎",
            "x": 39.8,
            "y": 66,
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
            "action": "w2",
            "label": "跑向李樹的孩子",
            "x": 51,
            "y": 55,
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
            "returnOnTap": "他們在跑，再找找看"
          },
          {
            "action": "true",
            "label": "嘗到苦味的孩子",
            "x": 45,
            "y": 56,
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
          },
          {
            "action": "w3",
            "label": "樹上的李子",
            "x": 54,
            "y": 33,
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
            "toStep": 2,
            "returnOnTap": "嘗了以後，發現王戎說對了"
          }
        ],
        "prompts": [
          "「競走」說的是誰？",
          "「不動」說的是誰？",
          "「信然」說的是什麼？"
        ],
        "focus": [
          45.5,
          45.5,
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
          "state": 2,
          "level": 3
        },
        {
          "state": 2,
          "level": 3
        },
        {
          "state": 2,
          "level": 3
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
            "para": 4,
            "sentences": [
              0,
              1,
              2
            ],
            "sha": [
              "5ecc7d17",
              "909c0a17",
              "a73cc015"
            ]
          },
          {
            "para": 4,
            "sentences": [
              3,
              4
            ],
            "sha": [
              "dcda1281",
              "a78f3ed8"
            ]
          },
          {
            "para": 4,
            "sentences": [
              5,
              6,
              7
            ],
            "sha": [
              "23041e2f",
              "bc304b11",
              "fc0bb571"
            ]
          },
          {
            "para": 4,
            "sentences": [
              8,
              9
            ],
            "sha": [
              "ece6cc06",
              "7a932654"
            ]
          },
          {
            "para": 4,
            "sentences": [
              10,
              11
            ],
            "sha": [
              "db65141d",
              "bdea323b"
            ]
          },
          {
            "para": 4,
            "sentences": [
              12,
              13
            ],
            "sha": [
              "55fd86e9",
              "14bf2b9c"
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
          "id": "plum-evidence-4",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "5ecc7d17",
                "909c0a17",
                "a73cc015"
              ]
            },
            {
              "para": 4,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "dcda1281",
                "a78f3ed8"
              ]
            },
            {
              "para": 4,
              "sentences": [
                5,
                6,
                7
              ],
              "sha": [
                "23041e2f",
                "bc304b11",
                "fc0bb571"
              ]
            },
            {
              "para": 4,
              "sentences": [
                8,
                9
              ],
              "sha": [
                "ece6cc06",
                "7a932654"
              ]
            },
            {
              "para": 4,
              "sentences": [
                10,
                11
              ],
              "sha": [
                "db65141d",
                "bdea323b"
              ]
            },
            {
              "para": 4,
              "sentences": [
                12,
                13
              ],
              "sha": [
                "55fd86e9",
                "14bf2b9c"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "plum-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "把故事排一排",
          "options": [
            "看見滿樹李子",
            "孩子們跑去摘",
            "王戎說李子一定苦",
            "嘗了果然是苦的"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "故事從大家看見路邊的李樹開始。",
            "大家一看見李子，就跑過去摘。",
            "有人問王戎為什麼不動，他說出想法。",
            "最後嘗了李子，證明他說對了。"
          ],
          "hints": [
            "先找原因：大家看見了什麼？",
            "再找經過：大家做了什麼，王戎說了什麼？",
            "最後找結果：李子是什麼味道？"
          ],
          "explanation": "原因是看見李樹；經過是大家去摘、王戎說出想法；結果是李子果然苦。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                2
              ],
              "sha": [
                "7238f97b"
              ]
            },
            {
              "para": 2,
              "sentences": [
                3
              ],
              "sha": [
                "8fd453b0"
              ]
            },
            {
              "para": 2,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "a2685fbf",
                "e38bc437"
              ]
            },
            {
              "para": 2,
              "sentences": [
                9,
                10
              ],
              "sha": [
                "eeb84678",
                "3e539815"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "plum-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "王戎會觀察，也會推理",
            "這本書很舊了",
            "文中有人說話"
          ],
          "answer": 0,
          "why": [
            "這張卡說出王戎厲害的地方，也是全文的重點。",
            "書很舊是畫面裡的樣子，不是文章的重點。",
            "有人說話是寫法，沒有說出王戎的本領。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "王戎會觀察，也會推理",
          "refs": [
            {
              "para": 4,
              "sentences": [
                2
              ],
              "sha": [
                "a73cc015"
              ]
            },
            {
              "para": 4,
              "sentences": [
                11,
                12,
                13
              ],
              "sha": [
                "bdea323b",
                "55fd86e9",
                "14bf2b9c"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-whole.webp",
            "sprites/summary-book.webp",
            "sprites/summary-ask.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "read",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "5ecc7d17",
                "909c0a17",
                "a73cc015"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "act",
          "imageIndex": 1,
          "untilStep": 1
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 4,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "dcda1281",
                "a78f3ed8"
              ]
            }
          ],
          "imageIndex": 1,
          "focus": 45.5
        },
        {
          "kind": "act",
          "imageIndex": 1,
          "untilStep": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 4,
              "sentences": [
                5,
                6,
                7
              ],
              "sha": [
                "23041e2f",
                "bc304b11",
                "fc0bb571"
              ]
            }
          ],
          "imageIndex": 1,
          "focus": 45.5
        },
        {
          "kind": "act",
          "imageIndex": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 4,
              "sentences": [
                8,
                9
              ],
              "sha": [
                "ece6cc06",
                "7a932654"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 4,
              "sentences": [
                10,
                11
              ],
              "sha": [
                "db65141d",
                "bdea323b"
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
                12,
                13
              ],
              "sha": [
                "55fd86e9",
                "14bf2b9c"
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
    }
  ]
};
