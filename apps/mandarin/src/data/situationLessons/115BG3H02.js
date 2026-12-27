// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG3H02",
  "version": 1,
  "title": "還差一點",
  "gateTitle": "走進練字的故事",
  "introduction": "你是王獻之。你很想把字練好，跟著他一起寫字、問祕訣，看看他後來發現了什麼。",
  "assetBase": "assets/situation/115BG3H02/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    5,
    8,
    9,
    11,
    2,
    1,
    4,
    6,
    2
  ],
  "sentenceCount": 48,
  "storySentenceCount": 48,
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
    "2:4": "",
    "2:5": "",
    "2:6": "父親",
    "2:7": "父親",
    "3:0": "",
    "3:1": "",
    "3:2": "",
    "3:3": "",
    "3:4": "",
    "3:5": "",
    "3:6": "",
    "3:7": "",
    "3:8": "母親",
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": "",
    "4:4": "",
    "4:5": "",
    "4:6": "",
    "4:7": "",
    "4:8": "",
    "4:9": "母親",
    "4:10": "母親",
    "5:0": "王獻之",
    "5:1": "",
    "6:0": "母親",
    "7:0": "王獻之",
    "7:1": "王獻之",
    "7:2": "王獻之",
    "7:3": "王獻之",
    "8:0": "",
    "8:1": "",
    "8:2": "",
    "8:3": "",
    "8:4": "",
    "8:5": "大家",
    "9:0": "王獻之",
    "9:1": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方題「為什麼問父親」「從不服氣到服氣」，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "王獻之",
    "context": "你用王獻之的眼睛和拿筆的手，走進這個故事。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "王獻之的心情",
    "subject": "王獻之",
    "states": [
      "不服氣",
      "非常興奮",
      "好難過",
      "服氣了"
    ],
    "faces": [
      "😤",
      "🤩",
      "😢",
      "😌"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 4,
        "n": 1,
        "state": 0,
        "level": 2
      },
      {
        "para": 4,
        "n": 5,
        "state": 1,
        "level": 3
      },
      {
        "para": 5,
        "n": 1,
        "state": 2,
        "level": 3
      },
      {
        "para": 8,
        "n": 0,
        "state": 3,
        "level": 1
      }
    ]
  },
  "review": [
    [
      "回顧",
      "「還差一點」有兩個意思：差父親寫的那一點，也差一點功夫。說說看，你覺得十八缸水裡的祕訣是什麼？"
    ]
  ],
  "ending": {
    "title": "寫完十八缸水",
    "refs": [
      {
        "para": 9,
        "sentences": [
          0,
          1
        ],
        "sha": [
          "65dd6331",
          "bb006356"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "dot-1",
      "act": 1,
      "title": "祕訣在哪裡",
      "goal": "提筆寫一橫",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H02/",
      "art": {
        "images": [
          "desk.webp",
          "father.webp",
          "vats.webp",
          "vat-close.webp"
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
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "faint-heng",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 0,
            "toStep": 0,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "zi-heng",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 1,
            "toStep": 1,
            "imageIndices": [
              0
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "write",
          "walk",
          "vat"
        ],
        "objects": [
          {
            "action": "write",
            "label": "寫一橫",
            "x": 44.9,
            "y": 42,
            "width": 9,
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
                44.9,
                42
              ],
              [
                56.12,
                39.41
              ]
            ],
            "tolerance": 6,
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "walk",
            "label": "父親",
            "x": 50,
            "y": 34,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "viewMotion": "approach",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "vat",
            "label": "屋外的水缸",
            "x": 80.7,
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
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "提筆寫一橫",
          "走到父親身邊",
          "看看屋外的水缸"
        ],
        "focus": [
          50,
          50,
          80.7,
          48
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {},
        "tracePrompt": "沿著線慢慢寫",
        "traceDark": true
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
              "1f097aa4",
              "16f7cab5"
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
              2,
              3,
              4
            ],
            "sha": [
              "bd9dd675",
              "0437293f",
              "7442ab92"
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
              "7bedb506",
              "56b7b755",
              "03668b5e",
              "ea3bc352"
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
              "94b1f02a",
              "6e644e26",
              "057b5994",
              "6d859831"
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
          "id": "dot-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "1f097aa4",
                "16f7cab5"
              ]
            },
            {
              "para": 1,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "bd9dd675",
                "0437293f",
                "7442ab92"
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
                "7bedb506",
                "56b7b755",
                "03668b5e",
                "ea3bc352"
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
                "94b1f02a",
                "6e644e26",
                "057b5994",
                "6d859831"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "dot-ask",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "王獻之為什麼去問父親？",
          "options": [
            "練了很久，沒什麼進步",
            "毛筆壞了",
            "水缸破了"
          ],
          "answer": 0,
          "why": [
            "他寫來寫去都沒進步，想知道怎麼把字練好。",
            "課文沒有說毛筆壞了。",
            "水缸好好的，父親還要他寫完缸裡的水。"
          ],
          "hints": [
            "他去問父親以前，字練得怎麼樣？",
            "好像有一面牆擋住他，是什麼意思？",
            "讀第1段最後一句，再讀第2段他問的話。"
          ],
          "explanation": "他練了很久卻沒什麼進步，所以去問父親有沒有祕訣。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "bd9dd675",
                "0437293f",
                "7442ab92"
              ]
            },
            {
              "para": 2,
              "sentences": [
                1,
                2,
                3
              ],
              "sha": [
                "56b7b755",
                "03668b5e",
                "ea3bc352"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "dot-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "父親說，祕訣藏在水缸裡",
            "屋外有大水缸"
          ],
          "answer": 0,
          "why": [
            "這張卡說出父親怎麼回答王獻之。",
            "水缸是畫面裡的東西，沒有說到父親的回答。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "父親說，祕訣藏在水缸裡",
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
                7
              ],
              "sha": [
                "56b7b755",
                "03668b5e",
                "ea3bc352",
                "94b1f02a",
                "6e644e26",
                "057b5994",
                "6d859831"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-secret.webp",
            "sprites/summary-vats.webp"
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
                "1f097aa4",
                "16f7cab5"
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
                2,
                3,
                4
              ],
              "sha": [
                "bd9dd675",
                "0437293f",
                "7442ab92"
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
              "para": 2,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "7bedb506",
                "56b7b755",
                "03668b5e",
                "ea3bc352"
              ]
            }
          ],
          "imageIndex": 1,
          "focus": 50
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
                4,
                5,
                6,
                7
              ],
              "sha": [
                "94b1f02a",
                "6e644e26",
                "057b5994",
                "6d859831"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "strategy",
          "id": "dot-predict",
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
          "id": "dot-predict",
          "type": "predict",
          "prompt": "祕訣會是什麼呢？",
          "options": [
            "一直練習",
            "缸裡有一張紙",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 9,
            "n": 0
          },
          "refs": [
            {
              "para": 2,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "057b5994",
                "6d859831"
              ]
            },
            {
              "para": 9,
              "sentences": [
                0
              ],
              "sha": [
                "65dd6331"
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 4,
        "n": 1
      }
    },
    {
      "id": "dot-2",
      "act": 2,
      "title": "早也練，晚也練",
      "goal": "把水舀進小水瓶",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H02/",
      "art": {
        "images": [
          "vat-close.webp",
          "desk-ink.webp",
          "desk.webp",
          "mother-look.webp"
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
          2,
          2,
          3,
          3
        ],
        "actStepImages": [
          0,
          1,
          2,
          2,
          2,
          3,
          3
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "jar",
            "x": 45.5,
            "y": 71.453,
            "width": 9,
            "height": 21.094,
            "fromStep": 0,
            "toStep": 1,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "inkstone",
            "x": 42.5,
            "y": 32.422,
            "width": 15,
            "height": 35.156,
            "fromStep": 1,
            "toStep": 2,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "faint-heng",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 2,
            "toStep": 2,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "faint-shu",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "faint-dian",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 4,
            "toStep": 4,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "sheet-strokes",
            "x": 42.5,
            "y": 24.422,
            "width": 15,
            "height": 35.156,
            "fromStep": 5,
            "toStep": 5,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "sheet-strokes",
            "x": 45.5,
            "y": 50.453,
            "width": 9,
            "height": 21.094,
            "fromStep": 6,
            "toStep": 6,
            "imageIndices": [
              3
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "scoop",
          "grind",
          "heng",
          "shu",
          "dian",
          "show"
        ],
        "objects": [
          {
            "action": "scoop",
            "label": "舀起來的水",
            "x": 50,
            "y": 40,
            "width": 10,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "ladle",
            "region": "jar",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "scoop-target",
            "label": "把物件移到這裡",
            "x": 50,
            "y": 80,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "jar",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "grind",
            "label": "墨條",
            "x": 47,
            "y": 36,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "inkstick",
            "path": [
              [
                47,
                36
              ],
              [
                53,
                40
              ],
              [
                47,
                46
              ],
              [
                53,
                50
              ]
            ],
            "tolerance": 6,
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "heng",
            "label": "寫一橫",
            "x": 44.9,
            "y": 42,
            "width": 9,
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
                44.9,
                42
              ],
              [
                56.12,
                39.41
              ]
            ],
            "tolerance": 6,
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "shu",
            "label": "寫一豎",
            "x": 50.34,
            "y": 25.27,
            "width": 9,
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
                50.34,
                25.27
              ],
              [
                50.34,
                56.34
              ]
            ],
            "tolerance": 6,
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "dian",
            "label": "寫一點",
            "x": 47.62,
            "y": 32.84,
            "width": 9,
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
                47.62,
                32.84
              ],
              [
                51.7,
                42
              ]
            ],
            "tolerance": 6,
            "fromStep": 4,
            "toStep": 4
          },
          {
            "action": "show",
            "label": "寫好的字",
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
            "sprite": "sheet-strokes",
            "region": "mom",
            "fromStep": 5,
            "toStep": 5
          },
          {
            "action": "show-target",
            "label": "把物件移到這裡",
            "x": 50,
            "y": 55,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "mom",
            "fromStep": 5,
            "toStep": 5
          }
        ],
        "prompts": [
          "把水舀進小水瓶",
          "在硯臺上磨墨",
          "寫一橫",
          "寫一豎",
          "寫一點",
          "拿給母親看"
        ],
        "focus": [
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
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {
          "jar": {
            "left": 44,
            "right": 56,
            "top": 66,
            "bottom": 94
          },
          "mom": {
            "left": 42,
            "right": 58,
            "top": 38,
            "bottom": 72
          }
        },
        "tracePrompt": "沿著線慢慢寫",
        "traceDark": true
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
            "para": 3,
            "sentences": [
              0,
              1,
              2
            ],
            "sha": [
              "65fe5511",
              "7b12880a",
              "023d3281"
            ]
          },
          {
            "para": 3,
            "sentences": [
              3,
              4
            ],
            "sha": [
              "23ee30aa",
              "a1be01cd"
            ]
          },
          {
            "para": 3,
            "sentences": [
              5,
              6,
              7,
              8
            ],
            "sha": [
              "b726dbd4",
              "0b2e7193",
              "573c8356",
              "a5cee790"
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
          "id": "dot-evidence-2",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "65fe5511",
                "7b12880a",
                "023d3281"
              ]
            },
            {
              "para": 3,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "23ee30aa",
                "a1be01cd"
              ]
            },
            {
              "para": 3,
              "sentences": [
                5,
                6,
                7,
                8
              ],
              "sha": [
                "b726dbd4",
                "0b2e7193",
                "573c8356",
                "a5cee790"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "dot-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他用心練了兩年",
            "他把墨磨好"
          ],
          "answer": 0,
          "why": [
            "這張卡說出王獻之為了進步做的事。",
            "磨墨是寫字前的準備，不是最重要的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他用心練了兩年",
          "refs": [
            {
              "para": 3,
              "sentences": [
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "7b12880a",
                "023d3281",
                "23ee30aa",
                "a1be01cd",
                "b726dbd4"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-practice.webp",
            "sprites/summary-ink.webp"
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
              "para": 3,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "65fe5511",
                "7b12880a",
                "023d3281"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "act",
          "imageIndex": 2,
          "untilStep": 5
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "23ee30aa",
                "a1be01cd"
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
              "para": 3,
              "sentences": [
                5,
                6,
                7,
                8
              ],
              "sha": [
                "b726dbd4",
                "0b2e7193",
                "573c8356",
                "a5cee790"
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
      "strategies": [],
      "meterRevealAt": {
        "para": 4,
        "n": 1
      }
    },
    {
      "id": "dot-3",
      "act": 3,
      "title": "再練兩年",
      "goal": "寫「大」的第一筆",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H02/",
      "art": {
        "images": [
          "mother.webp",
          "desk.webp",
          "mother-look.webp"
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
          0,
          0,
          2,
          2
        ],
        "actStepImages": [
          1,
          1,
          1,
          0,
          0,
          2,
          2
        ],
        "resultImage": 2,
        "stepOverlays": [
          {
            "sprite": "faint-da",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 0,
            "toStep": 2,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "zi-da1",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 1,
            "toStep": 1,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "zi-da2",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 2,
            "toStep": 2,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "zi-da",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "sheet-stack",
            "x": 45.5,
            "y": 50.453,
            "width": 9,
            "height": 21.094,
            "fromStep": 4,
            "toStep": 4,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "sheet-shi",
            "x": 40.7,
            "y": 53.969,
            "width": 6,
            "height": 14.063,
            "fromStep": 5,
            "toStep": 6,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "sheet-tai",
            "x": 47,
            "y": 53.969,
            "width": 6,
            "height": 14.063,
            "fromStep": 5,
            "toStep": 6,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "sheet-da",
            "x": 53.3,
            "y": 53.969,
            "width": 6,
            "height": 14.063,
            "fromStep": 5,
            "toStep": 6,
            "imageIndices": [
              2
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "heng",
          "pie",
          "na",
          "give",
          "flip",
          "find"
        ],
        "objects": [
          {
            "action": "heng",
            "label": "寫一橫",
            "x": 44.9,
            "y": 39.81,
            "width": 9,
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
                44.9,
                39.81
              ],
              [
                55.1,
                36.62
              ]
            ],
            "tolerance": 6,
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "pie",
            "label": "寫一撇",
            "x": 49.83,
            "y": 26.06,
            "width": 9,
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
                49.83,
                26.06
              ],
              [
                49.32,
                40.41
              ],
              [
                47.11,
                49.17
              ],
              [
                42.86,
                56.34
              ]
            ],
            "tolerance": 6,
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "na",
            "label": "寫一捺",
            "x": 49.83,
            "y": 41.2,
            "width": 9,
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
                49.83,
                41.2
              ],
              [
                52.72,
                49.57
              ],
              [
                56.8,
                55.15
              ]
            ],
            "tolerance": 6,
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "give",
            "label": "一疊字",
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
            "sprite": "sheet-stack",
            "region": "mom",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "give-target",
            "label": "把物件移到這裡",
            "x": 50,
            "y": 55,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "mom",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "flip",
            "label": "一疊字",
            "x": 50,
            "y": 61,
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
          },
          {
            "action": "find",
            "label": "「太」字",
            "x": 50,
            "y": 61,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 5,
            "toStep": 5
          },
          {
            "action": "ten",
            "label": "「十」字",
            "x": 43.7,
            "y": 61,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "returnOnTap": "再看看字底下有沒有一點",
            "fromStep": 5,
            "toStep": 5
          },
          {
            "action": "big",
            "label": "「大」字",
            "x": 56.3,
            "y": 61,
            "width": 6,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "returnOnTap": "再看看字底下有沒有一點",
            "fromStep": 5,
            "toStep": 5
          }
        ],
        "prompts": [
          "寫「大」的第一筆",
          "寫「大」的第二筆",
          "寫「大」的第三筆",
          "把一疊字捧給母親",
          "翻開這疊字",
          "找出母親說的字"
        ],
        "focus": [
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
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {
          "mom": {
            "left": 42,
            "right": 58,
            "top": 38,
            "bottom": 72
          }
        },
        "tracePrompt": "沿著線慢慢寫",
        "traceDark": true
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
            "para": 4,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "975ba801",
              "b3353fe3"
            ]
          },
          {
            "para": 4,
            "sentences": [
              2,
              3,
              4,
              5
            ],
            "sha": [
              "2409313b",
              "407d3a16",
              "6f6dcf92",
              "6b4341f9"
            ]
          },
          {
            "para": 4,
            "sentences": [
              6
            ],
            "sha": [
              "5e4b53ce"
            ]
          },
          {
            "para": 4,
            "sentences": [
              7,
              8,
              9,
              10
            ],
            "sha": [
              "2e60e7da",
              "dbfc62dd",
              "3c8c059c",
              "63cc93e4"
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
          "id": "dot-evidence-3",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "975ba801",
                "b3353fe3"
              ]
            },
            {
              "para": 4,
              "sentences": [
                2,
                3,
                4,
                5
              ],
              "sha": [
                "2409313b",
                "407d3a16",
                "6f6dcf92",
                "6b4341f9"
              ]
            },
            {
              "para": 4,
              "sentences": [
                6
              ],
              "sha": [
                "5e4b53ce"
              ]
            },
            {
              "para": 4,
              "sentences": [
                7,
                8,
                9,
                10
              ],
              "sha": [
                "2e60e7da",
                "dbfc62dd",
                "3c8c059c",
                "63cc93e4"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "dot-proud",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "他為什麼把字捧給母親看？",
          "options": [
            "覺得和父親寫得一樣好",
            "他想休息",
            "他沒有紙了"
          ],
          "answer": 0,
          "why": [
            "他覺得自己的字和父親一模一樣，非常興奮。",
            "課文沒有說他想休息。",
            "他捧著一疊字，課文沒有說紙用完了。"
          ],
          "hints": [
            "又練了兩年，他覺得自己的字怎麼樣？",
            "他捧著字的時候，心情怎麼樣？",
            "讀第4段，找出他拿自己的字和誰比。"
          ],
          "explanation": "他覺得自己的字已經和父親一樣好，所以很興奮。",
          "refs": [
            {
              "para": 4,
              "sentences": [
                3,
                4,
                5,
                6
              ],
              "sha": [
                "407d3a16",
                "6f6dcf92",
                "6b4341f9",
                "5e4b53ce"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "dot-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "母親只說那一點像父親寫的",
            "他捧著一疊字"
          ],
          "answer": 0,
          "why": [
            "這張卡說出母親看完字以後的評語。",
            "捧著字是小動作，沒有說到母親的評語。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "母親只說那一點像父親寫的",
          "refs": [
            {
              "para": 4,
              "sentences": [
                7,
                8,
                9,
                10
              ],
              "sha": [
                "2e60e7da",
                "dbfc62dd",
                "3c8c059c",
                "63cc93e4"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-dot.webp",
            "sprites/summary-stack.webp"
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
                1
              ],
              "sha": [
                "975ba801",
                "b3353fe3"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "dot-emotion",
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
              "para": 4,
              "sentences": [
                2,
                3,
                4,
                5
              ],
              "sha": [
                "2409313b",
                "407d3a16",
                "6f6dcf92",
                "6b4341f9"
              ]
            }
          ],
          "imageIndex": 1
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
              "para": 4,
              "sentences": [
                6
              ],
              "sha": [
                "5e4b53ce"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "act",
          "imageIndex": 0,
          "untilStep": 5
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 4,
              "sentences": [
                7,
                8,
                9,
                10
              ],
              "sha": [
                "2e60e7da",
                "dbfc62dd",
                "3c8c059c",
                "63cc93e4"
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
          "imageIndex": 2
        },
        {
          "kind": "question",
          "imageIndex": 2
        }
      ],
      "strategies": [
        {
          "id": "dot-emotion",
          "type": "emotionClue",
          "prompt": "聽到什麼他不服氣？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "母親看了字，說了哪句話？",
          "refs": [
            {
              "para": 3,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "573c8356",
                "a5cee790"
              ]
            },
            {
              "para": 4,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "975ba801",
                "b3353fe3"
              ]
            }
          ],
          "options": [
            {
              "label": "母親說有點樣子了",
              "x": 50,
              "y": 24,
              "states": [
                0
              ],
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    8
                  ],
                  "sha": [
                    "a5cee790"
                  ]
                },
                {
                  "para": 4,
                  "sentences": [
                    0
                  ],
                  "sha": [
                    "975ba801"
                  ]
                }
              ]
            },
            {
              "label": "母親坐在桌邊",
              "x": 50,
              "y": 58,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    6
                  ],
                  "sha": [
                    "0b2e7193"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 4,
        "n": 1
      }
    },
    {
      "id": "dot-4",
      "act": 4,
      "title": "原來是那一點",
      "goal": "把「大」放在「太」旁邊",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H02/",
      "art": {
        "images": [
          "mother-worry.webp",
          "father-write.webp",
          "desk.webp",
          "crowd.webp",
          "desk.webp"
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
          2,
          4,
          3
        ],
        "actStepImages": [
          2,
          2,
          4,
          3
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "sheet-tai",
            "x": 50.7,
            "y": 32.156,
            "width": 8.4,
            "height": 19.688,
            "fromStep": 0,
            "toStep": 2,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "sheet-da",
            "x": 40.9,
            "y": 32.156,
            "width": 8.4,
            "height": 19.688,
            "fromStep": 1,
            "toStep": 2,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "zi-da",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 2,
            "toStep": 2,
            "imageIndices": [
              4
            ]
          },
          {
            "sprite": "faint-dot",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 2,
            "toStep": 2,
            "imageIndices": [
              4
            ]
          },
          {
            "sprite": "zi-tai",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "sheet-tai",
            "x": 44,
            "y": 72.266,
            "width": 12,
            "height": 15.469,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "sheet-tai",
            "x": 45.5,
            "y": 50.453,
            "width": 9,
            "height": 21.094,
            "fromStep": 0,
            "toStep": 0,
            "imageIndices": [
              0
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "compare",
          "point",
          "again"
        ],
        "objects": [
          {
            "action": "compare",
            "label": "「大」字",
            "x": 50,
            "y": 86,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "sheet-da",
            "region": "left",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "compare-target",
            "label": "把物件移到這裡",
            "x": 45.1,
            "y": 42,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "left",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "point",
            "label": "「太」的一點",
            "x": 54.73,
            "y": 46.13,
            "width": 5,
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
            "action": "again",
            "label": "寫一點",
            "x": 48.28,
            "y": 49.37,
            "width": 9,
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
                48.28,
                49.37
              ],
              [
                50.83,
                56.54
              ]
            ],
            "tolerance": 4,
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "把「大」放在「太」旁邊",
          "點出父親加的那一點",
          "提筆，繼續練"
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
          "left": {
            "left": 39,
            "right": 49.5,
            "top": 30,
            "bottom": 58
          }
        },
        "tracePrompt": "沿著線慢慢寫",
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
              "05d0ba3a",
              "ee8300eb"
            ]
          },
          {
            "para": 6,
            "sentences": [
              0
            ],
            "sha": [
              "9ff9f1df"
            ]
          },
          {
            "para": 7,
            "sentences": [
              0,
              1,
              2,
              3
            ],
            "sha": [
              "1265a4dc",
              "306e84d2",
              "dd2823e3",
              "d0509032"
            ]
          },
          {
            "para": 8,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "12ac48fa",
              "afb838f4"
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
              "7b12207e",
              "3dbf0b3b",
              "727b9830",
              "a5a40942"
            ]
          },
          {
            "para": 9,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "65dd6331",
              "bb006356"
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
          "id": "dot-evidence-4",
          "refs": [
            {
              "para": 5,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "05d0ba3a",
                "ee8300eb"
              ]
            },
            {
              "para": 6,
              "sentences": [
                0
              ],
              "sha": [
                "9ff9f1df"
              ]
            },
            {
              "para": 7,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "1265a4dc",
                "306e84d2",
                "dd2823e3",
                "d0509032"
              ]
            },
            {
              "para": 8,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "12ac48fa",
                "afb838f4"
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
                "7b12207e",
                "3dbf0b3b",
                "727b9830",
                "a5a40942"
              ]
            },
            {
              "para": 9,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "65dd6331",
                "bb006356"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "dot-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "問父親祕訣",
            "用心練了好幾年",
            "知道還差一點",
            "苦練後寫得一樣好"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "沒進步才去問父親，這是開頭。",
            "問了祕訣以後，他早也練、晚也練。",
            "把字捧給母親看，才知道還差一點。",
            "他服氣了，繼續苦練，最後才寫得一樣好。"
          ],
          "hints": [
            "先找故事的開頭和最後的結果。",
            "「知道還差一點」是在練了幾年以前，還是以後？",
            "照問祕訣、練習、知道還差一點、繼續苦練的經過排。"
          ],
          "explanation": "他問祕訣、用心練習、知道還差一點，再苦練到寫得一樣好。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                1,
                2,
                3
              ],
              "sha": [
                "56b7b755",
                "03668b5e",
                "ea3bc352"
              ]
            },
            {
              "para": 3,
              "sentences": [
                5
              ],
              "sha": [
                "b726dbd4"
              ]
            },
            {
              "para": 4,
              "sentences": [
                3
              ],
              "sha": [
                "407d3a16"
              ]
            },
            {
              "para": 4,
              "sentences": [
                9,
                10
              ],
              "sha": [
                "3c8c059c",
                "63cc93e4"
              ]
            },
            {
              "para": 8,
              "sentences": [
                1,
                2,
                3
              ],
              "sha": [
                "afb838f4",
                "7b12207e",
                "3dbf0b3b"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "dot-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他服氣了，苦練後寫得一樣好",
            "父親走進來"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他後來怎麼做，還有最後的結果。",
            "父親走進來是中間的一件事，沒有說到結果。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他服氣了，苦練後寫得一樣好",
          "refs": [
            {
              "para": 8,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "12ac48fa",
                "afb838f4",
                "7b12207e",
                "3dbf0b3b"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-same.webp",
            "sprites/summary-father.webp"
          ]
        }
      ],
      "timeline": [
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
                "05d0ba3a",
                "ee8300eb"
              ]
            },
            {
              "para": 6,
              "sentences": [
                0
              ],
              "sha": [
                "9ff9f1df"
              ]
            }
          ],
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
                3
              ],
              "sha": [
                "1265a4dc",
                "306e84d2",
                "dd2823e3",
                "d0509032"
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
          "kind": "strategy",
          "id": "dot-cause",
          "imageIndex": 2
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
                0,
                1
              ],
              "sha": [
                "12ac48fa",
                "afb838f4"
              ]
            }
          ],
          "imageIndex": 2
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
                "7b12207e",
                "3dbf0b3b",
                "727b9830",
                "a5a40942"
              ]
            },
            {
              "para": 9,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "65dd6331",
                "bb006356"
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
          "id": "dot-cause",
          "type": "causeEffect",
          "prompt": "他為什麼好難過？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "母親稱讚的那一點，是誰寫的？",
          "explanation": "母親只稱讚那一點，可是那一點是父親加上去的。",
          "refs": [
            {
              "para": 4,
              "sentences": [
                9,
                10
              ],
              "sha": [
                "3c8c059c",
                "63cc93e4"
              ]
            },
            {
              "para": 5,
              "sentences": [
                1
              ],
              "sha": [
                "ee8300eb"
              ]
            },
            {
              "para": 7,
              "sentences": [
                1,
                2,
                3
              ],
              "sha": [
                "306e84d2",
                "dd2823e3",
                "d0509032"
              ]
            }
          ],
          "options": [
            {
              "label": "那一點是父親寫的",
              "x": 54.9,
              "y": 58,
              "refs": [
                {
                  "para": 4,
                  "sentences": [
                    9,
                    10
                  ],
                  "sha": [
                    "3c8c059c",
                    "63cc93e4"
                  ]
                },
                {
                  "para": 7,
                  "sentences": [
                    3
                  ],
                  "sha": [
                    "d0509032"
                  ]
                }
              ]
            },
            {
              "label": "他寫了很多張字",
              "x": 45.1,
              "y": 28,
              "refs": [
                {
                  "para": 4,
                  "sentences": [
                    6
                  ],
                  "sha": [
                    "5e4b53ce"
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
