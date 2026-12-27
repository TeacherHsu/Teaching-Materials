// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG3H08",
  "version": 1,
  "title": "行人的守護者",
  "gateTitle": "走進路口的故事",
  "introduction": "你是燈箱裡的小綠人。站好、亮燈，看看路口的人，帶大家平安過馬路。",
  "assetBase": "assets/situation/115BG3H08/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    9,
    14,
    10,
    6,
    5
  ],
  "sentenceCount": 44,
  "storySentenceCount": 44,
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
    "1:8": "",
    "2:0": "",
    "2:1": "",
    "2:2": "",
    "2:3": "",
    "2:4": "",
    "2:5": "小男孩",
    "2:6": "小男孩",
    "2:7": "小男孩",
    "2:8": "",
    "2:9": "小女孩",
    "2:10": "小女孩",
    "2:11": "小女孩",
    "2:12": "",
    "2:13": "",
    "3:0": "",
    "3:1": "",
    "3:2": "",
    "3:3": "",
    "3:4": "",
    "3:5": "",
    "3:6": "",
    "3:7": "",
    "3:8": "",
    "3:9": "",
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": "",
    "4:4": "",
    "4:5": "",
    "5:0": "",
    "5:1": "",
    "5:2": "",
    "5:3": "",
    "5:4": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第1、2、4、5題；安全提醒依道路交通標誌標線號誌設置規則第207條，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "小綠人",
    "character": "小綠人",
    "context": "你是小綠人，在燈箱裡看著路口。",
    "safety": "只操作畫面中的物件。真的過馬路時，要跟著大人、看號誌，先左右看。"
  },
  "meter": {
    "title": "小綠人的心情",
    "subject": "小綠人",
    "states": [
      "精神百倍",
      "真想歡呼"
    ],
    "faces": [
      "😄",
      "🎉"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 2,
        "n": 13,
        "state": 0,
        "level": 2
      },
      {
        "para": 3,
        "n": 9,
        "state": 1,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "小綠人對工作很認真。你從哪裡看出來的？"
    ]
  ],
  "ending": {
    "title": "平平安安的回家",
    "refs": [
      {
        "para": 4,
        "sentences": [
          3,
          4,
          5
        ],
        "sha": [
          "ea65e02b",
          "7f26d917",
          "8a17cf8a"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "guard-1",
      "act": 1,
      "title": "我是小綠人",
      "goal": "到下面的燈箱站好",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H08/",
      "art": {
        "images": [
          "corner.webp",
          "lamp.webp"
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
          0
        ],
        "actStepImages": [
          1,
          1,
          1,
          0
        ],
        "resultImage": 0,
        "stepOverlays": [
          {
            "sprite": "man-red-off",
            "x": 44,
            "y": 14.637,
            "width": 12,
            "height": 28.125,
            "fromStep": 0,
            "toStep": 1,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "man-green-off",
            "x": 44,
            "y": 47.538,
            "width": 12,
            "height": 28.125,
            "fromStep": 1,
            "toStep": 1,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "man-green",
            "x": 44,
            "y": 47.538,
            "width": 12,
            "height": 28.125,
            "fromStep": 2,
            "toStep": 2,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "num-20",
            "x": 44,
            "y": 14.637,
            "width": 12,
            "height": 28.125,
            "fromStep": 2,
            "toStep": 2,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "man-green-off",
            "x": 44,
            "y": 47.538,
            "width": 12,
            "height": 28.125,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "man-red",
            "x": 44,
            "y": 14.637,
            "width": 12,
            "height": 28.125,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "man-red",
            "x": 48.05,
            "y": 21.664,
            "width": 3.7,
            "height": 8.672,
            "fromStep": 0,
            "toStep": 3,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "man-green-off",
            "x": 48.05,
            "y": 31.664,
            "width": 3.7,
            "height": 8.672,
            "fromStep": 0,
            "toStep": 3,
            "imageIndices": [
              0
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "stand",
          "light",
          "red"
        ],
        "objects": [
          {
            "action": "stand",
            "label": "小綠人",
            "x": 50,
            "y": 88,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "man-plain",
            "region": "low",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "stand-target",
            "label": "把物件移到這裡",
            "x": 50,
            "y": 61.6,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "low",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "light",
            "label": "下面的燈箱",
            "x": 50,
            "y": 61.6,
            "width": 10,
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
            "action": "red",
            "label": "上面的燈箱",
            "x": 50,
            "y": 28.7,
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
          }
        ],
        "prompts": [
          "到下面的燈箱站好",
          "亮起綠色的光",
          "看看上面的小紅人"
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
          "low": {
            "left": 43.5,
            "right": 56.5,
            "top": 47.1,
            "bottom": 76.1
          }
        },
        "dropDark": false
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
              0,
              1,
              2
            ],
            "sha": [
              "ef8354ae",
              "1fbf009b",
              "15a0c28d"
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
              3,
              4,
              5,
              6
            ],
            "sha": [
              "2934da7c",
              "64ab3ca5",
              "f9abfdd0",
              "9abd571a"
            ]
          },
          {
            "para": 1,
            "sentences": [
              7,
              8
            ],
            "sha": [
              "71898afe",
              "66e60b59"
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
          "id": "guard-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "ef8354ae",
                "1fbf009b",
                "15a0c28d"
              ]
            },
            {
              "para": 1,
              "sentences": [
                3,
                4,
                5,
                6
              ],
              "sha": [
                "2934da7c",
                "64ab3ca5",
                "f9abfdd0",
                "9abd571a"
              ]
            },
            {
              "para": 1,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "71898afe",
                "66e60b59"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "guard-who",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "誰和小綠人一起守護行人？",
          "options": [
            "小紅人",
            "小男孩",
            "小女孩"
          ],
          "answer": 0,
          "why": [
            "小紅人是他的好同伴，兩個一起守護行人。",
            "小男孩是等著過馬路的行人。",
            "小女孩也是行人，不是守護行人的燈。"
          ],
          "hints": [
            "他說自己有一個什麼？",
            "燈箱有兩格，另一格是誰？",
            "讀第1段最後兩句。"
          ],
          "explanation": "小紅人是小綠人的好同伴，他們一起守護行人。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "71898afe",
                "66e60b59"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "guard-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "小綠人和小紅人一起守護行人",
            "小綠人站在路口"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他們是誰、一起做什麼。",
            "這張卡只說他在哪裡，沒有說他做什麼。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "小綠人和小紅人一起守護行人",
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
                7,
                8
              ],
              "sha": [
                "ef8354ae",
                "1fbf009b",
                "15a0c28d",
                "2934da7c",
                "64ab3ca5",
                "f9abfdd0",
                "9abd571a",
                "71898afe",
                "66e60b59"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-pair.webp",
            "sprites/summary-corner.webp"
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
                2
              ],
              "sha": [
                "ef8354ae",
                "1fbf009b",
                "15a0c28d"
              ]
            }
          ],
          "imageIndex": 0,
          "hideOperations": true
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
              "para": 1,
              "sentences": [
                3,
                4,
                5,
                6
              ],
              "sha": [
                "2934da7c",
                "64ab3ca5",
                "f9abfdd0",
                "9abd571a"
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
              "para": 1,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "71898afe",
                "66e60b59"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "result",
          "imageIndex": 0
        },
        {
          "kind": "question",
          "imageIndex": 0
        }
      ],
      "strategies": [],
      "meterRevealAt": {
        "para": 2,
        "n": 13
      }
    },
    {
      "id": "guard-2",
      "act": 2,
      "title": "小朋友的話",
      "goal": "看看路口的風光",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H08/",
      "art": {
        "images": [
          "morning.webp",
          "kids.webp",
          "boytalk.webp",
          "girltalk.webp"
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
          1
        ],
        "actStepImages": [
          0,
          1,
          1,
          1
        ],
        "resultImage": 1
      },
      "operation": {
        "type": "observe",
        "steps": [
          "view",
          "boy",
          "girl"
        ],
        "objects": [
          {
            "action": "view",
            "label": "路口的風光",
            "x": 50,
            "y": 45,
            "width": 10,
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
            "action": "boy",
            "label": "小男孩",
            "x": 45.8,
            "y": 55,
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
            "action": "girl",
            "label": "小女孩",
            "x": 53.5,
            "y": 55,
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
          "看看路口的風光",
          "聽小男孩說話",
          "聽小女孩說話"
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
              "df28f95e",
              "7948fe50",
              "44579363"
            ]
          },
          {
            "para": 2,
            "sentences": [
              3
            ],
            "sha": [
              "e5d949ee"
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
              "1f293f03",
              "20b736e5",
              "d8bd8e98",
              "36e336f6"
            ]
          },
          {
            "para": 2,
            "sentences": [
              8,
              9,
              10,
              11
            ],
            "sha": [
              "cf66259d",
              "3477f4a5",
              "2da50ad1",
              "e3d4fc11"
            ]
          },
          {
            "para": 2,
            "sentences": [
              12,
              13
            ],
            "sha": [
              "b5126749",
              "af319b8d"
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
          "id": "guard-evidence-2",
          "refs": [
            {
              "para": 2,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "df28f95e",
                "7948fe50",
                "44579363"
              ]
            },
            {
              "para": 2,
              "sentences": [
                3
              ],
              "sha": [
                "e5d949ee"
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
                "1f293f03",
                "20b736e5",
                "d8bd8e98",
                "36e336f6"
              ]
            },
            {
              "para": 2,
              "sentences": [
                8,
                9,
                10,
                11
              ],
              "sha": [
                "cf66259d",
                "3477f4a5",
                "2da50ad1",
                "e3d4fc11"
              ]
            },
            {
              "para": 2,
              "sentences": [
                12,
                13
              ],
              "sha": [
                "b5126749",
                "af319b8d"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "guard-wait",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "小紅人立正站好，行人要怎麼做？",
          "options": [
            "在路邊等",
            "趕快走過去",
            "慢慢走過去"
          ],
          "answer": 0,
          "why": [
            "小紅人出現時不能過馬路，要在路邊等。",
            "小紅人出現時，再快也不能過馬路。",
            "小紅人出現時，慢慢走也不能過馬路。"
          ],
          "hints": [
            "小男孩看到小紅人，說了什麼？",
            "小女孩說，要等誰出現？",
            "讀第2段小朋友說的話。"
          ],
          "explanation": "小紅人立正站好時不能過馬路，要在路邊等小綠人出現。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "d8bd8e98",
                "36e336f6"
              ]
            },
            {
              "para": 2,
              "sentences": [
                10
              ],
              "sha": [
                "2da50ad1"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "guard-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "小朋友守秩序，他更有精神",
            "早晨有陽光"
          ],
          "answer": 0,
          "why": [
            "這張卡說出小朋友怎麼做、他的心情怎麼樣。",
            "這張卡只說早晨的樣子，沒有說發生什麼事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "小朋友守秩序，他更有精神",
          "refs": [
            {
              "para": 2,
              "sentences": [
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12,
                13
              ],
              "sha": [
                "7948fe50",
                "44579363",
                "e5d949ee",
                "1f293f03",
                "20b736e5",
                "d8bd8e98",
                "36e336f6",
                "cf66259d",
                "3477f4a5",
                "2da50ad1",
                "e3d4fc11",
                "b5126749",
                "af319b8d"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-wait.webp",
            "sprites/summary-morning.webp"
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
                0,
                1,
                2
              ],
              "sha": [
                "df28f95e",
                "7948fe50",
                "44579363"
              ]
            }
          ],
          "imageIndex": 0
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
                "e5d949ee"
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
                4,
                5,
                6,
                7
              ],
              "sha": [
                "1f293f03",
                "20b736e5",
                "d8bd8e98",
                "36e336f6"
              ]
            }
          ],
          "imageIndex": 2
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
                8,
                9,
                10,
                11
              ],
              "sha": [
                "cf66259d",
                "3477f4a5",
                "2da50ad1",
                "e3d4fc11"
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
                12,
                13
              ],
              "sha": [
                "b5126749",
                "af319b8d"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "strategy",
          "id": "guard-why",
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
          "id": "guard-why",
          "type": "causeEffect",
          "prompt": "他為什麼精神百倍？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "兩個小朋友在路邊做什麼？",
          "explanation": "小朋友知道紅燈要等，很守秩序，他聽了很開心。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                6,
                7,
                8,
                9,
                10,
                11,
                12,
                13
              ],
              "sha": [
                "d8bd8e98",
                "36e336f6",
                "cf66259d",
                "3477f4a5",
                "2da50ad1",
                "e3d4fc11",
                "b5126749",
                "af319b8d"
              ]
            }
          ],
          "options": [
            {
              "label": "小朋友很守秩序",
              "x": 49.7,
              "y": 62,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    12,
                    13
                  ],
                  "sha": [
                    "b5126749",
                    "af319b8d"
                  ]
                }
              ]
            },
            {
              "label": "他剛剛在休息",
              "x": 50,
              "y": 20,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    2
                  ],
                  "sha": [
                    "44579363"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 2,
        "n": 13
      }
    },
    {
      "id": "guard-3",
      "act": 3,
      "title": "換我上場",
      "goal": "亮燈上場",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H08/",
      "art": {
        "images": [
          "lamp.webp",
          "cross1.webp",
          "cross2.webp",
          "done.webp"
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
          0,
          2,
          0,
          3
        ],
        "actStepImages": [
          0,
          1,
          0,
          2,
          0,
          3
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "man-red",
            "x": 44,
            "y": 14.637,
            "width": 12,
            "height": 28.125,
            "fromStep": 0,
            "toStep": 0,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "man-green-off",
            "x": 44,
            "y": 47.538,
            "width": 12,
            "height": 28.125,
            "fromStep": 0,
            "toStep": 0,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "man-green",
            "x": 44,
            "y": 47.538,
            "width": 12,
            "height": 28.125,
            "fromStep": 1,
            "toStep": 2,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "num-20",
            "x": 44,
            "y": 14.637,
            "width": 12,
            "height": 28.125,
            "fromStep": 1,
            "toStep": 1,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "num-6",
            "x": 44,
            "y": 14.637,
            "width": 12,
            "height": 28.125,
            "fromStep": 2,
            "toStep": 2,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "man-flash",
            "x": 44,
            "y": 47.538,
            "width": 12,
            "height": 28.125,
            "fromStep": 3,
            "toStep": 4,
            "imageIndices": [
              0
            ],
            "blink": true
          },
          {
            "sprite": "num-5",
            "x": 44,
            "y": 14.637,
            "width": 12,
            "height": 28.125,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "num-1",
            "x": 44,
            "y": 14.637,
            "width": 12,
            "height": 28.125,
            "fromStep": 4,
            "toStep": 4,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "man-red",
            "x": 44,
            "y": 14.637,
            "width": 12,
            "height": 28.125,
            "fromStep": 5,
            "toStep": 5,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "man-green-off",
            "x": 44,
            "y": 47.538,
            "width": 12,
            "height": 28.125,
            "fromStep": 5,
            "toStep": 5,
            "imageIndices": [
              0
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "on",
          "lead",
          "flash",
          "hurry",
          "stop"
        ],
        "objects": [
          {
            "action": "on",
            "label": "下面的燈箱",
            "x": 50,
            "y": 61.6,
            "width": 10,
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
            "action": "lead",
            "label": "行人",
            "x": 49.5,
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
            "action": "flash",
            "label": "下面的燈箱",
            "x": 50,
            "y": 61.6,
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
            "action": "hurry",
            "label": "路上的行人",
            "x": 49,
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
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "stop",
            "label": "上面的燈箱",
            "x": 50,
            "y": 28.7,
            "width": 10,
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
          "亮燈上場",
          "帶大家往前走",
          "發出綠色的閃光",
          "看路上的人加快腳步",
          "換小紅人立正站好"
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
              1
            ],
            "sha": [
              "892fb8eb",
              "4a609bfd"
            ]
          },
          {
            "para": 3,
            "sentences": [
              2,
              3
            ],
            "sha": [
              "6dd9ed31",
              "2bdd40f4"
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
              "089527b9",
              "4722ec12",
              "141ee51b"
            ]
          },
          {
            "para": 3,
            "sentences": [
              7,
              8,
              9
            ],
            "sha": [
              "34436a9e",
              "ecbe6e20",
              "7235e6eb"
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
          "id": "guard-evidence-3",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "892fb8eb",
                "4a609bfd"
              ]
            },
            {
              "para": 3,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "6dd9ed31",
                "2bdd40f4"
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
                "089527b9",
                "4722ec12",
                "141ee51b"
              ]
            },
            {
              "para": 3,
              "sentences": [
                7,
                8,
                9
              ],
              "sha": [
                "34436a9e",
                "ecbe6e20",
                "7235e6eb"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "guard-safe",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "安全小提醒：小綠人閃光時，還在路邊的人要怎麼做？",
          "options": [
            "停在路邊，等下一次",
            "趕快跑過去",
            "跟著別人走過去"
          ],
          "answer": 0,
          "why": [
            "剩下的時間不多，還沒走上馬路的人要等下一次。",
            "時間快到了才走上馬路，很危險。",
            "別人已經在路上，你還在路邊，做法不一樣。"
          ],
          "hints": [
            "閃光表示時間還很多，還是快結束了？",
            "課文加快腳步的人，已經在哪裡？",
            "第3段說倒數快結束了。還在路邊的人來得及嗎？"
          ],
          "explanation": "已經在路上的人加快腳步；還在路邊的人停下來，等下一次小綠人出現。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "089527b9",
                "4722ec12",
                "141ee51b",
                "34436a9e"
              ]
            },
            {
              "para": 2,
              "sentences": [
                10
              ],
              "sha": [
                "2da50ad1"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "guard-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他引導大家安全走過馬路",
            "倒數有數字"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他做了什麼、結果怎麼樣。",
            "這張卡只說燈上的數字，沒有說結果。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他引導大家安全走過馬路",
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
                8,
                9
              ],
              "sha": [
                "4a609bfd",
                "6dd9ed31",
                "2bdd40f4",
                "089527b9",
                "4722ec12",
                "141ee51b",
                "34436a9e",
                "ecbe6e20",
                "7235e6eb"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-done.webp",
            "sprites/summary-count.webp"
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
                1
              ],
              "sha": [
                "892fb8eb",
                "4a609bfd"
              ]
            }
          ],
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
              "para": 3,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "6dd9ed31",
                "2bdd40f4"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "strategy",
          "id": "guard-flash",
          "imageIndex": 1
        },
        {
          "kind": "act",
          "imageIndex": 0,
          "untilStep": 3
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
              "para": 3,
              "sentences": [
                4,
                5,
                6
              ],
              "sha": [
                "089527b9",
                "4722ec12",
                "141ee51b"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "act",
          "imageIndex": 0
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                7,
                8,
                9
              ],
              "sha": [
                "34436a9e",
                "ecbe6e20",
                "7235e6eb"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "strategy",
          "id": "guard-cheer",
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
          "id": "guard-flash",
          "type": "predict",
          "prompt": "閃光時，路上的人會？",
          "options": [
            "加快腳步",
            "慢慢走",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 3,
            "n": 6
          },
          "refs": [
            {
              "para": 3,
              "sentences": [
                4,
                5,
                6
              ],
              "sha": [
                "089527b9",
                "4722ec12",
                "141ee51b"
              ]
            }
          ]
        },
        {
          "id": "guard-cheer",
          "type": "causeEffect",
          "prompt": "他為什麼真想歡呼？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "時間到了，大家在哪裡？",
          "explanation": "時間到了，大家都安全的到對面，他很開心。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                8,
                9
              ],
              "sha": [
                "ecbe6e20",
                "7235e6eb"
              ]
            }
          ],
          "options": [
            {
              "label": "大家安全到對面了",
              "x": 49.5,
              "y": 60,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    8,
                    9
                  ],
                  "sha": [
                    "ecbe6e20",
                    "7235e6eb"
                  ]
                }
              ]
            },
            {
              "label": "路邊的大樹",
              "x": 57,
              "y": 22,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    8
                  ],
                  "sha": [
                    "ecbe6e20"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "guard-4",
      "act": 4,
      "title": "我的心願",
      "goal": "守護晚上的路口",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H08/",
      "art": {
        "images": [
          "night.webp",
          "rain.webp",
          "home.webp",
          "row.webp"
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
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "man-green",
            "x": 46.2,
            "y": 22.094,
            "width": 7.6,
            "height": 17.813,
            "fromStep": 0,
            "toStep": 3,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "man-umbrella",
            "x": 41.2,
            "y": 53.094,
            "width": 7.6,
            "height": 17.813,
            "fromStep": 0,
            "toStep": 4,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "man-green",
            "x": 51.2,
            "y": 53.094,
            "width": 7.6,
            "height": 17.813,
            "fromStep": 0,
            "toStep": 3,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "man-hat",
            "x": 46.2,
            "y": 22.094,
            "width": 7.6,
            "height": 17.813,
            "fromStep": 4,
            "toStep": 4,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "man-balloon",
            "x": 51.2,
            "y": 53.094,
            "width": 7.6,
            "height": 17.813,
            "fromStep": 4,
            "toStep": 4,
            "imageIndices": [
              3
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "night",
          "rain",
          "home",
          "find"
        ],
        "objects": [
          {
            "action": "night",
            "label": "晚上的行人",
            "x": 49.7,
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
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "rain",
            "label": "雨天的行人",
            "x": 49.7,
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
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "home",
            "label": "回家的人",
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
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "find",
            "label": "撐傘的小綠人",
            "x": 45,
            "y": 62,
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
          },
          {
            "action": "same1",
            "label": "一樣的小綠人",
            "x": 50,
            "y": 31,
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
            "returnOnTap": "再找找，誰的手上多了東西"
          },
          {
            "action": "same2",
            "label": "一樣的小綠人",
            "x": 55,
            "y": 62,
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
            "returnOnTap": "再找找，誰的手上多了東西"
          }
        ],
        "prompts": [
          "守護晚上的路口",
          "守護下雨天的路口",
          "看大家平安回家",
          "找出不一樣的小綠人"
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
              0,
              1,
              2
            ],
            "sha": [
              "316d934b",
              "d7ad3b18",
              "55848c6b"
            ]
          },
          {
            "para": 4,
            "sentences": [
              3,
              4,
              5
            ],
            "sha": [
              "ea65e02b",
              "7f26d917",
              "8a17cf8a"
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
              "7d9123e8",
              "81dc1827",
              "a984ec63"
            ]
          },
          {
            "para": 5,
            "sentences": [
              3,
              4
            ],
            "sha": [
              "30cd5f2e",
              "4818b017"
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
          "id": "guard-evidence-4",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "316d934b",
                "d7ad3b18",
                "55848c6b"
              ]
            },
            {
              "para": 4,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "ea65e02b",
                "7f26d917",
                "8a17cf8a"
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
                "7d9123e8",
                "81dc1827",
                "a984ec63"
              ]
            },
            {
              "para": 5,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "30cd5f2e",
                "4818b017"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "guard-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他希望每個人都平安回家",
            "有時會下雨"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他最大的心願。",
            "這張卡只說天氣，沒有說他的心願。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他希望每個人都平安回家",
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
                "316d934b",
                "d7ad3b18",
                "55848c6b",
                "ea65e02b",
                "7f26d917",
                "8a17cf8a"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-home.webp",
            "sprites/summary-rain.webp"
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
                0,
                1,
                2
              ],
              "sha": [
                "316d934b",
                "d7ad3b18",
                "55848c6b"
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
              "para": 4,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "ea65e02b",
                "7f26d917",
                "8a17cf8a"
              ]
            }
          ],
          "imageIndex": 2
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
                "7d9123e8",
                "81dc1827",
                "a984ec63"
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
              "para": 5,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "30cd5f2e",
                "4818b017"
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
      "strategies": []
    }
  ]
};
