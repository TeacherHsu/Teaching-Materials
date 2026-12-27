// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG3H11",
  "version": 1,
  "title": "畫龍點睛",
  "gateTitle": "走進大畫家的故事",
  "introduction": "你是大畫家張僧繇。他是受邀來畫的，我們平常不可以在牆上亂畫。",
  "assetBase": "assets/situation/115BG3H11/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    5,
    4,
    9,
    8,
    3,
    3,
    5,
    9
  ],
  "sentenceCount": 46,
  "storySentenceCount": 46,
  "excludedUnits": [],
  "summaryLast": true,
  "speakers": {
    "1:0": "",
    "1:1": "",
    "1:2": "",
    "1:3": "",
    "1:4": "",
    "2:0": "",
    "2:1": "",
    "2:2": "",
    "2:3": "",
    "3:0": "",
    "3:1": "",
    "3:2": "",
    "3:3": "",
    "3:4": "",
    "3:5": "",
    "3:6": "",
    "3:7": "",
    "3:8": "",
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": "",
    "4:4": "小孫子",
    "4:5": "小孫子",
    "4:6": "小孫子",
    "4:7": "小孫子",
    "5:0": "",
    "5:1": "",
    "5:2": "大人",
    "6:0": "",
    "6:1": "張僧繇",
    "6:2": "張僧繇",
    "7:0": "",
    "7:1": "",
    "7:2": "",
    "7:3": "",
    "7:4": "",
    "8:0": "",
    "8:1": "",
    "8:2": "",
    "8:3": "",
    "8:4": "",
    "8:5": "",
    "8:6": "",
    "8:7": "",
    "8:8": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第1、2、4題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "",
    "character": "張僧繇",
    "context": "你用大畫家的眼睛和拿筆的手，走進這個故事。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "看畫的人有什麼反應",
    "subject": "看畫的人",
    "states": [
      "讚嘆不已",
      "嚇著了",
      "目瞪口呆"
    ],
    "faces": [
      "👏",
      "😨",
      "😮"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 3,
        "n": 8,
        "state": 0,
        "level": 1
      },
      {
        "para": 4,
        "n": 1,
        "state": 1,
        "level": 2
      },
      {
        "para": 8,
        "n": 6,
        "state": 2,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "老鷹、龍、點了眼珠的龍，三件事一次比一次神奇。說說看，哪一件最讓你驚訝？"
    ]
  ],
  "ending": {
    "title": "只剩兩條龍",
    "refs": [
      {
        "para": 8,
        "sentences": [
          8
        ],
        "sha": [
          "474cb17e"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "dragon-1",
      "act": 1,
      "title": "牆上的老鷹",
      "goal": "抬頭看看屋梁",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H11/",
      "art": {
        "images": [
          "studio.webp",
          "temple-birds.webp",
          "eagle-one.webp",
          "eagle-two.webp",
          "birds-away.webp"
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
          2,
          3,
          4
        ],
        "actStepImages": [
          1,
          1,
          2,
          3,
          4
        ],
        "resultImage": 4
      },
      "operation": {
        "type": "observe",
        "steps": [
          "birds",
          "eagle1",
          "eagle2",
          "react"
        ],
        "objects": [
          {
            "action": "birds",
            "label": "屋梁上的野鳥",
            "x": 50,
            "y": 17,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "viewMotion": "lookUp",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "eagle1",
            "label": "畫第一隻老鷹",
            "x": 42,
            "y": 48,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush-hand",
            "path": [
              [
                42,
                48
              ],
              [
                39,
                60
              ],
              [
                36,
                72
              ]
            ],
            "tolerance": 6,
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "eagle2",
            "label": "畫第二隻老鷹",
            "x": 63.5,
            "y": 47,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush-hand",
            "path": [
              [
                63.5,
                47
              ],
              [
                61,
                60
              ],
              [
                58,
                72
              ]
            ],
            "tolerance": 6,
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "react",
            "label": "屋梁上的野鳥",
            "x": 50,
            "y": 17,
            "width": 12,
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
          "抬頭看看屋梁",
          "沿線畫第一隻老鷹",
          "沿線畫第二隻老鷹",
          "看看野鳥怎麼了"
        ],
        "focus": [
          50,
          41,
          61,
          50,
          41
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {},
        "tracePrompt": "沿著線慢慢畫"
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
              4
            ],
            "sha": [
              "7594233a",
              "f6bbcd6e",
              "1ea54671",
              "89b444a8",
              "949c8d7d"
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
              "21dfde12",
              "61b48598"
            ]
          },
          {
            "para": 2,
            "sentences": [
              2,
              3
            ],
            "sha": [
              "d0905ded",
              "d65d459c"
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
          "id": "dragon-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "7594233a",
                "f6bbcd6e",
                "1ea54671",
                "89b444a8",
                "949c8d7d"
              ]
            },
            {
              "para": 2,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "21dfde12",
                "61b48598"
              ]
            },
            {
              "para": 2,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "d0905ded",
                "d65d459c"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "dragon-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "張僧繇畫的老鷹嚇走了野鳥",
            "屋梁上有野鳥"
          ],
          "answer": 0,
          "why": [
            "這張卡說出誰做了什麼，還有結果。",
            "野鳥停在屋梁上是一開始的麻煩，沒有說到後來。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "張僧繇畫的老鷹嚇走了野鳥",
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
                "21dfde12",
                "61b48598",
                "d0905ded",
                "d65d459c"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-eagles.webp",
            "sprites/summary-birds.webp"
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
                4
              ],
              "sha": [
                "7594233a",
                "f6bbcd6e",
                "1ea54671",
                "89b444a8",
                "949c8d7d"
              ]
            }
          ],
          "imageIndex": 0,
          "hideOperations": true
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
              "para": 2,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "21dfde12",
                "61b48598"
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
                2,
                3
              ],
              "sha": [
                "d0905ded",
                "d65d459c"
              ]
            }
          ],
          "imageIndex": 4
        },
        {
          "kind": "strategy",
          "id": "dragon-cause",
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
          "id": "dragon-cause",
          "type": "causeEffect",
          "prompt": "野鳥為什麼不敢來？",
          "focus": 45,
          "answer": [
            0
          ],
          "hint": "野鳥看到牆上有什麼？",
          "explanation": "老鷹畫得很像真的，野鳥以為是真的老鷹，就不敢靠近。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "d0905ded",
                "d65d459c"
              ]
            }
          ],
          "options": [
            {
              "label": "以為老鷹是真的",
              "x": 42,
              "y": 58,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    2,
                    3
                  ],
                  "sha": [
                    "d0905ded",
                    "d65d459c"
                  ]
                }
              ]
            },
            {
              "label": "屋梁太高了",
              "x": 51,
              "y": 24,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    0
                  ],
                  "sha": [
                    "21dfde12"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 3,
        "n": 8
      }
    },
    {
      "id": "dragon-2",
      "act": 2,
      "title": "牆上的四條龍",
      "goal": "拿起畫筆",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H11/",
      "art": {
        "images": [
          "wall-empty.webp",
          "dragons.webp",
          "dragons-crowd.webp"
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
          0,
          1,
          2
        ],
        "actStepImages": [
          0,
          0,
          1,
          2
        ],
        "resultImage": 2
      },
      "operation": {
        "type": "observe",
        "steps": [
          "take",
          "draw",
          "back"
        ],
        "objects": [
          {
            "action": "take",
            "label": "拿起畫筆",
            "x": 50,
            "y": 84,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "draw",
            "label": "畫出龍的身體",
            "x": 45,
            "y": 42,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush-hand",
            "path": [
              [
                45,
                42
              ],
              [
                54,
                49
              ],
              [
                46,
                58
              ],
              [
                54,
                68
              ]
            ],
            "tolerance": 6,
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "back",
            "label": "牆上的四條龍",
            "x": 50,
            "y": 46,
            "width": 15,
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
          "拿起畫筆",
          "沿線畫出龍的身體",
          "退後看看四條龍"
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
        "regions": {},
        "tracePrompt": "沿著線慢慢畫"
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
        }
      ],
      "beats": {
        "intro": [
          {
            "para": 3,
            "sentences": [
              0,
              1,
              2,
              3
            ],
            "sha": [
              "2311d7b2",
              "b289f74d",
              "85ab2baa",
              "ccd1801a"
            ]
          }
        ],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 3,
            "sentences": [
              4,
              5,
              6
            ],
            "sha": [
              "86f92b0d",
              "e9dfd9c7",
              "22b2febe"
            ]
          },
          {
            "para": 3,
            "sentences": [
              7,
              8
            ],
            "sha": [
              "2a6b668c",
              "156490e5"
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
          "id": "dragon-evidence-2",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "2311d7b2",
                "b289f74d",
                "85ab2baa",
                "ccd1801a"
              ]
            },
            {
              "para": 3,
              "sentences": [
                4,
                5,
                6
              ],
              "sha": [
                "86f92b0d",
                "e9dfd9c7",
                "22b2febe"
              ]
            },
            {
              "para": 3,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "2a6b668c",
                "156490e5"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "dragon-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他畫了四條龍，大家都讚嘆",
            "他拿著畫筆"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他畫了什麼，還有大家的反應。",
            "拿畫筆是小動作，沒有說到他畫了什麼。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他畫了四條龍，大家都讚嘆",
          "refs": [
            {
              "para": 3,
              "sentences": [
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
                "b289f74d",
                "85ab2baa",
                "ccd1801a",
                "86f92b0d",
                "e9dfd9c7",
                "22b2febe",
                "2a6b668c",
                "156490e5"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-four.webp",
            "sprites/summary-hold.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "intro",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "2311d7b2",
                "b289f74d",
                "85ab2baa",
                "ccd1801a"
              ]
            }
          ],
          "imageIndex": 0,
          "hideOperations": true
        },
        {
          "kind": "act",
          "imageIndex": 0,
          "untilStep": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                4,
                5,
                6
              ],
              "sha": [
                "86f92b0d",
                "e9dfd9c7",
                "22b2febe"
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
              "para": 3,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "2a6b668c",
                "156490e5"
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
        "n": 8
      }
    },
    {
      "id": "dragon-3",
      "act": 3,
      "title": "少了什麼",
      "goal": "看看老奶奶和孫子",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H11/",
      "art": {
        "images": [
          "grandma.webp",
          "dragon-close.webp",
          "kid-point.webp",
          "adults.webp"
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
        "resultImage": 3
      },
      "operation": {
        "type": "observe",
        "steps": [
          "look",
          "find",
          "adults"
        ],
        "objects": [
          {
            "action": "look",
            "label": "老奶奶和孫子",
            "x": 46,
            "y": 60,
            "width": 14,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "viewMotion": "approach",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "find",
            "label": "龍的眼睛",
            "x": 57,
            "y": 38.5,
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
            "action": "hair",
            "label": "龍的毛髮",
            "x": 46.2,
            "y": 21,
            "width": 7,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "returnOnTap": "這裡畫好了，再找找看",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "claw",
            "label": "龍的爪子",
            "x": 55,
            "y": 79,
            "width": 7,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "returnOnTap": "這裡畫好了，再找找看",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "adults",
            "label": "圍過來的大人",
            "x": 49,
            "y": 40,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "viewMotion": "approach",
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "看看老奶奶和孫子",
          "找找龍少畫了哪裡",
          "看看圍過來的大人"
        ],
        "focus": [
          46,
          52,
          46,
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
              "12ce73e4",
              "da2b07fd",
              "45d40081"
            ]
          },
          {
            "para": 4,
            "sentences": [
              3,
              4,
              5,
              6,
              7
            ],
            "sha": [
              "c1aa8009",
              "4d10bfb4",
              "f7a8407f",
              "f23cb138",
              "9caa4aa4"
            ]
          },
          {
            "para": 5,
            "sentences": [
              0,
              1,
              2
            ],
            "sha": [
              "f38c026e",
              "cb1ab8e5",
              "2c4b0aaf"
            ]
          },
          {
            "para": 6,
            "sentences": [
              0,
              1,
              2
            ],
            "sha": [
              "66c5fa07",
              "0596b761",
              "39322cd3"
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
          "id": "dragon-evidence-3",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "12ce73e4",
                "da2b07fd",
                "45d40081"
              ]
            },
            {
              "para": 4,
              "sentences": [
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "c1aa8009",
                "4d10bfb4",
                "f7a8407f",
                "f23cb138",
                "9caa4aa4"
              ]
            },
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "f38c026e",
                "cb1ab8e5",
                "2c4b0aaf"
              ]
            },
            {
              "para": 6,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "66c5fa07",
                "0596b761",
                "39322cd3"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "dragon-why",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "他為什麼不畫龍的眼珠子？",
          "options": [
            "畫了龍會飛走",
            "他忘記畫了",
            "墨汁用完了"
          ],
          "answer": 0,
          "why": [
            "他對大人說，一畫上眼珠，龍就會飛走。",
            "他知道沒有畫，還說出原因，不是忘記。",
            "課文沒有說墨汁用完，他後來還拿筆畫了。"
          ],
          "hints": [
            "大人們問了畫家什麼？",
            "畫家怎麼回答？",
            "讀第6段，找出畫上眼珠以後會怎樣。"
          ],
          "explanation": "他對大人說，一畫上眼珠，龍就會飛走。",
          "refs": [
            {
              "para": 5,
              "sentences": [
                2
              ],
              "sha": [
                "2c4b0aaf"
              ]
            },
            {
              "para": 6,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "66c5fa07",
                "0596b761",
                "39322cd3"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "dragon-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他說畫上眼珠，龍就會飛走",
            "老奶奶拉著孫子的手"
          ],
          "answer": 0,
          "why": [
            "這張卡說出畫家不畫眼珠的原因，也是後面故事的關鍵。",
            "老奶奶拉著孫子是被嚇到時的動作，不是最重要的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他說畫上眼珠，龍就會飛走",
          "refs": [
            {
              "para": 4,
              "sentences": [
                5
              ],
              "sha": [
                "f7a8407f"
              ]
            },
            {
              "para": 5,
              "sentences": [
                2
              ],
              "sha": [
                "2c4b0aaf"
              ]
            },
            {
              "para": 6,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "66c5fa07",
                "0596b761",
                "39322cd3"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-say.webp",
            "sprites/summary-hands.webp"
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
              "para": 4,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "12ce73e4",
                "da2b07fd",
                "45d40081"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "dragon-emotion",
          "imageIndex": 0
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
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "c1aa8009",
                "4d10bfb4",
                "f7a8407f",
                "f23cb138",
                "9caa4aa4"
              ]
            }
          ],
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
              "para": 5,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "f38c026e",
                "cb1ab8e5",
                "2c4b0aaf"
              ]
            },
            {
              "para": 6,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "66c5fa07",
                "0596b761",
                "39322cd3"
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
          "id": "dragon-emotion",
          "type": "emotionClue",
          "prompt": "誰被畫嚇著了？",
          "focus": 46,
          "answer": [
            0
          ],
          "hint": "誰拉著別人的手就要跑？",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "12ce73e4",
                "da2b07fd",
                "45d40081"
              ]
            }
          ],
          "options": [
            {
              "label": "老奶奶",
              "x": 50.5,
              "y": 54,
              "states": [
                1
              ],
              "refs": [
                {
                  "para": 4,
                  "sentences": [
                    0,
                    1,
                    2
                  ],
                  "sha": [
                    "12ce73e4",
                    "da2b07fd",
                    "45d40081"
                  ]
                }
              ]
            },
            {
              "label": "小孫子",
              "x": 41.5,
              "y": 66,
              "refs": [
                {
                  "para": 4,
                  "sentences": [
                    2
                  ],
                  "sha": [
                    "45d40081"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "dragon-4",
      "act": 4,
      "title": "點上眼珠",
      "goal": "拿筆沾墨",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H11/",
      "art": {
        "images": [
          "argue.webp",
          "heads-close.webp",
          "dragons.webp",
          "sky-dark.webp",
          "fly.webp",
          "stunned.webp",
          "two-left.webp"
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
          2,
          1,
          1,
          2,
          4,
          4
        ],
        "actStepImages": [
          2,
          1,
          1,
          2,
          4,
          4
        ],
        "resultImage": 6,
        "stepOverlays": [
          {
            "sprite": "pupil",
            "x": 29.079,
            "y": 37.6,
            "width": 3.243,
            "height": 7.6,
            "fromStep": 2,
            "toStep": 5,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "pupil",
            "x": 68.279,
            "y": 37.6,
            "width": 3.243,
            "height": 7.6,
            "fromStep": 3,
            "toStep": 5,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "pupil",
            "x": 43.866,
            "y": 43.7,
            "width": 0.768,
            "height": 1.8,
            "fromStep": 2,
            "toStep": 5,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "pupil",
            "x": 55.716,
            "y": 43.7,
            "width": 0.768,
            "height": 1.8,
            "fromStep": 3,
            "toStep": 5,
            "imageIndices": [
              2
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "dip",
          "dot1",
          "dot2",
          "sky",
          "flyaway"
        ],
        "objects": [
          {
            "action": "dip",
            "label": "拿筆沾墨",
            "x": 55,
            "y": 84,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush-hand",
            "region": "ink",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "ink",
            "label": "墨碟",
            "x": 45,
            "y": 86,
            "width": 7,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": false,
            "sprite": "ink",
            "target": true,
            "region": "ink",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "dot1",
            "label": "點金龍的眼珠",
            "x": 33,
            "y": 76,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush-hand",
            "region": "gold",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "dot1-target",
            "label": "把物件移到這裡",
            "x": 30.7,
            "y": 41.4,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "gold",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "dot2",
            "label": "點綠龍的眼珠",
            "x": 72,
            "y": 76,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush-hand",
            "region": "green",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "dot2-target",
            "label": "把物件移到這裡",
            "x": 69.9,
            "y": 41.4,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "green",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "sky",
            "label": "天空",
            "x": 50,
            "y": 15,
            "width": 10,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "viewMotion": "lookUp",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "flyaway",
            "label": "兩條龍",
            "x": 50,
            "y": 34,
            "width": 18,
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
          "拿筆沾墨",
          "幫金龍點上眼珠",
          "幫綠龍點上眼珠",
          "看看天空",
          "看看兩條龍"
        ],
        "focus": [
          50,
          31,
          69.5,
          50,
          50,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {
          "ink": {
            "left": 41,
            "right": 49,
            "top": 77,
            "bottom": 95
          },
          "gold": {
            "left": 25,
            "right": 36,
            "top": 32,
            "bottom": 50
          },
          "green": {
            "left": 64,
            "right": 75,
            "top": 32,
            "bottom": 50
          }
        }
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
        "intro": [
          {
            "para": 7,
            "sentences": [
              0,
              1,
              2
            ],
            "sha": [
              "48b89e15",
              "5f134aef",
              "fb17cb69"
            ]
          }
        ],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 7,
            "sentences": [
              3,
              4
            ],
            "sha": [
              "17b681fe",
              "55a5e495"
            ]
          },
          {
            "para": 8,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "7441419e",
              "4efa13a5"
            ]
          },
          {
            "para": 8,
            "sentences": [
              2,
              3,
              4,
              5
            ],
            "sha": [
              "9d4628cb",
              "a1d19044",
              "2104281a",
              "89c0e39b"
            ]
          },
          {
            "para": 8,
            "sentences": [
              6,
              7
            ],
            "sha": [
              "0883b06c",
              "d38d349e"
            ]
          },
          {
            "para": 8,
            "sentences": [
              8
            ],
            "sha": [
              "474cb17e"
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
          "id": "dragon-evidence-4",
          "refs": [
            {
              "para": 7,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "48b89e15",
                "5f134aef",
                "fb17cb69"
              ]
            },
            {
              "para": 7,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "17b681fe",
                "55a5e495"
              ]
            },
            {
              "para": 8,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "7441419e",
                "4efa13a5"
              ]
            },
            {
              "para": 8,
              "sentences": [
                2,
                3,
                4,
                5
              ],
              "sha": [
                "9d4628cb",
                "a1d19044",
                "2104281a",
                "89c0e39b"
              ]
            },
            {
              "para": 8,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "0883b06c",
                "d38d349e"
              ]
            },
            {
              "para": 8,
              "sentences": [
                8
              ],
              "sha": [
                "474cb17e"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "dragon-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "畫好四條龍",
            "大家為了眼珠吵起來",
            "點上兩條龍的眼珠",
            "兩條龍飛走了"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "要先有龍，大家才會發現少了眼珠。",
            "吵鬧聲越來越大，他才拿起畫筆。",
            "點上眼珠以後，龍才飛走。",
            "這是最後的結果。"
          ],
          "hints": [
            "先找最早和最後發生的事。",
            "大家先吵起來，還是他先點眼珠？",
            "按畫龍、吵鬧、點眼珠、飛走排一排。"
          ],
          "explanation": "先畫好四條龍，大家為眼珠吵起來，他點上眼珠，兩條龍就飛走了。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                6
              ],
              "sha": [
                "22b2febe"
              ]
            },
            {
              "para": 7,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "fb17cb69",
                "17b681fe",
                "55a5e495"
              ]
            },
            {
              "para": 8,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "9d4628cb",
                "a1d19044"
              ]
            }
          ],
          "shuffleOptions": true,
          "initialOrder": [
            2,
            0,
            3,
            1
          ],
          "lockOrderSelections": true
        },
        {
          "id": "dragon-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他點上眼珠，兩條龍飛走了",
            "天空有烏雲"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他做了什麼，還有神奇的結果。",
            "烏雲是龍飛走時的天氣，不是最重要的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他點上眼珠，兩條龍飛走了",
          "refs": [
            {
              "para": 7,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "17b681fe",
                "55a5e495"
              ]
            },
            {
              "para": 8,
              "sentences": [
                2,
                3,
                4,
                5
              ],
              "sha": [
                "9d4628cb",
                "a1d19044",
                "2104281a",
                "89c0e39b"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-flyaway.webp",
            "sprites/summary-clouds.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "intro",
          "refs": [
            {
              "para": 7,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "48b89e15",
                "5f134aef",
                "fb17cb69"
              ]
            }
          ],
          "imageIndex": 0,
          "hideOperations": true
        },
        {
          "kind": "strategy",
          "id": "dragon-predict",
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
              "para": 7,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "17b681fe",
                "55a5e495"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "act",
          "imageIndex": 2,
          "untilStep": 4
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
                "7441419e",
                "4efa13a5"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "act",
          "imageIndex": 4
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 8,
              "sentences": [
                2,
                3,
                4,
                5
              ],
              "sha": [
                "9d4628cb",
                "a1d19044",
                "2104281a",
                "89c0e39b"
              ]
            }
          ],
          "imageIndex": 4
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 8,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "0883b06c",
                "d38d349e"
              ]
            }
          ],
          "imageIndex": 5
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 8,
              "sentences": [
                8
              ],
              "sha": [
                "474cb17e"
              ]
            }
          ],
          "imageIndex": 6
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
          "id": "dragon-predict",
          "type": "predict",
          "prompt": "你相信龍會飛走嗎？",
          "options": [
            "相信",
            "不相信",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 8,
            "n": 3
          },
          "refs": [
            {
              "para": 7,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "48b89e15",
                "5f134aef"
              ]
            },
            {
              "para": 8,
              "sentences": [
                3
              ],
              "sha": [
                "a1d19044"
              ]
            }
          ]
        }
      ]
    }
  ]
};
