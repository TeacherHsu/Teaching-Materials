// 原文留在本機與正常密碼門後；本檔僅保存索引及 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG4K01",
  "version": 1,
  "title": "一束鮮花",
  "gateTitle": "跟著花看見改變",
  "introduction": "觀察花和環境，跟著故事一步一步動手。",
  "assetBase": "assets/situation/115BG4K01/",
  "paragraphCounts": [
    4,
    5,
    7,
    4,
    6,
    7,
    5,
    7,
    10
  ],
  "sentenceCount": 55,
  "storySentenceCount": 55,
  "excludedUnits": [],
  "summaryLast": true,
  "speakers": {
    "1:0": "",
    "1:1": "",
    "1:2": "",
    "1:3": "",
    "2:0": "",
    "2:1": "",
    "2:2": "",
    "2:3": "",
    "2:4": "",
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
    "5:0": "",
    "5:1": "",
    "5:2": "",
    "5:3": "",
    "5:4": "",
    "5:5": "",
    "6:0": "",
    "6:1": "",
    "6:2": "",
    "6:3": "",
    "6:4": "",
    "6:5": "",
    "6:6": "",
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
    "9:0": "",
    "9:1": "",
    "9:2": "",
    "9:3": "",
    "9:4": "",
    "9:5": "",
    "9:6": "他",
    "9:7": "他",
    "9:8": "他",
    "9:9": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方題號見實作紀錄",
    "strategy": "觀察、情緒線索、因果、預測與摘要",
    "checked": "2026-12-26"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "",
    "character": "他",
    "context": "以主角的眼睛觀察，照鏡子時才看見他的臉。",
    "safety": "只操作畫面中的清潔工具。"
  },
  "meter": {
    "title": "他的心情",
    "subject": "他",
    "states": [
      "眼前一亮",
      "美極了",
      "很不滿意",
      "無比舒暢"
    ],
    "faces": [
      "✨",
      "🌼",
      "😟",
      "🙂"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 3,
        "n": 6,
        "state": 0,
        "level": 1
      },
      {
        "para": 4,
        "n": 1,
        "state": 1,
        "level": 1
      },
      {
        "para": 8,
        "n": 4,
        "state": 2,
        "level": 1
      },
      {
        "para": 9,
        "n": 1,
        "state": 3,
        "level": 1
      }
    ]
  },
  "review": [
    [
      "回顧",
      "一束花怎樣帶來一連串改變？從故事裡找出看到、想到和動手做的連結。"
    ]
  ],
  "ending": {
    "title": "從一束花開始的改變",
    "refs": [
      {
        "para": 9,
        "sentences": [
          5,
          6,
          7,
          8,
          9
        ],
        "sha": [
          "298ed1e3",
          "f4a75e1a",
          "f35d6367",
          "26bf9199",
          "60aa2140"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "flower-1",
      "act": 1,
      "title": "朋友送的花",
      "goal": "接過朋友送的花",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K01/",
      "art": {
        "images": [
          "flower-closeup.webp",
          "room-mess.webp",
          "room-mess-empty.webp"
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
          0,
          0
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "take",
          "smell",
          "admire"
        ],
        "objects": [
          {
            "action": "take",
            "label": "接過花",
            "sprite": "bouquet",
            "x": 68.5,
            "y": 62,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 0,
            "toStep": 0,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "region": "hand",
            "hideWhenCompleted": true
          },
          {
            "action": "hand",
            "label": "把花放到手中",
            "x": 65,
            "y": 88,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 0,
            "toStep": 0,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "target": true,
            "region": "hand"
          },
          {
            "action": "smell",
            "label": "聞清香",
            "x": 50,
            "y": 49,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 1,
            "toStep": 1,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "viewMotion": "approach",
            "tapCue": true
          },
          {
            "action": "admire",
            "label": "靠近欣賞花",
            "x": 50,
            "y": 49,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 2,
            "toStep": 2,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "viewMotion": "approach",
            "tapCue": true
          }
        ],
        "prompts": [
          "接過朋友送的花",
          "聞聞花的清香",
          "靠近欣賞花"
        ],
        "focus": [
          66,
          50,
          50,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "protectedRegions": [
          {
            "x": 67,
            "y": 37,
            "width": 11,
            "ratio": 1
          }
        ],
        "traceCurrentOnly": true,
        "tracePrompt": "沿路線慢慢擦掃",
        "retry": "再看看目前的工具和目標。",
        "regions": {
          "hand": {
            "left": 62,
            "right": 68,
            "top": 81,
            "bottom": 95
          }
        }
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
          "level": 1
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
              3
            ],
            "sha": [
              "3d4a477c",
              "b16b447d",
              "1847f9d2",
              "69bdfdf3"
            ]
          },
          {
            "para": 2,
            "sentences": [
              0,
              1,
              2,
              3,
              4
            ],
            "sha": [
              "86dbc789",
              "9720d23e",
              "e82abc6f",
              "33233220",
              "e233b5e9"
            ]
          }
        ],
        "act": {
          "demo": false
        },
        "result": {
          "view": "work",
          "duration": 1800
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
              6
            ],
            "sha": [
              "ebf316ce",
              "540e9e5c",
              "2e8628ec",
              "bbc9a826",
              "41ae22b1",
              "1b2775cc",
              "5ab62431"
            ]
          },
          {
            "para": 4,
            "sentences": [
              0,
              1,
              2,
              3
            ],
            "sha": [
              "232e60e2",
              "4dee5682",
              "885037ae",
              "aeff93f6"
            ]
          }
        ]
      },
      "clues": [
        {
          "id": "flower-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "3d4a477c",
                "b16b447d",
                "1847f9d2",
                "69bdfdf3"
              ]
            },
            {
              "para": 2,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "86dbc789",
                "9720d23e",
                "e82abc6f",
                "33233220",
                "e233b5e9"
              ]
            },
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
                "ebf316ce",
                "540e9e5c",
                "2e8628ec",
                "bbc9a826",
                "41ae22b1",
                "1b2775cc",
                "5ab62431"
              ]
            },
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "232e60e2",
                "4dee5682",
                "885037ae",
                "aeff93f6"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "flower-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "朋友送他一束花，他覺得很美",
            "花有香味",
            "他有一個舊花瓶"
          ],
          "answer": 0,
          "why": [
            "連起人物和這一幕的主要事件。",
            "這是細節，還沒說出這一幕的重點。",
            "這是細節，還沒連起主要的改變。"
          ],
          "hints": [
            "回想這一幕。",
            "找出他看到的線索。",
            "再比較各個選項。"
          ],
          "explanation": "朋友送他一束花，他覺得很美",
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
                "ebf316ce",
                "540e9e5c",
                "2e8628ec",
                "bbc9a826",
                "41ae22b1",
                "1b2775cc",
                "5ab62431"
              ]
            },
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "232e60e2",
                "4dee5682",
                "885037ae",
                "aeff93f6"
              ]
            }
          ],
          "summaryImages": [
            "sprites/summary-friend-flowers.webp",
            "sprites/summary-scent.webp",
            "sprites/summary-old-vase.webp"
          ]
        }
      ],
      "strategies": [
        {
          "id": "flower-emotion",
          "type": "emotionClue",
          "prompt": "花的哪裡吸引他？",
          "focus": 50,
          "answer": [
            0,
            1
          ],
          "hint": "再看看那束花",
          "refs": [
            {
              "para": 3,
              "sentences": [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              "sha": [
                "540e9e5c",
                "2e8628ec",
                "bbc9a826",
                "41ae22b1",
                "1b2775cc",
                "5ab62431"
              ]
            }
          ],
          "options": [
            {
              "label": "雪白的花瓣",
              "x": 46,
              "y": 40,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    2
                  ],
                  "sha": [
                    "2e8628ec"
                  ]
                }
              ],
              "states": [
                0
              ]
            },
            {
              "label": "散發的清香",
              "x": 54,
              "y": 51,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    4
                  ],
                  "sha": [
                    "41ae22b1"
                  ]
                }
              ],
              "states": [
                0
              ]
            },
            {
              "label": "綠色的葉子",
              "x": 55.5,
              "y": 66,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    1
                  ],
                  "sha": [
                    "540e9e5c"
                  ]
                }
              ]
            }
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
                3
              ],
              "sha": [
                "3d4a477c",
                "b16b447d",
                "1847f9d2",
                "69bdfdf3"
              ]
            }
          ],
          "imageIndex": 0,
          "hideOperations": true
        },
        {
          "kind": "intro",
          "refs": [
            {
              "para": 2,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "86dbc789",
                "9720d23e",
                "e82abc6f",
                "33233220",
                "e233b5e9"
              ]
            }
          ],
          "imageIndex": 1,
          "hideOperations": true
        },
        {
          "kind": "act",
          "untilStep": 1,
          "imageIndex": 2
        },
        {
          "kind": "act",
          "untilStep": 2,
          "imageIndex": 0
        },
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
                6
              ],
              "sha": [
                "ebf316ce",
                "540e9e5c",
                "2e8628ec",
                "bbc9a826",
                "41ae22b1",
                "1b2775cc",
                "5ab62431"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "flower-emotion",
          "imageIndex": 0
        },
        {
          "kind": "act",
          "imageIndex": 0
        },
        {
          "kind": "result",
          "imageIndex": 0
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
                3
              ],
              "sha": [
                "232e60e2",
                "4dee5682",
                "885037ae",
                "aeff93f6"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "question",
          "imageIndex": 0
        }
      ],
      "meterRevealAt": {
        "para": 3,
        "n": 6
      }
    },
    {
      "id": "flower-2",
      "act": 2,
      "title": "花瓶和桌子",
      "goal": "找出花瓶",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K01/",
      "art": {
        "images": [
          "table-before.webp",
          "table-after.webp"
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
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "stepOverlays": [
          {
            "sprite": "vase-dirty",
            "fromStep": 1,
            "toStep": 1,
            "x": 49,
            "y": 53.625,
            "width": 8,
            "height": 18.75,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "vase-clean",
            "fromStep": 2,
            "toStep": 3,
            "x": 49,
            "y": 53.625,
            "width": 8,
            "height": 18.75,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "vase-flowers",
            "fromStep": 4,
            "toStep": 5,
            "x": 47,
            "y": 44.25,
            "width": 12,
            "height": 28.125,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "dust",
            "fromStep": 0,
            "toStep": 4,
            "x": 44,
            "y": 66,
            "width": 12,
            "height": 10,
            "imageIndices": [
              0
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "find",
          "wash",
          "water",
          "arrange",
          "dust",
          "tidy",
          "place"
        ],
        "objects": [
          {
            "action": "find",
            "label": "找出花瓶",
            "sprite": "vase-dirty",
            "x": 53,
            "y": 63,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 0,
            "toStep": 0,
            "gesture": "observe",
            "observation": "",
            "hotspot": true
          },
          {
            "action": "wash",
            "label": "洗花瓶",
            "sprite": "brush",
            "x": 44,
            "y": 69,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 1,
            "toStep": 1,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "region": "vase",
            "hideWhenCompleted": true
          },
          {
            "action": "water",
            "label": "裝水",
            "sprite": "jug",
            "x": 44,
            "y": 69,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 2,
            "toStep": 2,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "region": "vase",
            "hideWhenCompleted": true
          },
          {
            "action": "arrange",
            "label": "插花",
            "sprite": "bouquet",
            "x": 44,
            "y": 69,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 3,
            "toStep": 3,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "region": "vase",
            "hideWhenCompleted": true
          },
          {
            "action": "dust",
            "label": "擦灰塵",
            "sprite": "cloth",
            "x": 44,
            "y": 70,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 4,
            "toStep": 4,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "path": [
              [
                44,
                70
              ],
              [
                50,
                70
              ],
              [
                56,
                70
              ]
            ],
            "tolerance": 5,
            "hideWhenCompleted": true
          },
          {
            "action": "tidy",
            "label": "收好物品",
            "sprite": "table-pile",
            "x": 45,
            "y": 75,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 5,
            "toStep": 5,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "region": "basket",
            "hideWhenCompleted": true
          },
          {
            "action": "basket",
            "label": "收納籃",
            "sprite": "basket",
            "x": 55,
            "y": 84,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 5,
            "toStep": 5,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "target": true,
            "region": "basket"
          },
          {
            "action": "place",
            "label": "放花瓶",
            "sprite": "vase-flowers",
            "x": 44,
            "y": 64,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 6,
            "toStep": 6,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "region": "table",
            "hideWhenCompleted": true
          },
          {
            "action": "table",
            "label": "桌面中央",
            "x": 54,
            "y": 71,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 6,
            "toStep": 6,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "target": true,
            "region": "table"
          },
          {
            "action": "vase",
            "label": "花瓶位置",
            "x": 53,
            "y": 63,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 1,
            "toStep": 3,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "target": true,
            "region": "vase"
          }
        ],
        "prompts": [
          "找出花瓶",
          "把花瓶洗乾淨",
          "把水裝進花瓶",
          "把花插進花瓶",
          "擦掉桌面的灰塵",
          "收好桌上的物品",
          "把花瓶放上桌"
        ],
        "focus": [
          50,
          50,
          50,
          50,
          50,
          50,
          50,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "protectedRegions": [],
        "traceCurrentOnly": true,
        "tracePrompt": "沿路線慢慢擦掃",
        "retry": "再看看目前的工具和目標。",
        "regions": {
          "vase": {
            "left": 50,
            "right": 56,
            "top": 56,
            "bottom": 70
          },
          "basket": {
            "left": 52,
            "right": 58,
            "top": 77,
            "bottom": 91
          },
          "table": {
            "left": 51,
            "right": 57,
            "top": 64,
            "bottom": 78
          }
        }
      },
      "meter": [
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        }
      ],
      "beats": {
        "intro": [],
        "act": {
          "demo": false
        },
        "result": {
          "view": "work",
          "duration": 1800
        },
        "read": [
          {
            "para": 5,
            "sentences": [
              0,
              1,
              2,
              3,
              4,
              5
            ],
            "sha": [
              "085eca59",
              "a9a81500",
              "682b537d",
              "7abc0386",
              "1d0a023c",
              "b6bbc524"
            ]
          },
          {
            "para": 6,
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
              "056ff8b2",
              "d77306e8",
              "0a1acd27",
              "4beb8a05",
              "d749af6b",
              "50372e0d",
              "c4f5852b"
            ]
          }
        ]
      },
      "clues": [
        {
          "id": "flower-evidence-2",
          "refs": [
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "085eca59",
                "a9a81500",
                "682b537d",
                "7abc0386",
                "1d0a023c",
                "b6bbc524"
              ]
            },
            {
              "para": 6,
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
                "056ff8b2",
                "d77306e8",
                "0a1acd27",
                "4beb8a05",
                "d749af6b",
                "50372e0d",
                "c4f5852b"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "flower-table",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "他為什麼開始整理桌子？",
          "options": [
            "桌子髒亂，和花不搭。",
            "朋友要來吃飯",
            "他想換新桌子"
          ],
          "answer": 0,
          "why": [
            "符合課文線索。",
            "再比較課文中的原因。",
            "再回想他看到的景象。"
          ],
          "hints": [
            "回想這一幕。",
            "找出他看到的線索。",
            "再比較各個選項。"
          ],
          "explanation": "桌子髒亂，和花不搭。",
          "refs": [
            {
              "para": 6,
              "sentences": [
                1,
                2,
                3
              ],
              "sha": [
                "d77306e8",
                "0a1acd27",
                "4beb8a05"
              ]
            }
          ]
        },
        {
          "id": "flower-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他洗好花瓶，也整理了桌子",
            "花瓶裝了水",
            "桌上有灰塵"
          ],
          "answer": 0,
          "why": [
            "連起人物和這一幕的主要事件。",
            "這是細節，還沒說出這一幕的重點。",
            "這是細節，還沒連起主要的改變。"
          ],
          "hints": [
            "回想這一幕。",
            "找出他看到的線索。",
            "再比較各個選項。"
          ],
          "explanation": "他洗好花瓶，也整理了桌子",
          "refs": [
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "085eca59",
                "a9a81500",
                "682b537d",
                "7abc0386",
                "1d0a023c",
                "b6bbc524"
              ]
            },
            {
              "para": 6,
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
                "056ff8b2",
                "d77306e8",
                "0a1acd27",
                "4beb8a05",
                "d749af6b",
                "50372e0d",
                "c4f5852b"
              ]
            }
          ],
          "summaryImages": [
            "sprites/summary-vase-table.webp",
            "sprites/summary-pour-water.webp",
            "sprites/summary-dusty-table.webp"
          ]
        }
      ],
      "strategies": [
        {
          "id": "flower-cause",
          "type": "causeEffect",
          "prompt": "為什麼要先洗花瓶？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "裝水是洗完以後的事，再看看花瓶外面。",
          "explanation": "先處理花瓶外面的髒污。",
          "refs": [
            {
              "para": 5,
              "sentences": [
                1,
                2,
                3,
                4
              ],
              "sha": [
                "a9a81500",
                "682b537d",
                "7abc0386",
                "1d0a023c"
              ]
            }
          ],
          "options": [
            {
              "label": "花瓶上的髒污",
              "x": 54.5,
              "y": 66,
              "refs": [
                {
                  "para": 5,
                  "sentences": [
                    1,
                    2
                  ],
                  "sha": [
                    "a9a81500",
                    "682b537d"
                  ]
                }
              ]
            },
            {
              "label": "花瓶裡沒有水",
              "x": 52,
              "y": 55,
              "refs": [
                {
                  "para": 5,
                  "sentences": [
                    4
                  ],
                  "sha": [
                    "1d0a023c"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "timeline": [
        {
          "kind": "act",
          "untilStep": 1,
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "flower-cause",
          "imageIndex": 0
        },
        {
          "kind": "act",
          "untilStep": 4,
          "imageIndex": 0
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "085eca59",
                "a9a81500",
                "682b537d",
                "7abc0386",
                "1d0a023c",
                "b6bbc524"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "act",
          "imageIndex": 0
        },
        {
          "kind": "result",
          "imageIndex": 1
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
                3,
                4,
                5,
                6
              ],
              "sha": [
                "056ff8b2",
                "d77306e8",
                "0a1acd27",
                "4beb8a05",
                "d749af6b",
                "50372e0d",
                "c4f5852b"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "question",
          "imageIndex": 1
        }
      ]
    },
    {
      "id": "flower-3",
      "act": 3,
      "title": "屋裡和院子",
      "goal": "收好散落的雜物",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K01/",
      "art": {
        "images": [
          "room-before.webp",
          "room-after.webp",
          "yard-before.webp",
          "yard-after.webp"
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
          0,
          0,
          0,
          0
        ],
        "stepOverlays": [
          {
            "sprite": "weeds",
            "fromStep": 4,
            "toStep": 4,
            "x": 41,
            "y": 67,
            "width": 6,
            "height": 14.0625,
            "imageIndices": [
              2
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "collect",
          "sweep",
          "drink",
          "window",
          "weed"
        ],
        "objects": [
          {
            "action": "collect",
            "label": "收雜物",
            "sprite": "room-pile",
            "x": 45,
            "y": 79,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 0,
            "toStep": 0,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "region": "basket",
            "hideWhenCompleted": true
          },
          {
            "action": "basket-room",
            "label": "收納籃",
            "sprite": "basket",
            "x": 55,
            "y": 79,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 0,
            "toStep": 0,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "target": true,
            "region": "basket"
          },
          {
            "action": "sweep",
            "label": "掃地",
            "sprite": "broom",
            "x": 44,
            "y": 79,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 1,
            "toStep": 1,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "path": [
              [
                44,
                79
              ],
              [
                50,
                79
              ],
              [
                56,
                79
              ]
            ],
            "tolerance": 5,
            "hideWhenCompleted": true
          },
          {
            "action": "drink",
            "label": "喝水",
            "sprite": "water-glass",
            "x": 43,
            "y": 59,
            "width": 5,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 2,
            "toStep": 2,
            "gesture": "observe",
            "observation": "",
            "hotspot": true
          },
          {
            "action": "window",
            "label": "看窗外",
            "x": 63,
            "y": 23,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 3,
            "toStep": 3,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "viewMotion": "approach",
            "tapCue": true
          },
          {
            "action": "weed",
            "label": "清雜草",
            "sprite": "glove-hand",
            "x": 44,
            "y": 74,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 4,
            "toStep": 4,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "region": "weeds",
            "hideWhenCompleted": true
          },
          {
            "action": "weeds-target",
            "label": "把雜草放進籃子",
            "sprite": "basket",
            "x": 54,
            "y": 77,
            "width": 7,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 4,
            "toStep": 4,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "target": true,
            "region": "weeds",
            "hideWhenCompleted": true
          }
        ],
        "prompts": [
          "收好散落的雜物",
          "掃乾淨地板",
          "喝一口水",
          "看看窗外",
          "清除院子的雜草"
        ],
        "focus": [
          50,
          50,
          50,
          63,
          50,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "protectedRegions": [],
        "traceCurrentOnly": true,
        "tracePrompt": "沿路線慢慢擦掃",
        "retry": "再看看目前的工具和目標。",
        "regions": {
          "basket": {
            "left": 52,
            "right": 58,
            "top": 72,
            "bottom": 86
          },
          "weeds": {
            "left": 51,
            "right": 57,
            "top": 70,
            "bottom": 84
          }
        }
      },
      "meter": [
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        },
        {
          "state": 1,
          "level": 1
        }
      ],
      "beats": {
        "intro": [],
        "act": {
          "demo": false
        },
        "result": {
          "view": "work",
          "duration": 1800
        },
        "read": [
          {
            "para": 7,
            "sentences": [
              0,
              1,
              2,
              3,
              4
            ],
            "sha": [
              "9aa7ec24",
              "18572969",
              "f56022fb",
              "b2bc0378",
              "ba3239ea"
            ]
          },
          {
            "para": 8,
            "sentences": [
              0,
              1,
              2,
              3,
              4
            ],
            "sha": [
              "c50b725f",
              "4aebb217",
              "c9d21a73",
              "667c0486",
              "d13a8db6"
            ]
          },
          {
            "para": 8,
            "sentences": [
              5,
              6
            ],
            "sha": [
              "91f27d62",
              "231a6789"
            ]
          }
        ]
      },
      "clues": [
        {
          "id": "flower-evidence-3",
          "refs": [
            {
              "para": 7,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "9aa7ec24",
                "18572969",
                "f56022fb",
                "b2bc0378",
                "ba3239ea"
              ]
            },
            {
              "para": 8,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "c50b725f",
                "4aebb217",
                "c9d21a73",
                "667c0486",
                "d13a8db6"
              ]
            },
            {
              "para": 8,
              "sentences": [
                5,
                6
              ],
              "sha": [
                "91f27d62",
                "231a6789"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "flower-yard",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "他為什麼走去清理院子？",
          "options": [
            "看到院子長滿雜草。",
            "朋友請他幫忙",
            "想在院子種花"
          ],
          "answer": 0,
          "why": [
            "符合課文線索。",
            "再比較課文中的原因。",
            "再回想他看到的景象。"
          ],
          "hints": [
            "回想這一幕。",
            "找出他看到的線索。",
            "再比較各個選項。"
          ],
          "explanation": "看到院子長滿雜草。",
          "refs": [
            {
              "para": 8,
              "sentences": [
                2,
                3,
                4,
                5,
                6
              ],
              "sha": [
                "c9d21a73",
                "667c0486",
                "d13a8db6",
                "91f27d62",
                "231a6789"
              ]
            }
          ]
        },
        {
          "id": "flower-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他打掃屋裡，也清理了院子",
            "他坐下來喝水",
            "他往窗外看"
          ],
          "answer": 0,
          "why": [
            "連起人物和這一幕的主要事件。",
            "這是細節，還沒說出這一幕的重點。",
            "這是細節，還沒連起主要的改變。"
          ],
          "hints": [
            "回想這一幕。",
            "找出他看到的線索。",
            "再比較各個選項。"
          ],
          "explanation": "他打掃屋裡，也清理了院子",
          "refs": [
            {
              "para": 7,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "9aa7ec24",
                "18572969",
                "f56022fb",
                "b2bc0378",
                "ba3239ea"
              ]
            },
            {
              "para": 8,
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
                "c50b725f",
                "4aebb217",
                "c9d21a73",
                "667c0486",
                "d13a8db6",
                "91f27d62",
                "231a6789"
              ]
            }
          ],
          "summaryImages": [
            "sprites/summary-house-yard.webp",
            "sprites/summary-drink.webp",
            "sprites/summary-window.webp"
          ]
        }
      ],
      "strategies": [
        {
          "id": "flower-predict",
          "type": "predict",
          "shuffleOptions": true,
          "prompt": "他接下來會怎麼做？",
          "options": [
            "坐下休息",
            "繼續打掃",
            "我不確定"
          ],
          "revealAt": {
            "para": 7,
            "n": 4
          },
          "refs": [
            {
              "para": 7,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "9aa7ec24",
                "18572969",
                "f56022fb",
                "b2bc0378",
                "ba3239ea"
              ]
            }
          ]
        }
      ],
      "timeline": [
        {
          "kind": "strategy",
          "id": "flower-predict",
          "imageIndex": 0
        },
        {
          "kind": "act",
          "untilStep": 2,
          "imageIndex": 0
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
                4
              ],
              "sha": [
                "9aa7ec24",
                "18572969",
                "f56022fb",
                "b2bc0378",
                "ba3239ea"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "act",
          "untilStep": 4,
          "imageIndex": 1
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 8,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "c50b725f",
                "4aebb217",
                "c9d21a73",
                "667c0486",
                "d13a8db6"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "act",
          "imageIndex": 2
        },
        {
          "kind": "result",
          "imageIndex": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 8,
              "sentences": [
                5,
                6
              ],
              "sha": [
                "91f27d62",
                "231a6789"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "question",
          "imageIndex": 3
        }
      ]
    },
    {
      "id": "flower-4",
      "act": 4,
      "title": "鏡中的自己",
      "goal": "轉頭看看鏡子",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K01/",
      "art": {
        "images": [
          "room-after.webp",
          "mirror-before.webp",
          "mirror-after.webp"
        ],
        "aspect": [
          2400,
          1024
        ],
        "hotspots": {},
        "effects": {},
        "views": {
          "work": 0.44
        },
        "orientationFocus": {
          "landscape": 44,
          "portrait": 44
        },
        "readingZoom": false,
        "stepImages": [
          0,
          0,
          0,
          0,
          0
        ],
        "actStepImages": [
          0,
          1,
          1,
          1,
          2
        ],
        "stepOverlays": [
          {
            "sprite": "mirror-combed",
            "fromStep": 2,
            "toStep": 2,
            "x": 33.958333333333336,
            "y": 11.71875,
            "width": 20.208333333333332,
            "height": 51.7578125,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "mirror-washed",
            "fromStep": 3,
            "toStep": 3,
            "x": 33.958333333333336,
            "y": 11.71875,
            "width": 20.208333333333332,
            "height": 51.7578125,
            "imageIndices": [
              1
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "mirror",
          "comb",
          "face",
          "coat"
        ],
        "objects": [
          {
            "action": "mirror",
            "label": "轉頭看鏡子",
            "x": 34,
            "y": 22.5,
            "width": 10,
            "ratio": 0.92,
            "angle": 0,
            "grounded": true,
            "fromStep": 0,
            "toStep": 0,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "viewMotion": "approach",
            "tapCue": true
          },
          {
            "action": "comb",
            "label": "梳頭",
            "sprite": "comb",
            "x": 52,
            "y": 95,
            "width": 3.5,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 1,
            "toStep": 1,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "region": "hair",
            "hideWhenCompleted": true
          },
          {
            "action": "face",
            "label": "洗臉",
            "sprite": "towel",
            "x": 52,
            "y": 95,
            "width": 3.5,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 2,
            "toStep": 2,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "region": "face",
            "hideWhenCompleted": true
          },
          {
            "action": "coat",
            "label": "換外衣",
            "sprite": "jacket",
            "x": 52,
            "y": 95,
            "width": 3.5,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 3,
            "toStep": 3,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "region": "body",
            "hideWhenCompleted": true
          },
          {
            "action": "hair-target",
            "label": "頭髮旁",
            "x": 42,
            "y": 23,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 1,
            "toStep": 1,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "target": true,
            "region": "hair"
          },
          {
            "action": "face-target",
            "label": "臉旁",
            "x": 43,
            "y": 41,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 2,
            "toStep": 2,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "target": true,
            "region": "face"
          },
          {
            "action": "body-target",
            "label": "鏡中人的外衣",
            "x": 43,
            "y": 66,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "fromStep": 3,
            "toStep": 3,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "target": true,
            "region": "body"
          }
        ],
        "prompts": [
          "轉頭看看鏡子",
          "把頭髮梳整齊",
          "把臉洗乾淨",
          "換上乾淨外衣"
        ],
        "focus": [
          34,
          45,
          45,
          45,
          44
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "protectedRegions": [
          {
            "x": 44,
            "y": 38,
            "width": 16,
            "ratio": 1.2
          }
        ],
        "traceCurrentOnly": true,
        "tracePrompt": "沿路線慢慢擦掃",
        "retry": "再看看目前的工具和目標。",
        "regions": {
          "hair": {
            "left": 39,
            "right": 45,
            "top": 16,
            "bottom": 30
          },
          "face": {
            "left": 40,
            "right": 46,
            "top": 34,
            "bottom": 48
          },
          "body": {
            "left": 40,
            "right": 46,
            "top": 59,
            "bottom": 73
          }
        }
      },
      "meter": [
        {
          "state": 2,
          "level": 1
        },
        {
          "state": 2,
          "level": 1
        },
        {
          "state": 2,
          "level": 1
        },
        {
          "state": 2,
          "level": 1
        },
        {
          "state": 2,
          "level": 1
        }
      ],
      "beats": {
        "intro": [
          {
            "para": 9,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "08a50f0a",
              "36e6c2b8"
            ]
          }
        ],
        "act": {
          "demo": false
        },
        "result": {
          "view": "work",
          "duration": 1800
        },
        "read": [
          {
            "para": 9,
            "sentences": [
              2,
              3,
              4
            ],
            "sha": [
              "11246e5d",
              "fa8a6726",
              "fba1ea12"
            ]
          },
          {
            "para": 9,
            "sentences": [
              5,
              6,
              7,
              8,
              9
            ],
            "sha": [
              "298ed1e3",
              "f4a75e1a",
              "f35d6367",
              "26bf9199",
              "60aa2140"
            ]
          }
        ]
      },
      "clues": [
        {
          "id": "flower-evidence-4",
          "refs": [
            {
              "para": 9,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "08a50f0a",
                "36e6c2b8"
              ]
            },
            {
              "para": 9,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "11246e5d",
                "fa8a6726",
                "fba1ea12"
              ]
            },
            {
              "para": 9,
              "sentences": [
                5,
                6,
                7,
                8,
                9
              ],
              "sha": [
                "298ed1e3",
                "f4a75e1a",
                "f35d6367",
                "26bf9199",
                "60aa2140"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "flower-word",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "哪個語詞和「不相稱」意思相近？",
          "options": [
            "格格不入",
            "乾乾淨淨",
            "充滿生意"
          ],
          "answer": 0,
          "why": [
            "符合課文線索。",
            "再比較課文中的原因。",
            "再回想他看到的景象。"
          ],
          "hints": [
            "回想這一幕。",
            "找出他看到的線索。",
            "再比較各個選項。"
          ],
          "explanation": "格格不入",
          "refs": [
            {
              "para": 5,
              "sentences": [
                2
              ],
              "sha": [
                "682b537d"
              ]
            },
            {
              "para": 9,
              "sentences": [
                4
              ],
              "sha": [
                "fba1ea12"
              ]
            }
          ]
        },
        {
          "id": "flower-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "排出他改變的順序",
          "options": [
            "洗花瓶",
            "整理桌子",
            "清理院子",
            "梳洗自己"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "符合課文線索。",
            "再比較課文中的原因。",
            "再回想他看到的景象。"
          ],
          "hints": [
            "回想這一幕。",
            "找出他看到的線索。",
            "再比較各個選項。"
          ],
          "explanation": "從花瓶、桌子、院子，最後回到自己。",
          "refs": [
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "085eca59",
                "a9a81500",
                "682b537d",
                "7abc0386",
                "1d0a023c",
                "b6bbc524"
              ]
            },
            {
              "para": 6,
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
                "056ff8b2",
                "d77306e8",
                "0a1acd27",
                "4beb8a05",
                "d749af6b",
                "50372e0d",
                "c4f5852b"
              ]
            },
            {
              "para": 8,
              "sentences": [
                5,
                6
              ],
              "sha": [
                "91f27d62",
                "231a6789"
              ]
            },
            {
              "para": 9,
              "sentences": [
                5,
                6,
                7,
                8,
                9
              ],
              "sha": [
                "298ed1e3",
                "f4a75e1a",
                "f35d6367",
                "26bf9199",
                "60aa2140"
              ]
            }
          ],
          "initialOrder": [
            2,
            0,
            3,
            1
          ],
          "lockOrderSelections": true
        },
        {
          "id": "flower-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他梳洗打扮，要用全新的自己過每一天",
            "屋裡有一面鏡子",
            "他換了衣服"
          ],
          "answer": 0,
          "why": [
            "連起人物和這一幕的主要事件。",
            "這是細節，還沒說出這一幕的重點。",
            "這是細節，還沒連起主要的改變。"
          ],
          "hints": [
            "回想這一幕。",
            "找出他看到的線索。",
            "再比較各個選項。"
          ],
          "explanation": "他梳洗打扮，要用全新的自己過每一天",
          "refs": [
            {
              "para": 9,
              "sentences": [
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
                "11246e5d",
                "fa8a6726",
                "fba1ea12",
                "298ed1e3",
                "f4a75e1a",
                "f35d6367",
                "26bf9199",
                "60aa2140"
              ]
            }
          ],
          "summaryImages": [
            "sprites/summary-new-self.webp",
            "sprites/summary-mirror.webp",
            "sprites/summary-jacket.webp"
          ]
        }
      ],
      "strategies": [],
      "timeline": [
        {
          "kind": "intro",
          "refs": [
            {
              "para": 9,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "08a50f0a",
                "36e6c2b8"
              ]
            }
          ],
          "imageIndex": 0,
          "hideOperations": true
        },
        {
          "kind": "act",
          "untilStep": 1,
          "imageIndex": 0
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 9,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "11246e5d",
                "fa8a6726",
                "fba1ea12"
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
          "kind": "result",
          "imageIndex": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 9,
              "sentences": [
                5,
                6,
                7,
                8,
                9
              ],
              "sha": [
                "298ed1e3",
                "f4a75e1a",
                "f35d6367",
                "26bf9199",
                "60aa2140"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "question",
          "imageIndex": 2
        }
      ]
    }
  ]
};
