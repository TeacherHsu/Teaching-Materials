// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG2H10",
  "version": 1,
  "title": "醜小鴨",
  "gateTitle": "走進醜小鴨",
  "introduction": "你是小鴨身邊的旅伴。陪他去找朋友，陪他等到春天。",
  "assetBase": "assets/situation/115BG2H10/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    6,
    9,
    7,
    6
  ],
  "sentenceCount": 28,
  "storySentenceCount": 28,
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
    "2:5": "",
    "2:6": "",
    "2:7": "",
    "2:8": "",
    "3:0": "",
    "3:1": "",
    "3:2": "",
    "3:3": "",
    "3:4": "",
    "3:5": "",
    "3:6": "",
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": "",
    "4:4": "",
    "4:5": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第2、4、5、6題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "旅伴",
    "context": "你走在小鴨身邊，陪著他。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "小鴨的心情",
    "subject": "小鴨",
    "states": [
      "孤單",
      "好想好想一起飛"
    ],
    "faces": [
      "😢",
      "🥺"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 3,
        "n": 3,
        "state": 0,
        "level": 3
      },
      {
        "para": 3,
        "n": 6,
        "state": 1,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "如果你走在他身邊，你想對他說什麼？"
    ]
  ],
  "ending": {
    "title": "找到同伴了",
    "refs": [
      {
        "para": 4,
        "sentences": [
          3,
          4,
          5
        ],
        "sha": [
          "ea55429a",
          "bbe3b056",
          "d1fc4b90"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "duck-1",
      "act": 1,
      "title": "池塘邊",
      "goal": "看鴨媽媽帶小鴨",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H10/",
      "art": {
        "images": [
          "pond.webp",
          "alone.webp",
          "lane.webp",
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
          0,
          0,
          2,
          3
        ],
        "actStepImages": [
          0,
          0,
          2,
          3
        ],
        "resultImage": 3
      },
      "operation": {
        "type": "observe",
        "steps": [
          "mother",
          "big",
          "walk"
        ],
        "objects": [
          {
            "action": "mother",
            "label": "鴨媽媽",
            "x": 49.5,
            "y": 42,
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
            "toStep": 0
          },
          {
            "action": "big",
            "label": "特別大的小鴨",
            "x": 50.2,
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
            "toStep": 1
          },
          {
            "action": "walk",
            "label": "小鴨",
            "x": 45.5,
            "y": 76,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "duck",
            "path": [
              [
                45.5,
                76
              ],
              [
                48,
                62
              ],
              [
                53,
                54
              ]
            ],
            "drawPath": [
              [
                45.5,
                76
              ],
              [
                45.74,
                73.25
              ],
              [
                46.06,
                70.67
              ],
              [
                46.44,
                68.25
              ],
              [
                46.89,
                66
              ],
              [
                47.41,
                63.92
              ],
              [
                48,
                62
              ],
              [
                48.66,
                60.25
              ],
              [
                49.39,
                58.67
              ],
              [
                50.19,
                57.25
              ],
              [
                51.06,
                56
              ],
              [
                51.99,
                54.92
              ],
              [
                53,
                54
              ]
            ],
            "tolerance": 6,
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "看鴨媽媽帶小鴨",
          "找出特別大的小鴨",
          "陪他往前走"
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
        "traceDark": true,
        "tracePrompt": "陪他慢慢走"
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
            "para": 1,
            "sentences": [
              0
            ],
            "sha": [
              "e3e9d446"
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
              1,
              2
            ],
            "sha": [
              "e0652e9b",
              "882f29ce"
            ]
          },
          {
            "para": 1,
            "sentences": [
              3,
              4
            ],
            "sha": [
              "af6ded82",
              "94051536"
            ]
          },
          {
            "para": 1,
            "sentences": [
              5
            ],
            "sha": [
              "04164b45"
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
          "id": "duck-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0
              ],
              "sha": [
                "e3e9d446"
              ]
            },
            {
              "para": 1,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "e0652e9b",
                "882f29ce"
              ]
            },
            {
              "para": 1,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "af6ded82",
                "94051536"
              ]
            },
            {
              "para": 1,
              "sentences": [
                5
              ],
              "sha": [
                "04164b45"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "duck-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "沒有人陪他，他自己去找朋友",
            "鴨媽媽走在前面"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他遇到什麼事、決定做什麼。",
            "這張卡只說鴨媽媽，沒有說小鴨要做的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "沒有人陪他，他自己去找朋友",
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
                "e3e9d446",
                "e0652e9b",
                "882f29ce",
                "af6ded82",
                "94051536",
                "04164b45"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-go.webp",
            "sprites/summary-mother.webp"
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
                "e3e9d446"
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
              "para": 1,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "e0652e9b",
                "882f29ce"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 1,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "af6ded82",
                "94051536"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "act",
          "imageIndex": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 1,
              "sentences": [
                5
              ],
              "sha": [
                "04164b45"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "strategy",
          "id": "duck-why",
          "imageIndex": 1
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
          "id": "duck-why",
          "type": "causeEffect",
          "prompt": "他為什麼去找朋友？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "別的小鴨在一起，他身邊有誰呢？",
          "explanation": "沒有人陪他游泳、走路，他只好自己去找朋友。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "af6ded82",
                "94051536",
                "04164b45"
              ]
            }
          ],
          "options": [
            {
              "label": "沒有人陪他",
              "x": 50,
              "y": 62,
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    3,
                    4
                  ],
                  "sha": [
                    "af6ded82",
                    "94051536"
                  ]
                }
              ]
            },
            {
              "label": "池塘沒有水",
              "x": 55,
              "y": 43,
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    3
                  ],
                  "sha": [
                    "af6ded82"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 3,
        "n": 3
      }
    },
    {
      "id": "duck-2",
      "act": 2,
      "title": "找朋友",
      "goal": "陪他走一段路",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H10/",
      "art": {
        "images": [
          "lane.webp",
          "dog.webp",
          "farmer.webp",
          "door.webp",
          "inside.webp"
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
          4
        ],
        "actStepImages": [
          0,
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
          "walk2",
          "dog",
          "farmer",
          "door"
        ],
        "objects": [
          {
            "action": "walk2",
            "label": "小鴨",
            "x": 45.5,
            "y": 76,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "duck",
            "path": [
              [
                45.5,
                76
              ],
              [
                48,
                62
              ],
              [
                53,
                54
              ]
            ],
            "drawPath": [
              [
                45.5,
                76
              ],
              [
                45.74,
                73.25
              ],
              [
                46.06,
                70.67
              ],
              [
                46.44,
                68.25
              ],
              [
                46.89,
                66
              ],
              [
                47.41,
                63.92
              ],
              [
                48,
                62
              ],
              [
                48.66,
                60.25
              ],
              [
                49.39,
                58.67
              ],
              [
                50.19,
                57.25
              ],
              [
                51.06,
                56
              ],
              [
                51.99,
                54.92
              ],
              [
                53,
                54
              ]
            ],
            "tolerance": 6,
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "dog",
            "label": "大狼狗",
            "x": 50,
            "y": 48,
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
          },
          {
            "action": "farmer",
            "label": "老農夫",
            "x": 50.5,
            "y": 62,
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
          },
          {
            "action": "door",
            "label": "農舍的門",
            "x": 49.5,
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
            "fromStep": 3,
            "toStep": 3,
            "viewMotion": "approach"
          }
        ],
        "prompts": [
          "陪他走一段路",
          "看狼狗聞一聞",
          "看老農夫抱起他",
          "陪他走進農舍"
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
        "regions": {},
        "traceDark": true,
        "tracePrompt": "陪他慢慢走"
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
        "intro": [],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 2,
            "sentences": [
              0,
              1,
              2
            ],
            "sha": [
              "885890eb",
              "daf3d4c5",
              "95883797"
            ]
          },
          {
            "para": 2,
            "sentences": [
              3,
              4,
              5
            ],
            "sha": [
              "885890eb",
              "e2ae86e7",
              "8ff2cd05"
            ]
          },
          {
            "para": 2,
            "sentences": [
              6,
              7,
              8
            ],
            "sha": [
              "b6a62708",
              "a3fb4b66",
              "c5d21096"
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
          "id": "duck-evidence-2",
          "refs": [
            {
              "para": 2,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "885890eb",
                "daf3d4c5",
                "95883797"
              ]
            },
            {
              "para": 2,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "885890eb",
                "e2ae86e7",
                "8ff2cd05"
              ]
            },
            {
              "para": 2,
              "sentences": [
                6,
                7,
                8
              ],
              "sha": [
                "b6a62708",
                "a3fb4b66",
                "c5d21096"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "duck-friend",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "他在農舍找到朋友了嗎？",
          "options": [
            "沒有，母雞和黑貓都說他不好",
            "有，母雞陪他玩",
            "有，黑貓陪他睡覺"
          ],
          "answer": 0,
          "why": [
            "母雞笑他，黑貓說他會惹麻煩，他還是沒有朋友。",
            "母雞沒有陪他玩，還笑他不會生蛋。",
            "課文裡的黑貓沒有陪他，還說他不好。"
          ],
          "hints": [
            "先找出母雞和黑貓說了什麼。",
            "聽到這些話，他會覺得有朋友嗎？",
            "讀第2段最後三句。"
          ],
          "explanation": "農夫收留他，可是母雞和黑貓都說他不好，他還沒有找到朋友。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                5,
                6,
                7,
                8
              ],
              "sha": [
                "8ff2cd05",
                "b6a62708",
                "a3fb4b66",
                "c5d21096"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "duck-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "農夫收留他，母雞卻笑他",
            "狼狗聞了一下"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他遇到誰、發生什麼事。",
            "這張卡只說狼狗的一個動作，不是最重要的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "農夫收留他，母雞卻笑他",
          "refs": [
            {
              "para": 2,
              "sentences": [
                2,
                3,
                4,
                5,
                6,
                7,
                8
              ],
              "sha": [
                "95883797",
                "885890eb",
                "e2ae86e7",
                "8ff2cd05",
                "b6a62708",
                "a3fb4b66",
                "c5d21096"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-farm.webp",
            "sprites/summary-dog.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "act",
          "imageIndex": 0,
          "untilStep": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "885890eb",
                "daf3d4c5",
                "95883797"
              ]
            }
          ],
          "imageIndex": 1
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
              "para": 2,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "885890eb",
                "e2ae86e7",
                "8ff2cd05"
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
              "para": 2,
              "sentences": [
                6,
                7,
                8
              ],
              "sha": [
                "b6a62708",
                "a3fb4b66",
                "c5d21096"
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
        "para": 3,
        "n": 3
      }
    },
    {
      "id": "duck-3",
      "act": 3,
      "title": "下雪了",
      "goal": "陪他躲進蘆葦裡",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H10/",
      "art": {
        "images": [
          "snowduck.webp",
          "snow.webp",
          "hide0.webp",
          "curtain.webp",
          "swans.webp",
          "hide.webp"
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
          3,
          4,
          4
        ],
        "actStepImages": [
          1,
          3,
          4,
          4
        ],
        "resultImage": 4
      },
      "operation": {
        "type": "observe",
        "steps": [
          "hide",
          "reeds",
          "swans"
        ],
        "objects": [
          {
            "action": "hide",
            "label": "小鴨",
            "x": 50,
            "y": 83,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "duck-cold",
            "region": "nest",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "hide-target",
            "label": "把物件移到這裡",
            "x": 49.5,
            "y": 60,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "nest",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "reeds",
            "label": "蘆葦",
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
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "swans",
            "label": "天上的天鵝",
            "x": 49.3,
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
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "陪他躲進蘆葦裡",
          "輕輕撥開蘆葦",
          "抬頭看看天鵝"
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
          "nest": {
            "left": 45,
            "right": 54,
            "top": 49,
            "bottom": 71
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
          "level": 3
        },
        {
          "state": 0,
          "level": 3
        },
        {
          "state": 0,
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
              0
            ],
            "sha": [
              "da768b2d"
            ]
          },
          {
            "para": 3,
            "sentences": [
              1,
              2
            ],
            "sha": [
              "064020ac",
              "c556940e"
            ]
          },
          {
            "para": 3,
            "sentences": [
              3
            ],
            "sha": [
              "97da4134"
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
              "4defeffe",
              "facfac94",
              "4ebf9289"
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
          "id": "duck-evidence-3",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0
              ],
              "sha": [
                "da768b2d"
              ]
            },
            {
              "para": 3,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "064020ac",
                "c556940e"
              ]
            },
            {
              "para": 3,
              "sentences": [
                3
              ],
              "sha": [
                "97da4134"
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
                "4defeffe",
                "facfac94",
                "4ebf9289"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "duck-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他孤單的看天鵝，也想一起飛",
            "雪花落下"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他的心情和他的願望。",
            "這張卡只說天氣，沒有說小鴨怎麼了。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他孤單的看天鵝，也想一起飛",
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
                6
              ],
              "sha": [
                "da768b2d",
                "064020ac",
                "c556940e",
                "97da4134",
                "4defeffe",
                "facfac94",
                "4ebf9289"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-look.webp",
            "sprites/summary-snow.webp"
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
                0
              ],
              "sha": [
                "da768b2d"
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
              "para": 3,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "064020ac",
                "c556940e"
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
                3
              ],
              "sha": [
                "97da4134"
              ]
            }
          ],
          "imageIndex": 5
        },
        {
          "kind": "strategy",
          "id": "duck-tear",
          "imageIndex": 5
        },
        {
          "kind": "act",
          "imageIndex": 3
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
                "4defeffe",
                "facfac94",
                "4ebf9289"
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
          "id": "duck-tear",
          "type": "emotionClue",
          "prompt": "哪裡看出他很孤單？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "看看他的臉，哪裡和平常不一樣？",
          "refs": [
            {
              "para": 3,
              "sentences": [
                3
              ],
              "sha": [
                "97da4134"
              ]
            }
          ],
          "options": [
            {
              "label": "臉上的眼淚",
              "x": 51.4,
              "y": 55,
              "states": [
                0
              ],
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    3
                  ],
                  "sha": [
                    "97da4134"
                  ]
                }
              ]
            },
            {
              "label": "蘆葦上的雪",
              "x": 50,
              "y": 28,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    0
                  ],
                  "sha": [
                    "da768b2d"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 3,
        "n": 3
      }
    },
    {
      "id": "duck-4",
      "act": 4,
      "title": "春天來了",
      "goal": "看看綠色的蘆葦",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H10/",
      "art": {
        "images": [
          "spring.webp",
          "out.webp",
          "shake.webp",
          "friends.webp",
          "fly.webp"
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
          3,
          3,
          4
        ],
        "actStepImages": [
          0,
          1,
          3,
          3,
          4
        ],
        "resultImage": 4
      },
      "operation": {
        "type": "observe",
        "steps": [
          "come",
          "shake",
          "meet",
          "fly"
        ],
        "objects": [
          {
            "action": "come",
            "label": "綠色的蘆葦",
            "x": 50,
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
            "toStep": 0
          },
          {
            "action": "shake",
            "label": "雪白的羽毛",
            "x": 48,
            "y": 58,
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
            "action": "meet",
            "label": "雪白的同伴",
            "x": 50,
            "y": 51,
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
            "action": "fly",
            "label": "他和同伴",
            "x": 49.5,
            "y": 75,
            "width": 8,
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
          "看看綠色的蘆葦",
          "看他抖抖羽毛",
          "看同伴迎接他",
          "目送他們飛起來"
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
            "para": 4,
            "sentences": [
              0
            ],
            "sha": [
              "e02d6003"
            ]
          },
          {
            "para": 4,
            "sentences": [
              1,
              2
            ],
            "sha": [
              "f68945cc",
              "95082b6f"
            ]
          },
          {
            "para": 4,
            "sentences": [
              3,
              4
            ],
            "sha": [
              "ea55429a",
              "bbe3b056"
            ]
          },
          {
            "para": 4,
            "sentences": [
              5
            ],
            "sha": [
              "d1fc4b90"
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
          "id": "duck-evidence-4",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0
              ],
              "sha": [
                "e02d6003"
              ]
            },
            {
              "para": 4,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "f68945cc",
                "95082b6f"
              ]
            },
            {
              "para": 4,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "ea55429a",
                "bbe3b056"
              ]
            },
            {
              "para": 4,
              "sentences": [
                5
              ],
              "sha": [
                "d1fc4b90"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "duck-same",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "他長大後和誰長得一樣？",
          "options": [
            "天鵝",
            "母雞",
            "大狼狗"
          ],
          "answer": 0,
          "why": [
            "他有雪白的羽毛，和天上飛的天鵝一樣。",
            "母雞住在農舍裡，也不會和他一起高高飛。",
            "大狼狗沒有雪白的羽毛，也不會飛。"
          ],
          "hints": [
            "先找出說到羽毛和同伴的句子。",
            "冬天時，他看見誰在天上飛？",
            "讀第4段第二句到第五句。"
          ],
          "explanation": "他長出雪白的羽毛，和雪白的同伴一起飛，原來他是天鵝。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                4
              ],
              "sha": [
                "4defeffe"
              ]
            },
            {
              "para": 4,
              "sentences": [
                1,
                2,
                3,
                4
              ],
              "sha": [
                "f68945cc",
                "95082b6f",
                "ea55429a",
                "bbe3b056"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "duck-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "沒有人陪他",
            "老農夫抱他回家",
            "躲在蘆葦裡過冬",
            "和同伴一起飛"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "故事一開始，沒有人陪他游泳、走路。",
            "他去找朋友，路上碰到老農夫。",
            "下雪了，他又冷又餓，躲進蘆葦裡。",
            "春天來了，他和同伴一起飛。"
          ],
          "hints": [
            "先找故事最前面的事。",
            "他是先遇到農夫，還是先躲進蘆葦？",
            "照池塘、農舍、冬天、春天來排。"
          ],
          "explanation": "沒有人陪他，他去找朋友，遇到老農夫；冬天躲在蘆葦裡，春天和同伴一起飛。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "af6ded82",
                "94051536"
              ]
            },
            {
              "para": 2,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "e2ae86e7",
                "8ff2cd05"
              ]
            },
            {
              "para": 3,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "064020ac",
                "c556940e"
              ]
            },
            {
              "para": 4,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "bbe3b056",
                "d1fc4b90"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "duck-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他長大了，和同伴一起飛",
            "春天有陽光"
          ],
          "answer": 0,
          "why": [
            "這張卡說出故事最後的結果。",
            "這張卡只說天氣，沒有說他怎麼了。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他長大了，和同伴一起飛",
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
                "e02d6003",
                "f68945cc",
                "95082b6f",
                "ea55429a",
                "bbe3b056",
                "d1fc4b90"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-fly.webp",
            "sprites/summary-sun.webp"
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
                0
              ],
              "sha": [
                "e02d6003"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "duck-predict",
          "imageIndex": 0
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
              "para": 4,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "f68945cc",
                "95082b6f"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "act",
          "imageIndex": 3,
          "untilStep": 3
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
                "ea55429a",
                "bbe3b056"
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
              "para": 4,
              "sentences": [
                5
              ],
              "sha": [
                "d1fc4b90"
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
          "id": "duck-predict",
          "type": "predict",
          "prompt": "春天來了，會怎樣？",
          "options": [
            "遇見同伴",
            "回到農舍",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 4,
            "n": 4
          },
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "e02d6003",
                "f68945cc",
                "95082b6f",
                "ea55429a",
                "bbe3b056"
              ]
            }
          ]
        }
      ],
      "meterHideAt": {
        "para": 4,
        "n": 4
      }
    }
  ]
};
