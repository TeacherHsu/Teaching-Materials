// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG4K12",
  "version": 1,
  "title": "如來佛的手掌心",
  "gateTitle": "走進孫悟空的故事",
  "introduction": "觀察場景，跟著故事一步一步動手。",
  "assetBase": "assets/situation/115BG4K12/",
  "paragraphCounts": [
    9,
    8,
    2,
    7,
    4,
    15,
    5,
    4,
    8,
    2
  ],
  "sentenceCount": 64,
  "storySentenceCount": 64,
  "excludedUnits": [],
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
    "2:5": "",
    "2:6": "",
    "2:7": "遠處的聲音",
    "3:0": "孫悟空",
    "3:1": "孫悟空",
    "4:0": "如來佛",
    "4:1": "如來佛",
    "4:2": "如來佛",
    "4:3": "如來佛",
    "4:4": "如來佛",
    "4:5": "如來佛",
    "4:6": "如來佛",
    "5:0": "孫悟空",
    "5:1": "孫悟空",
    "5:2": "孫悟空",
    "5:3": "",
    "6:0": "",
    "6:1": "",
    "6:2": "",
    "6:3": "",
    "6:4": "",
    "6:5": "",
    "6:6": "",
    "6:7": "",
    "6:8": "",
    "6:9": "",
    "6:10": "",
    "6:11": "",
    "6:12": "",
    "6:13": "",
    "6:14": "",
    "7:0": "",
    "7:1": "",
    "7:2": "孫悟空",
    "7:3": "孫悟空",
    "7:4": "孫悟空",
    "8:0": "如來佛",
    "8:1": "如來佛",
    "8:2": "如來佛",
    "8:3": "",
    "9:0": "",
    "9:1": "",
    "9:2": "",
    "9:3": "",
    "9:4": "",
    "9:5": "",
    "9:6": "",
    "9:7": "",
    "10:0": "",
    "10:1": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第3、5、8、10題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "",
    "character": "孫悟空",
    "context": "你用孫悟空的眼睛和雙手，走進這個故事。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "我的心情",
    "subject": "我",
    "states": [
      "洋洋得意",
      "自豪",
      "不敢相信"
    ],
    "faces": [
      "😎",
      "😤",
      "😲"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 2,
        "n": 5,
        "state": 0,
        "level": 1
      },
      {
        "para": 5,
        "n": 3,
        "state": 1,
        "level": 2
      },
      {
        "para": 9,
        "n": 0,
        "state": 2,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "這一課先寫結果，再回頭說原因。說說看，這樣寫讓你想知道什麼？"
    ]
  ],
  "ending": {
    "title": "逃不出的手掌心",
    "refs": [
      {
        "para": 9,
        "sentences": [
          0,
          1
        ],
        "sha": [
          "76956576",
          "72081d2f"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "palm-1",
      "act": 1,
      "title": "大鬧天宮",
      "goal": "抬頭看看天空",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K12/",
      "art": {
        "images": [
          "sky.webp",
          "sea-calm.webp",
          "sea-wave.webp",
          "gate-closed.webp",
          "gate-open.webp",
          "buddha-far.webp"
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
          4
        ],
        "actStepImages": [
          0,
          1,
          3,
          4
        ],
        "memoryImages": [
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
          "look",
          "wave",
          "gate"
        ],
        "objects": [
          {
            "action": "look",
            "label": "抬頭望天空",
            "x": 50,
            "y": 30,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "viewMotion": "lookUp",
            "tapCue": true,
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "wave",
            "label": "揮棒掀起浪",
            "x": 45,
            "y": 76,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "staff-hand",
            "path": [
              [
                45,
                76
              ],
              [
                50,
                68
              ],
              [
                55,
                76
              ]
            ],
            "tolerance": 6,
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "gate",
            "label": "推開天宮門",
            "x": 50,
            "y": 62,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "viewMotion": "approach",
            "tapCue": true,
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "抬頭看看天空",
          "揮動金箍棒",
          "推開天宮的大門"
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
        "tracePrompt": "沿著路線揮棒",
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
              "d9b3bffe",
              "8bb96b27",
              "0dc4f53a",
              "ce19f71f"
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
              4,
              5,
              6,
              7,
              8
            ],
            "sha": [
              "f04c214b",
              "78941e1c",
              "e6207ac8",
              "4459d3cd",
              "6d1da073"
            ]
          },
          {
            "para": 2,
            "sentences": [
              0
            ],
            "sha": [
              "b5f67148"
            ]
          },
          {
            "para": 2,
            "sentences": [
              1
            ],
            "sha": [
              "398fa6b1"
            ]
          },
          {
            "para": 2,
            "sentences": [
              2,
              3,
              4,
              5
            ],
            "sha": [
              "c2bcfdbf",
              "a930d7e0",
              "f78aa028",
              "cda4eaa4"
            ]
          },
          {
            "para": 2,
            "sentences": [
              6,
              7
            ],
            "sha": [
              "48e41052",
              "976f5a44"
            ]
          },
          {
            "para": 3,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "0f6a6050",
              "e8657006"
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
          "id": "palm-evidence-1",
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
                "d9b3bffe",
                "8bb96b27",
                "0dc4f53a",
                "ce19f71f"
              ]
            },
            {
              "para": 1,
              "sentences": [
                4,
                5,
                6,
                7,
                8
              ],
              "sha": [
                "f04c214b",
                "78941e1c",
                "e6207ac8",
                "4459d3cd",
                "6d1da073"
              ]
            },
            {
              "para": 2,
              "sentences": [
                0
              ],
              "sha": [
                "b5f67148"
              ]
            },
            {
              "para": 2,
              "sentences": [
                1
              ],
              "sha": [
                "398fa6b1"
              ]
            },
            {
              "para": 2,
              "sentences": [
                2,
                3,
                4,
                5
              ],
              "sha": [
                "c2bcfdbf",
                "a930d7e0",
                "f78aa028",
                "cda4eaa4"
              ]
            },
            {
              "para": 2,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "48e41052",
                "976f5a44"
              ]
            },
            {
              "para": 3,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "0f6a6050",
                "e8657006"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "palm-interrupted",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "好事被打斷，他心情怎麼樣？",
          "options": [
            "不高興",
            "很害怕",
            "很難過"
          ],
          "answer": 0,
          "why": [
            "他質問打斷好事的聲音，表現出不高興。",
            "他沒有退縮，還大聲質問，沒有害怕的線索。",
            "他正在得意，沒有失落難過的線索。"
          ],
          "hints": [
            "回想聲音打斷好事時的反應。",
            "他說話的口氣是退縮還是質問？",
            "讀第2段結尾和第3段，再比較三種心情。"
          ],
          "explanation": "他質問打斷好事的聲音，表現出不高興。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                5,
                6,
                7
              ],
              "sha": [
                "cda4eaa4",
                "48e41052",
                "976f5a44"
              ]
            },
            {
              "para": 3,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "0f6a6050",
                "e8657006"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "palm-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "孫悟空大鬧天宮，如來佛來收服他",
            "他想念筋斗雲",
            "遠處傳來聲音"
          ],
          "answer": 0,
          "why": [
            "這張卡連起孫悟空大鬧天宮與如來佛前來的主要事件。",
            "想念筋斗雲是開頭的心情，沒有說出大鬧天宮的事件。",
            "聲音是如來佛出場的線索，沒有連起這一幕的主要事件。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找同時說出人物和事件的卡。",
            "小動作、顏色或聲音都是細節。"
          ],
          "explanation": "孫悟空大鬧天宮，如來佛來收服他",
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
                6,
                7
              ],
              "sha": [
                "b5f67148",
                "398fa6b1",
                "c2bcfdbf",
                "a930d7e0",
                "f78aa028",
                "cda4eaa4",
                "48e41052",
                "976f5a44"
              ]
            },
            {
              "para": 3,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "0f6a6050",
                "e8657006"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-heaven.webp",
            "sprites/summary-cloud.webp",
            "sprites/summary-voice.webp"
          ]
        }
      ],
      "strategies": [],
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
                "d9b3bffe",
                "8bb96b27",
                "0dc4f53a",
                "ce19f71f"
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
                4,
                5,
                6,
                7,
                8
              ],
              "sha": [
                "f04c214b",
                "78941e1c",
                "e6207ac8",
                "4459d3cd",
                "6d1da073"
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
                0
              ],
              "sha": [
                "b5f67148"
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
                1
              ],
              "sha": [
                "398fa6b1"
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
                2,
                3,
                4,
                5
              ],
              "sha": [
                "c2bcfdbf",
                "a930d7e0",
                "f78aa028",
                "cda4eaa4"
              ]
            }
          ],
          "imageIndex": 4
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
                "48e41052",
                "976f5a44"
              ]
            },
            {
              "para": 3,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "0f6a6050",
                "e8657006"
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
      "meterRevealAt": {
        "para": 2,
        "n": 5
      }
    },
    {
      "id": "palm-2",
      "act": 2,
      "title": "打賭出發",
      "goal": "站上雲準備出發",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K12/",
      "art": {
        "images": [
          "buddha-meet.webp",
          "buddha-far.webp",
          "palm-clouds.webp",
          "west-flight.webp",
          "pillars.webp"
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
          2,
          2,
          3
        ],
        "actStepImages": [
          1,
          1,
          1,
          2,
          2,
          3
        ],
        "memoryImages": [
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
          "swing",
          "ride",
          "jump",
          "chant",
          "fly"
        ],
        "objects": [
          {
            "action": "swing",
            "label": "甩金箍棒",
            "x": 45,
            "y": 84,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "staff-hand",
            "path": [
              [
                45,
                84
              ],
              [
                50,
                76
              ],
              [
                55,
                84
              ]
            ],
            "tolerance": 6,
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "ride",
            "label": "站上筋斗雲",
            "x": 50,
            "y": 82,
            "width": 13,
            "ratio": 0.85,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "cloud",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "jump",
            "label": "跳到掌心",
            "x": 50,
            "y": 40,
            "width": 10,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "viewMotion": "jump",
            "tapCue": "below",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "chant",
            "label": "念咒語",
            "x": 50,
            "y": 76,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "chant",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "fly",
            "label": "往西方飛",
            "x": 50,
            "y": 84,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "cloud",
            "region": "sun",
            "fromStep": 4,
            "toStep": 4
          },
          {
            "action": "fly-target",
            "label": "把物件移到這裡",
            "x": 50,
            "y": 45,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "sun",
            "fromStep": 4,
            "toStep": 4
          }
        ],
        "prompts": [
          "甩一甩金箍棒",
          "站上筋斗雲",
          "跳到如來佛的掌心",
          "念一念咒語",
          "朝著西方飛去"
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
        "tracePrompt": "沿著路線揮棒",
        "retry": "再看看目前的物件和目標。",
        "regions": {
          "sun": {
            "left": 44,
            "right": 56,
            "top": 36,
            "bottom": 54
          }
        }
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
        },
        {
          "state": 0,
          "level": 1
        }
      ],
      "beats": {
        "intro": [
          {
            "para": 4,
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
              "a926ff8b",
              "092c16c6",
              "f028e00d",
              "ab088caa",
              "390945e5",
              "6894ee72",
              "ea76065f"
            ]
          }
        ],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 5,
            "sentences": [
              0,
              1,
              2,
              3
            ],
            "sha": [
              "78465e14",
              "2a6c3352",
              "70b37911",
              "b313dae2"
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
              "9ca5932c",
              "7ac351b1",
              "3311b471"
            ]
          },
          {
            "para": 6,
            "sentences": [
              3,
              4,
              5
            ],
            "sha": [
              "6cdcd387",
              "4f1d82c5",
              "15770f8c"
            ]
          },
          {
            "para": 6,
            "sentences": [
              6,
              7
            ],
            "sha": [
              "ecf729b5",
              "02361558"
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
          "id": "palm-evidence-2",
          "refs": [
            {
              "para": 4,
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
                "a926ff8b",
                "092c16c6",
                "f028e00d",
                "ab088caa",
                "390945e5",
                "6894ee72",
                "ea76065f"
              ]
            },
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "78465e14",
                "2a6c3352",
                "70b37911",
                "b313dae2"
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
                "9ca5932c",
                "7ac351b1",
                "3311b471"
              ]
            },
            {
              "para": 6,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "6cdcd387",
                "4f1d82c5",
                "15770f8c"
              ]
            },
            {
              "para": 6,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "ecf729b5",
                "02361558"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "palm-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "兩人打賭，孫悟空要飛出手掌心",
            "他甩了甩金箍棒",
            "他念了咒語"
          ],
          "answer": 0,
          "why": [
            "這張卡連起打賭與孫悟空出發的目的。",
            "甩棒只是出發前的小動作，沒有說出打賭的目的。",
            "念咒語只是出發的一個動作，沒有說出打賭的目的。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找同時說出人物和事件的卡。",
            "小動作、顏色或聲音都是細節。"
          ],
          "explanation": "兩人打賭，孫悟空要飛出手掌心",
          "refs": [
            {
              "para": 4,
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
                "a926ff8b",
                "092c16c6",
                "f028e00d",
                "ab088caa",
                "390945e5",
                "6894ee72",
                "ea76065f"
              ]
            },
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "78465e14",
                "2a6c3352",
                "70b37911",
                "b313dae2"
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
                6,
                7
              ],
              "sha": [
                "9ca5932c",
                "7ac351b1",
                "3311b471",
                "6cdcd387",
                "4f1d82c5",
                "15770f8c",
                "ecf729b5",
                "02361558"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-bet.webp",
            "sprites/summary-staff.webp",
            "sprites/summary-chant.webp"
          ]
        }
      ],
      "strategies": [
        {
          "id": "palm-predict-escape",
          "type": "predict",
          "prompt": "他逃得出手掌心嗎？",
          "options": [
            "逃得出",
            "逃不出",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 10,
            "n": 1
          },
          "refs": [
            {
              "para": 4,
              "sentences": [
                3
              ],
              "sha": [
                "ab088caa"
              ]
            },
            {
              "para": 10,
              "sentences": [
                1
              ],
              "sha": [
                "04221200"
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
              "para": 4,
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
                "a926ff8b",
                "092c16c6",
                "f028e00d",
                "ab088caa",
                "390945e5",
                "6894ee72",
                "ea76065f"
              ]
            }
          ],
          "imageIndex": 0,
          "hideOperations": true
        },
        {
          "kind": "strategy",
          "id": "palm-predict-escape",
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
                3
              ],
              "sha": [
                "78465e14",
                "2a6c3352",
                "70b37911",
                "b313dae2"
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
              "para": 6,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "9ca5932c",
                "7ac351b1",
                "3311b471"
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
              "para": 6,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "6cdcd387",
                "4f1d82c5",
                "15770f8c"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "ecf729b5",
                "02361558"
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
      ]
    },
    {
      "id": "palm-3",
      "act": 3,
      "title": "留下記號",
      "goal": "試著飛過大柱",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K12/",
      "art": {
        "images": [
          "pillars.webp",
          "buddha-meet.webp",
          "buddha-smile.webp"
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
        "memoryImages": [
          0,
          1,
          2
        ],
        "sourceLabels": [
          {
            "ref": {
              "para": 6,
              "n": 14,
              "sha": "3d0788d4"
            },
            "quoted": true,
            "x": 46.5,
            "y": 23,
            "width": 7,
            "height": 48,
            "fromStep": 4,
            "toStep": 5,
            "imageIndices": [
              0
            ]
          }
        ],
        "resultImage": 2
      },
      "operation": {
        "type": "observe",
        "steps": [
          "pass",
          "take",
          "blow",
          "write",
          "back"
        ],
        "objects": [
          {
            "action": "pass",
            "label": "試著飛過大柱",
            "x": 51,
            "y": 84,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "cloud",
            "region": "gap",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "take",
            "label": "掏出金箍棒",
            "x": 55.5,
            "y": 84,
            "width": 10,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "staff-tiny",
            "region": "front",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "blow",
            "label": "吹仙氣",
            "x": 50,
            "y": 72,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "staff-tiny",
            "successCount": 1,
            "successText": "✨",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "write",
            "label": "寫字",
            "x": 52,
            "y": 34,
            "width": 11,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush",
            "path": [
              [
                52,
                34
              ],
              [
                52,
                70
              ]
            ],
            "tolerance": 6,
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "back",
            "label": "飛回去",
            "x": 50,
            "y": 86,
            "width": 13,
            "ratio": 0.85,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "cloud",
            "fromStep": 4,
            "toStep": 4
          },
          {
            "action": "pass-target",
            "label": "把物件移到這裡",
            "x": 59,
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
            "region": "gap",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "take-target",
            "label": "把物件移到這裡",
            "x": 50,
            "y": 66,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "front",
            "fromStep": 1,
            "toStep": 1
          }
        ],
        "prompts": [
          "試著飛過大柱",
          "從耳裡掏出金箍棒",
          "吹一口仙氣",
          "在中間的大柱寫字",
          "飛回如來佛面前"
        ],
        "focus": [
          54,
          52,
          50,
          50,
          50,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "tracePrompt": "由上往下寫",
        "retry": "再看看目前的物件和目標。",
        "regions": {
          "gap": {
            "left": 56,
            "right": 62,
            "top": 38,
            "bottom": 58
          },
          "front": {
            "left": 45,
            "right": 55,
            "top": 56,
            "bottom": 76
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
            "para": 6,
            "sentences": [
              8,
              9,
              10
            ],
            "sha": [
              "937853a5",
              "f4207d5f",
              "cdfba333"
            ]
          },
          {
            "para": 6,
            "sentences": [
              11,
              12,
              13
            ],
            "sha": [
              "e8c02214",
              "e89ec2eb",
              "d5782160"
            ]
          },
          {
            "para": 6,
            "sentences": [
              14
            ],
            "sha": [
              "3d0788d4"
            ]
          },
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
              "e8aea1b2",
              "f71fb48d",
              "325eea0c",
              "7abe51bf",
              "cf023cb6"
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
          "id": "palm-evidence-3",
          "refs": [
            {
              "para": 6,
              "sentences": [
                8,
                9,
                10
              ],
              "sha": [
                "937853a5",
                "f4207d5f",
                "cdfba333"
              ]
            },
            {
              "para": 6,
              "sentences": [
                11,
                12,
                13
              ],
              "sha": [
                "e8c02214",
                "e89ec2eb",
                "d5782160"
              ]
            },
            {
              "para": 6,
              "sentences": [
                14
              ],
              "sha": [
                "3d0788d4"
              ]
            },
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
                "e8aea1b2",
                "f71fb48d",
                "325eea0c",
                "7abe51bf",
                "cf023cb6"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "palm-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他以為到了盡頭，在柱子上寫字",
            "大柱是淡橘色的",
            "毛筆是金箍棒變的"
          ],
          "answer": 0,
          "why": [
            "這張卡連起孫悟空的判斷與留下記號的行動。",
            "顏色是大柱的細節，沒有說出孫悟空做了什麼。",
            "這是毛筆的來源，沒有說出孫悟空用它留下記號。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找同時說出人物和事件的卡。",
            "小動作、顏色或聲音都是細節。"
          ],
          "explanation": "他以為到了盡頭，在柱子上寫字",
          "refs": [
            {
              "para": 6,
              "sentences": [
                6,
                7,
                8,
                9,
                10,
                11,
                12,
                13,
                14
              ],
              "sha": [
                "ecf729b5",
                "02361558",
                "937853a5",
                "f4207d5f",
                "cdfba333",
                "e8c02214",
                "e89ec2eb",
                "d5782160",
                "3d0788d4"
              ]
            },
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
                "e8aea1b2",
                "f71fb48d",
                "325eea0c",
                "7abe51bf",
                "cf023cb6"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-write.webp",
            "sprites/summary-pillars.webp",
            "sprites/summary-brush.webp"
          ]
        }
      ],
      "strategies": [
        {
          "id": "palm-predict-pillars",
          "type": "predict",
          "prompt": "這五根柱子是什麼？",
          "options": [
            "山的柱子",
            "天邊的盡頭",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 9,
            "n": 1
          },
          "refs": [
            {
              "para": 6,
              "sentences": [
                6
              ],
              "sha": [
                "ecf729b5"
              ]
            },
            {
              "para": 9,
              "sentences": [
                1
              ],
              "sha": [
                "72081d2f"
              ]
            }
          ]
        },
        {
          "id": "palm-cause",
          "type": "causeEffect",
          "prompt": "他為什麼以為到盡頭？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "如來佛沒有說。想想他剛才飛得過去嗎？",
          "explanation": "他飛了很久，又過不了大柱，就以為到了盡頭。",
          "refs": [
            {
              "para": 6,
              "sentences": [
                5,
                6,
                7,
                8,
                9,
                10
              ],
              "sha": [
                "15770f8c",
                "ecf729b5",
                "02361558",
                "937853a5",
                "f4207d5f",
                "cdfba333"
              ]
            }
          ],
          "options": [
            {
              "label": "怎麼飛都過不了",
              "x": 50,
              "y": 42,
              "refs": [
                {
                  "para": 6,
                  "sentences": [
                    8
                  ],
                  "sha": [
                    "937853a5"
                  ]
                }
              ]
            },
            {
              "label": "如來佛告訴他的",
              "x": 45,
              "y": 68,
              "refs": [
                {
                  "para": 6,
                  "sentences": [
                    9
                  ],
                  "sha": [
                    "f4207d5f"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "timeline": [
        {
          "kind": "strategy",
          "id": "palm-predict-pillars",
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
                8,
                9,
                10
              ],
              "sha": [
                "937853a5",
                "f4207d5f",
                "cdfba333"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "palm-cause",
          "imageIndex": 0
        },
        {
          "kind": "act",
          "imageIndex": 0,
          "untilStep": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                11,
                12,
                13
              ],
              "sha": [
                "e8c02214",
                "e89ec2eb",
                "d5782160"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "act",
          "imageIndex": 0,
          "untilStep": 4
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                14
              ],
              "sha": [
                "3d0788d4"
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
                "e8aea1b2",
                "f71fb48d",
                "325eea0c",
                "7abe51bf",
                "cf023cb6"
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
      ]
    },
    {
      "id": "palm-4",
      "act": 4,
      "title": "伸到面前的手",
      "goal": "靠近看看手掌",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K12/",
      "art": {
        "images": [
          "buddha-smile.webp",
          "palm-near.webp",
          "mountain-fall.webp",
          "sky.webp"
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
          1
        ],
        "actStepImages": [
          1,
          1,
          1,
          1
        ],
        "memoryImages": [
          0,
          1,
          2
        ],
        "sourceLabels": [
          {
            "ref": {
              "para": 9,
              "n": 1,
              "sha": "72081d2f"
            },
            "quoted": true,
            "x": 47.2,
            "y": 22,
            "width": 5,
            "height": 34,
            "fromStep": 1,
            "toStep": 3,
            "imageIndices": [
              1
            ]
          }
        ],
        "resultImage": 3
      },
      "operation": {
        "type": "observe",
        "steps": [
          "near",
          "find",
          "flee"
        ],
        "objects": [
          {
            "action": "near",
            "label": "靠近看手掌",
            "x": 50,
            "y": 74,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "viewMotion": "approach",
            "tapCue": true,
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "find",
            "label": "找出字",
            "x": 49.7,
            "y": 39,
            "width": 7,
            "ratio": 2.2,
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
            "action": "flee",
            "label": "準備開溜",
            "x": 50,
            "y": 86,
            "width": 13,
            "ratio": 0.85,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "cloud",
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "靠近看看手掌",
          "找出手指上的字",
          "轉身準備開溜"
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
        "tracePrompt": "沿著路線揮棒",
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
            "para": 8,
            "sentences": [
              0,
              1,
              2
            ],
            "sha": [
              "8f040169",
              "048bbf2d",
              "84e2b84b"
            ]
          },
          {
            "para": 8,
            "sentences": [
              3
            ],
            "sha": [
              "8177af4e"
            ]
          }
        ],
        "act": {
          "demo": false
        },
        "read": [
          {
            "para": 9,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "76956576",
              "72081d2f"
            ]
          },
          {
            "para": 9,
            "sentences": [
              2,
              3
            ],
            "sha": [
              "7527ed5b",
              "5ab4235d"
            ]
          },
          {
            "para": 9,
            "sentences": [
              4,
              5,
              6,
              7
            ],
            "sha": [
              "1784086f",
              "653e08ff",
              "b179923f",
              "0c1c037c"
            ]
          },
          {
            "para": 10,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "d092edc6",
              "04221200"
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
          "id": "palm-evidence-4",
          "refs": [
            {
              "para": 8,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "8f040169",
                "048bbf2d",
                "84e2b84b"
              ]
            },
            {
              "para": 8,
              "sentences": [
                3
              ],
              "sha": [
                "8177af4e"
              ]
            },
            {
              "para": 9,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "76956576",
                "72081d2f"
              ]
            },
            {
              "para": 9,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "7527ed5b",
                "5ab4235d"
              ]
            },
            {
              "para": 9,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "1784086f",
                "653e08ff",
                "b179923f",
                "0c1c037c"
              ]
            },
            {
              "para": 10,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "d092edc6",
                "04221200"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "palm-pillars",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "五根大柱其實是什麼？",
          "options": [
            "如來佛的五根手指",
            "西天的高山",
            "天宮的柱子"
          ],
          "answer": 0,
          "why": [
            "記號出現在手指上，連起大柱與手指的關係。",
            "他以為飛到盡頭，看到記號後才發現不是高山。",
            "大柱出現在雲霧間，記號最後出現在手指上，不在天宮。"
          ],
          "hints": [
            "想想大柱上留下了什麼。",
            "回來後，記號出現在哪裡？",
            "比較大柱和手指上相同的記號。"
          ],
          "explanation": "記號出現在手指上，連起大柱與手指的關係。",
          "refs": [
            {
              "para": 6,
              "sentences": [
                6
              ],
              "sha": [
                "ecf729b5"
              ]
            },
            {
              "para": 6,
              "sentences": [
                14
              ],
              "sha": [
                "3d0788d4"
              ]
            },
            {
              "para": 9,
              "sentences": [
                1
              ],
              "sha": [
                "72081d2f"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "palm-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "跳到掌心",
            "在大柱寫下字",
            "發現字在手指上",
            "被壓在山下"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "先出發，才能留下記號。",
            "寫字在出發之後、發現字之前。",
            "飛回去後才發現字的位置。",
            "發現真相後，才被壓在山下。"
          ],
          "hints": [
            "先找出發的動作與最後的結果。",
            "寫下記號，還是發現記號，哪件事先發生？",
            "按跳到掌心、寫字、發現字、最後受困的經過排列。"
          ],
          "explanation": "按出發、寫字、發現真相、最後結果的經過排列。",
          "refs": [
            {
              "para": 6,
              "sentences": [
                2
              ],
              "sha": [
                "3311b471"
              ]
            },
            {
              "para": 6,
              "sentences": [
                14
              ],
              "sha": [
                "3d0788d4"
              ]
            },
            {
              "para": 9,
              "sentences": [
                1
              ],
              "sha": [
                "72081d2f"
              ]
            },
            {
              "para": 10,
              "sentences": [
                1
              ],
              "sha": [
                "04221200"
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
          "id": "palm-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他沒有逃出手掌心，被壓在山下",
            "有一道刺眼的光",
            "如來佛笑了"
          ],
          "answer": 0,
          "why": [
            "這張卡說出孫悟空未能逃出，以及最後被壓住的結果。",
            "光是過程中的一個畫面，沒有說出最後的結果。",
            "笑是如來佛的表情，沒有說出孫悟空最後的遭遇。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找同時說出人物和事件的卡。",
            "小動作、顏色或聲音都是細節。"
          ],
          "explanation": "他沒有逃出手掌心，被壓在山下",
          "refs": [
            {
              "para": 9,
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
                "76956576",
                "72081d2f",
                "7527ed5b",
                "5ab4235d",
                "1784086f",
                "653e08ff",
                "b179923f",
                "0c1c037c"
              ]
            },
            {
              "para": 10,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "d092edc6",
                "04221200"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-mountain.webp",
            "sprites/summary-light.webp",
            "sprites/summary-smile.webp"
          ]
        }
      ],
      "strategies": [
        {
          "id": "palm-emotion",
          "type": "emotionClue",
          "prompt": "他看到什麼才嚇到？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "再看看每根手指",
          "refs": [
            {
              "para": 9,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "76956576",
                "72081d2f"
              ]
            },
            {
              "para": 8,
              "sentences": [
                3
              ],
              "sha": [
                "8177af4e"
              ]
            }
          ],
          "options": [
            {
              "label": "手指上的字",
              "x": 50,
              "y": 60,
              "states": [
                2
              ],
              "refs": [
                {
                  "para": 9,
                  "sentences": [
                    1
                  ],
                  "sha": [
                    "72081d2f"
                  ]
                }
              ]
            },
            {
              "label": "沒有字的手指",
              "x": 42.5,
              "y": 56,
              "refs": [
                {
                  "para": 8,
                  "sentences": [
                    3
                  ],
                  "sha": [
                    "8177af4e"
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
              "para": 8,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "8f040169",
                "048bbf2d",
                "84e2b84b"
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
              "para": 8,
              "sentences": [
                3
              ],
              "sha": [
                "8177af4e"
              ]
            }
          ],
          "imageIndex": 1,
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
              "para": 9,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "76956576",
                "72081d2f"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "strategy",
          "id": "palm-emotion",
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
              "para": 9,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "7527ed5b",
                "5ab4235d"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 9,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "1784086f",
                "653e08ff",
                "b179923f",
                "0c1c037c"
              ]
            },
            {
              "para": 10,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "d092edc6",
                "04221200"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "result",
          "imageIndex": 3
        },
        {
          "kind": "question",
          "imageIndex": 3
        }
      ]
    }
  ]
};
