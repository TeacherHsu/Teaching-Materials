// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG2H05",
  "version": 1,
  "title": "笑容回來了",
  "gateTitle": "走進明光的故事",
  "introduction": "觀察場景，跟著故事一步一步動手。",
  "assetBase": "assets/situation/115BG2H05/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    6,
    7,
    8,
    4
  ],
  "sentenceCount": 25,
  "storySentenceCount": 25,
  "excludedUnits": [],
  "summaryLast": true,
  "speakers": {
    "1:0": "明光",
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
    "3:0": "",
    "3:1": "",
    "3:2": "明光",
    "3:3": "明光",
    "3:4": "明光",
    "3:5": "明光",
    "3:6": "",
    "3:7": "",
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第2、6、8題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "",
    "character": "明光",
    "context": "你用明光的眼睛和雙手，走進這個故事。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "明光的心情",
    "subject": "明光",
    "states": [
      "笑容也越來越少",
      "覺得好親切",
      "心情變好了"
    ],
    "faces": [
      "😟",
      "😊",
      "😄"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 1,
        "n": 5,
        "state": 0,
        "level": 1
      },
      {
        "para": 2,
        "n": 4,
        "state": 1,
        "level": 2
      },
      {
        "para": 4,
        "n": 1,
        "state": 2,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "明光只換了說話的方式，就有很大的改變。說說看，你聽到哪一句話會想幫忙？"
    ]
  ],
  "ending": {
    "title": "笑容回來了",
    "refs": [
      {
        "para": 4,
        "sentences": [
          2,
          3
        ],
        "sha": [
          "41cc9439",
          "ff82a256"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "smile-1",
      "act": 1,
      "title": "教室的回收角",
      "goal": "找出亂丟的紙盒",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H05/",
      "art": {
        "images": [
          "corner-messy.webp",
          "point.webp",
          "away.webp"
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
          1
        ],
        "actStepImages": [
          0,
          0,
          1,
          1
        ],
        "resultImage": 2
      },
      "operation": {
        "type": "observe",
        "steps": [
          "find",
          "put",
          "faces"
        ],
        "objects": [
          {
            "action": "find",
            "label": "地上的紙盒",
            "x": 50,
            "y": 80,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "carton",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "put",
            "label": "把紙盒放回紙類箱",
            "x": 50,
            "y": 80,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "carton",
            "region": "paper",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "put-target",
            "label": "綠色的紙類箱",
            "x": 44,
            "y": 56,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "paper",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "faces",
            "label": "同學的臉",
            "x": 49,
            "y": 37,
            "width": 13,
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
          "找出亂丟的紙盒",
          "把紙盒放回綠色箱子",
          "看看同學的臉"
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
          "paper": {
            "left": 40.5,
            "right": 47.5,
            "top": 44,
            "bottom": 66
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
          "level": 0
        }
      ],
      "beats": {
        "intro": [
          {
            "para": 1,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "48af0b8c",
              "69fd3de7"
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
              2
            ],
            "sha": [
              "f57d689a"
            ]
          },
          {
            "para": 1,
            "sentences": [
              3,
              4,
              5
            ],
            "sha": [
              "4c4806ed",
              "36da170c",
              "630300a0"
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
          "id": "smile-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "48af0b8c",
                "69fd3de7"
              ]
            },
            {
              "para": 1,
              "sentences": [
                2
              ],
              "sha": [
                "f57d689a"
              ]
            },
            {
              "para": 1,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "4c4806ed",
                "36da170c",
                "630300a0"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "smile-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "明光常大叫，同學不敢跟他說話",
            "紙盒放進回收箱"
          ],
          "answer": 0,
          "why": [
            "這張卡說出明光做了什麼，還有同學怎麼了。",
            "放紙盒是小動作，沒有說到同學怎麼了。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "明光常大叫，同學不敢跟他說話",
          "refs": [
            {
              "para": 1,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "f57d689a",
                "4c4806ed",
                "36da170c"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-afraid.webp",
            "sprites/summary-box.webp"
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
                1
              ],
              "sha": [
                "48af0b8c",
                "69fd3de7"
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
                2
              ],
              "sha": [
                "f57d689a"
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
                3,
                4,
                5
              ],
              "sha": [
                "4c4806ed",
                "36da170c",
                "630300a0"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "strategy",
          "id": "smile-cause",
          "imageIndex": 1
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
      "strategies": [
        {
          "id": "smile-cause",
          "type": "causeEffect",
          "prompt": "同學為什麼不敢說話？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "看看明光的手。他常常怎麼對同學說話？",
          "explanation": "明光常指著同學大叫，同學就不敢跟他說話。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "f57d689a",
                "4c4806ed",
                "36da170c"
              ]
            }
          ],
          "options": [
            {
              "label": "他指著同學大叫",
              "x": 55.5,
              "y": 67,
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    2
                  ],
                  "sha": [
                    "f57d689a"
                  ]
                }
              ]
            },
            {
              "label": "地上有紙盒",
              "x": 42.5,
              "y": 70,
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    1
                  ],
                  "sha": [
                    "69fd3de7"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 1,
        "n": 5
      }
    },
    {
      "id": "smile-2",
      "act": 2,
      "title": "看愛心媽媽怎麼做",
      "goal": "走近愛心媽媽",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H05/",
      "art": {
        "images": [
          "away.webp",
          "mama-far.webp",
          "mama-sort.webp",
          "mama-smile.webp"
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
          2,
          2,
          3
        ],
        "actStepImages": [
          1,
          2,
          2,
          3
        ],
        "resultImage": 3
      },
      "operation": {
        "type": "observe",
        "steps": [
          "walk",
          "watch",
          "face"
        ],
        "objects": [
          {
            "action": "walk",
            "label": "走近愛心媽媽",
            "x": 50,
            "y": 48,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": true,
            "viewMotion": "approach",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "watch",
            "label": "愛心媽媽的手",
            "x": 37,
            "y": 68,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": true,
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "face",
            "label": "愛心媽媽的臉",
            "x": 48.5,
            "y": 28,
            "width": 11,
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
          "走近愛心媽媽",
          "看看她怎麼分類",
          "看看她的臉"
        ],
        "focus": [
          50,
          42,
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
        }
      ],
      "beats": {
        "intro": [
          {
            "para": 2,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "87370b3d",
              "249a2cc1"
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
              2
            ],
            "sha": [
              "83791c2c"
            ]
          },
          {
            "para": 2,
            "sentences": [
              3,
              4,
              5,
              6
            ],
            "sha": [
              "1426e867",
              "63da38e4",
              "d749af6b",
              "e9603fe1"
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
          "id": "smile-evidence-2",
          "refs": [
            {
              "para": 2,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "87370b3d",
                "249a2cc1"
              ]
            },
            {
              "para": 2,
              "sentences": [
                2
              ],
              "sha": [
                "83791c2c"
              ]
            },
            {
              "para": 2,
              "sentences": [
                3,
                4,
                5,
                6
              ],
              "sha": [
                "1426e867",
                "63da38e4",
                "d749af6b",
                "e9603fe1"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "smile-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "明光發現愛心媽媽總是帶著笑容",
            "明光想換工作"
          ],
          "answer": 0,
          "why": [
            "這張卡說出明光看到了什麼，他因此有了想法。",
            "想換工作是他一開始的想法，不是最重要的發現。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "明光發現愛心媽媽總是帶著笑容",
          "refs": [
            {
              "para": 2,
              "sentences": [
                2,
                3,
                4,
                5,
                6
              ],
              "sha": [
                "83791c2c",
                "1426e867",
                "63da38e4",
                "d749af6b",
                "e9603fe1"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-mama.webp",
            "sprites/summary-job.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "intro",
          "refs": [
            {
              "para": 2,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "87370b3d",
                "249a2cc1"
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
              "para": 2,
              "sentences": [
                2
              ],
              "sha": [
                "83791c2c"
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
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                3,
                4,
                5,
                6
              ],
              "sha": [
                "1426e867",
                "63da38e4",
                "d749af6b",
                "e9603fe1"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "strategy",
          "id": "smile-emotion",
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
          "id": "smile-emotion",
          "type": "emotionClue",
          "prompt": "哪裡讓他覺得親切？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "找找看，她的臉上有什麼？",
          "refs": [
            {
              "para": 2,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "1426e867",
                "63da38e4"
              ]
            },
            {
              "para": 2,
              "sentences": [
                2
              ],
              "sha": [
                "83791c2c"
              ]
            }
          ],
          "options": [
            {
              "label": "愛心媽媽的笑容",
              "x": 48.5,
              "y": 44,
              "states": [
                1
              ],
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    3
                  ],
                  "sha": [
                    "1426e867"
                  ]
                }
              ]
            },
            {
              "label": "回收箱",
              "x": 44,
              "y": 70,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    2
                  ],
                  "sha": [
                    "83791c2c"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "smile-3",
      "act": 3,
      "title": "換一種說法",
      "goal": "選一張說話卡",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H05/",
      "art": {
        "images": [
          "mates-wait.webp",
          "together.webp",
          "corner-tidy.webp"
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
          1
        ],
        "actStepImages": [
          0,
          0,
          0,
          0,
          0,
          1
        ],
        "resultImage": 2
      },
      "operation": {
        "type": "observe",
        "steps": [
          "say",
          "paper",
          "bottle",
          "can",
          "carry"
        ],
        "collect": [
          "paper",
          "bottle",
          "can"
        ],
        "objects": [
          {
            "action": "say",
            "label": "帶著微笑好好說",
            "x": 45,
            "y": 80,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "card-kind",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "scold",
            "label": "大聲指責",
            "x": 55,
            "y": 80,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "card-scold",
            "returnOnTap": "換一張說說看",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "paper",
            "label": "紙盒",
            "x": 56,
            "y": 84,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "carton",
            "region": "paper",
            "fromStep": 1,
            "toStep": 3
          },
          {
            "action": "bottle",
            "label": "寶特瓶",
            "x": 44,
            "y": 84,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "bottle",
            "region": "bottle",
            "fromStep": 1,
            "toStep": 3
          },
          {
            "action": "can",
            "label": "鐵罐",
            "x": 50,
            "y": 84,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "can",
            "region": "can",
            "fromStep": 1,
            "toStep": 3
          },
          {
            "action": "paper-target",
            "label": "紙類箱",
            "cardLabel": "紙類",
            "audioOffset": [0, 13],
            "x": 44,
            "y": 56,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "paper",
            "fromStep": 1,
            "toStep": 3
          },
          {
            "action": "can-target",
            "label": "金屬箱",
            "cardLabel": "金屬",
            "audioOffset": [0, 13],
            "x": 50,
            "y": 56,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "can",
            "fromStep": 1,
            "toStep": 3
          },
          {
            "action": "bottle-target",
            "label": "塑膠箱",
            "cardLabel": "塑膠",
            "audioOffset": [0, 13],
            "x": 56,
            "y": 56,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "bottle",
            "fromStep": 1,
            "toStep": 3
          },
          {
            "action": "carry",
            "label": "裝滿紙的箱子",
            "x": 50,
            "y": 84,
            "width": 10,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "box",
            "region": "side",
            "fromStep": 4,
            "toStep": 4
          },
          {
            "action": "carry-target",
            "label": "同學身邊",
            "x": 60,
            "y": 48,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "side",
            "fromStep": 4,
            "toStep": 4
          }
        ],
        "prompts": [
          "選一張說話卡",
          "把回收物放對箱子",
          "把回收物放對箱子",
          "把回收物放對箱子",
          "幫同學搬箱子"
        ],
        "focus": [
          50,
          50,
          50,
          50,
          54,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {
          "paper": {
            "left": 41,
            "right": 47,
            "top": 44,
            "bottom": 66
          },
          "can": {
            "left": 47,
            "right": 53,
            "top": 44,
            "bottom": 66
          },
          "bottle": {
            "left": 53,
            "right": 59,
            "top": 44,
            "bottom": 66
          },
          "side": {
            "left": 57,
            "right": 63,
            "top": 36,
            "bottom": 60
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
              5
            ],
            "sha": [
              "67fac93b",
              "fc76db3e",
              "a039aedf",
              "d75f25df",
              "047fdd3f",
              "0407beab"
            ]
          },
          {
            "para": 3,
            "sentences": [
              6,
              7
            ],
            "sha": [
              "64bb710d",
              "728be773"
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
          "id": "smile-evidence-3",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "67fac93b",
                "fc76db3e",
                "a039aedf",
                "d75f25df",
                "047fdd3f",
                "0407beab"
              ]
            },
            {
              "para": 3,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "64bb710d",
                "728be773"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "smile-change",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "明光後來怎麼做？",
          "options": [
            "好好說，還動手幫忙",
            "請老師處理",
            "換了別的工作"
          ],
          "answer": 0,
          "why": [
            "他請同學一起合作，還親自動手幫忙。",
            "課文沒有說他請老師處理，是他自己試著說。",
            "他想過換工作，可是後來沒有換，改的是說話的方式。"
          ],
          "hints": [
            "想想剛才選的說話卡。",
            "他說完話以後，手在做什麼？",
            "讀第3段，找出他說的話和做的事。"
          ],
          "explanation": "他請同學一起合作，還親自動手幫忙。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                4
              ],
              "sha": [
                "047fdd3f"
              ]
            },
            {
              "para": 3,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "64bb710d",
                "728be773"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "smile-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "明光好好說話，也動手幫忙",
            "鐵罐可以回收"
          ],
          "answer": 0,
          "why": [
            "這張卡說出明光改變了什麼。",
            "鐵罐是一樣回收物，沒有說到明光的改變。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "明光好好說話，也動手幫忙",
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
                7
              ],
              "sha": [
                "fc76db3e",
                "a039aedf",
                "d75f25df",
                "047fdd3f",
                "0407beab",
                "64bb710d",
                "728be773"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-help.webp",
            "sprites/summary-can.webp"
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
                2,
                3,
                4,
                5
              ],
              "sha": [
                "67fac93b",
                "fc76db3e",
                "a039aedf",
                "d75f25df",
                "047fdd3f",
                "0407beab"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "smile-predict",
          "imageIndex": 0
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
                6,
                7
              ],
              "sha": [
                "64bb710d",
                "728be773"
              ]
            }
          ],
          "imageIndex": 1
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
      "strategies": [
        {
          "id": "smile-predict",
          "type": "predict",
          "prompt": "同學聽了會怎麼樣？",
          "options": [
            "願意跟他說話",
            "還是不敢說話",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 4,
            "n": 3
          },
          "refs": [
            {
              "para": 3,
              "sentences": [
                4
              ],
              "sha": [
                "047fdd3f"
              ]
            },
            {
              "para": 4,
              "sentences": [
                3
              ],
              "sha": [
                "ff82a256"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "smile-4",
      "act": 4,
      "title": "笑容回來了",
      "goal": "跟同學打招呼",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H05/",
      "art": {
        "images": [
          "near.webp",
          "chat.webp",
          "sunny.webp"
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
          "greet",
          "talk",
          "look"
        ],
        "objects": [
          {
            "action": "greet",
            "label": "揮揮手",
            "x": 50,
            "y": 86,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "wave",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "talk",
            "label": "說說笑笑",
            "x": 50,
            "y": 86,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "talk",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "look",
            "label": "大家的臉",
            "x": 50,
            "y": 36,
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
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "跟同學打招呼",
          "跟同學說說笑笑",
          "看看大家的臉"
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
          "state": 1,
          "level": 2
        }
      ],
      "beats": {
        "intro": [
          {
            "para": 4,
            "sentences": [
              0
            ],
            "sha": [
              "994ed35b"
            ]
          }
        ],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 4,
            "sentences": [
              1,
              2
            ],
            "sha": [
              "4e79fc57",
              "41cc9439"
            ]
          },
          {
            "para": 4,
            "sentences": [
              3
            ],
            "sha": [
              "ff82a256"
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
          "id": "smile-evidence-4",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0
              ],
              "sha": [
                "994ed35b"
              ]
            },
            {
              "para": 4,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "4e79fc57",
                "41cc9439"
              ]
            },
            {
              "para": 4,
              "sentences": [
                3
              ],
              "sha": [
                "ff82a256"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "smile-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "同學不敢跟明光說話",
            "明光看愛心媽媽怎麼做",
            "明光換一種說法",
            "大家都笑了"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "一開始，同學不敢跟他說話。",
            "他先看愛心媽媽，才有了想法。",
            "有了想法以後，他才改變說法。",
            "他改變以後，大家才露出笑容。"
          ],
          "hints": [
            "先找一開始的麻煩和最後的結果。",
            "他是先看愛心媽媽，還是先改變說法？",
            "按麻煩、觀察、改變、結果排一排。"
          ],
          "explanation": "先遇到麻煩，再觀察別人，然後改變說法，最後大家都笑了。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                4
              ],
              "sha": [
                "36da170c"
              ]
            },
            {
              "para": 2,
              "sentences": [
                2
              ],
              "sha": [
                "83791c2c"
              ]
            },
            {
              "para": 3,
              "sentences": [
                1
              ],
              "sha": [
                "fc76db3e"
              ]
            },
            {
              "para": 4,
              "sentences": [
                3
              ],
              "sha": [
                "ff82a256"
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
          "id": "smile-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "明光的心情變好，大家也笑了",
            "陽光照進教室"
          ],
          "answer": 0,
          "why": [
            "這張卡說出明光和同學最後怎麼了。",
            "課文用陽光來比喻笑容，不是最重要的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "明光的心情變好，大家也笑了",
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
                "994ed35b",
                "4e79fc57",
                "41cc9439",
                "ff82a256"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-happy.webp",
            "sprites/summary-sunlight.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "intro",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0
              ],
              "sha": [
                "994ed35b"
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
              "para": 4,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "4e79fc57",
                "41cc9439"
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
              "para": 4,
              "sentences": [
                3
              ],
              "sha": [
                "ff82a256"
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
      "strategies": []
    }
  ]
};
