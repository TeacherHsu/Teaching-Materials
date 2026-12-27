// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG2H11",
  "version": 1,
  "title": "蜘蛛救蛋",
  "gateTitle": "走進寶貝蛋的故事",
  "introduction": "你是一隻小蜘蛛，會吐出細細的絲。鴿子媽媽需要幫忙，跟著故事一起去救寶貝蛋。",
  "assetBase": "assets/situation/115BG2H11/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    8,
    8,
    7,
    6
  ],
  "sentenceCount": 29,
  "storySentenceCount": 29,
  "summaryLast": true,
  "speakers": {
    "1:0": "",
    "1:1": "",
    "1:2": "鴿子媽媽",
    "1:3": "鴿子媽媽",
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
    "2:7": "",
    "3:0": "小蜘蛛",
    "3:1": "小蜘蛛",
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
    "questions": "官方第1、5、7題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "小蜘蛛",
    "context": "你用小蜘蛛的眼睛和前腳，走進這個故事。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "大家的心情",
    "subject": "大家",
    "subjects": [
      "鴿子媽媽",
      "小蜘蛛"
    ],
    "states": [
      "心急",
      "放心"
    ],
    "faces": [
      "😟",
      "😊"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 1,
        "n": 5,
        "state": 0,
        "level": 3
      },
      {
        "para": 4,
        "n": 5,
        "state": 1,
        "level": 1
      }
    ]
  },
  "review": [
    [
      "回顧",
      "女媧用五彩石補天空，小蜘蛛用自己的絲補蛋。說說看，小蜘蛛從書裡學到了什麼？"
    ]
  ],
  "ending": {
    "title": "平安出生",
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
          "b62c9f64",
          "143168af",
          "6d5a2376",
          "c63e35b3"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "egg-1",
      "act": 1,
      "title": "蛋裂開了",
      "goal": "靠近看看寶貝蛋",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H11/",
      "art": {
        "images": [
          "nest.webp",
          "egg.webp"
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
          0
        ],
        "actStepImages": [
          0,
          0,
          0
        ],
        "resultImage": 0
      },
      "operation": {
        "type": "observe",
        "steps": [
          "look",
          "who"
        ],
        "objects": [
          {
            "action": "look",
            "label": "寶貝蛋",
            "x": 54.7,
            "y": 54,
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
            "action": "who",
            "label": "鴿子媽媽",
            "x": 46,
            "y": 29,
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
          }
        ],
        "prompts": [
          "靠近看看寶貝蛋",
          "看看是誰在求救"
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
              0
            ],
            "sha": [
              "3c756436"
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
              "1bc3d74e"
            ]
          },
          {
            "para": 1,
            "sentences": [
              2,
              3,
              4,
              5,
              6,
              7
            ],
            "sha": [
              "6cd00979",
              "98a615a3",
              "7b91cd55",
              "c716dc6e",
              "a0c09e31",
              "fe0002c2"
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
          "id": "egg-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0
              ],
              "sha": [
                "3c756436"
              ]
            },
            {
              "para": 1,
              "sentences": [
                1
              ],
              "sha": [
                "1bc3d74e"
              ]
            },
            {
              "para": 1,
              "sentences": [
                2,
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "6cd00979",
                "98a615a3",
                "7b91cd55",
                "c716dc6e",
                "a0c09e31",
                "fe0002c2"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "egg-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "寶貝蛋有裂痕，媽媽到處求救",
            "裂痕細細長長的"
          ],
          "answer": 0,
          "why": [
            "這張卡說出發生了什麼事，還有鴿子媽媽怎麼做。",
            "這張卡只說裂痕的樣子，沒有說到鴿子媽媽。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "寶貝蛋有裂痕，媽媽到處求救",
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
                "3c756436",
                "1bc3d74e",
                "6cd00979",
                "98a615a3",
                "7b91cd55",
                "c716dc6e"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-crack.webp",
            "sprites/summary-line.webp"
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
                "3c756436"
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
                "1bc3d74e"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "act",
          "imageIndex": 0
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 1,
              "sentences": [
                2,
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "6cd00979",
                "98a615a3",
                "7b91cd55",
                "c716dc6e",
                "a0c09e31",
                "fe0002c2"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "egg-emotion",
          "imageIndex": 0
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
      "strategies": [
        {
          "id": "egg-emotion",
          "type": "emotionClue",
          "prompt": "媽媽為什麼心急？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "鴿子媽媽發現寶貝蛋怎麼了？",
          "refs": [
            {
              "para": 1,
              "sentences": [
                1
              ],
              "sha": [
                "1bc3d74e"
              ]
            },
            {
              "para": 1,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "7b91cd55",
                "c716dc6e"
              ]
            }
          ],
          "options": [
            {
              "label": "蛋上有裂痕",
              "x": 54.7,
              "y": 52,
              "states": [
                0
              ],
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    1
                  ],
                  "sha": [
                    "1bc3d74e"
                  ]
                }
              ]
            },
            {
              "label": "大家都想幫忙",
              "x": 45,
              "y": 62,
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    6,
                    7
                  ],
                  "sha": [
                    "a0c09e31",
                    "fe0002c2"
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
      "id": "egg-2",
      "act": 2,
      "title": "書裡的故事",
      "goal": "翻開故事書",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H11/",
      "art": {
        "images": [
          "book-closed.webp",
          "book-hole.webp",
          "book-fixed.webp"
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
          1,
          1,
          1,
          1,
          2
        ],
        "actStepImages": [
          0,
          1,
          1,
          1,
          1,
          1,
          1,
          2
        ],
        "resultImage": 2,
        "stepOverlays": [
          {
            "sprite": "stone-yellow",
            "x": 30.35,
            "y": 77.664,
            "width": 3.7,
            "height": 8.672,
            "fromStep": 1,
            "toStep": 1,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "stone-blue",
            "x": 34.15,
            "y": 77.664,
            "width": 3.7,
            "height": 8.672,
            "fromStep": 1,
            "toStep": 2,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "stone-white",
            "x": 37.95,
            "y": 77.664,
            "width": 3.7,
            "height": 8.672,
            "fromStep": 1,
            "toStep": 3,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "stone-black",
            "x": 41.75,
            "y": 77.664,
            "width": 3.7,
            "height": 8.672,
            "fromStep": 1,
            "toStep": 4,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "stone-five",
            "x": 33,
            "y": 34.969,
            "width": 6,
            "height": 14.063,
            "fromStep": 6,
            "toStep": 6,
            "imageIndices": [
              1
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "open",
          "red",
          "yellow",
          "blue",
          "white",
          "black",
          "carry"
        ],
        "objects": [
          {
            "action": "open",
            "label": "故事書",
            "x": 50,
            "y": 46,
            "width": 11,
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
            "action": "red",
            "label": "紅色的石頭",
            "x": 28.4,
            "y": 82,
            "width": 3.7,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "stone-red",
            "region": "stove",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "red-target",
            "label": "把物件移到這裡",
            "x": 36,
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
            "region": "stove",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "yellow",
            "label": "黃色的石頭",
            "x": 32.199999999999996,
            "y": 82,
            "width": 3.7,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "stone-yellow",
            "region": "stove",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "yellow-target",
            "label": "把物件移到這裡",
            "x": 36,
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
            "region": "stove",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "blue",
            "label": "藍色的石頭",
            "x": 36,
            "y": 82,
            "width": 3.7,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "stone-blue",
            "region": "stove",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "blue-target",
            "label": "把物件移到這裡",
            "x": 36,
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
            "region": "stove",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "white",
            "label": "白色的石頭",
            "x": 39.8,
            "y": 82,
            "width": 3.7,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "stone-white",
            "region": "stove",
            "fromStep": 4,
            "toStep": 4
          },
          {
            "action": "white-target",
            "label": "把物件移到這裡",
            "x": 36,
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
            "region": "stove",
            "fromStep": 4,
            "toStep": 4
          },
          {
            "action": "black",
            "label": "黑色的石頭",
            "x": 43.599999999999994,
            "y": 82,
            "width": 3.7,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "stone-black",
            "region": "stove",
            "fromStep": 5,
            "toStep": 5
          },
          {
            "action": "black-target",
            "label": "把物件移到這裡",
            "x": 36,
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
            "region": "stove",
            "fromStep": 5,
            "toStep": 5
          },
          {
            "action": "carry",
            "label": "五彩石",
            "x": 72.5,
            "y": 60,
            "width": 7,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "stone-five",
            "region": "hole",
            "fromStep": 6,
            "toStep": 6
          },
          {
            "action": "carry-target",
            "label": "把物件移到這裡",
            "x": 73,
            "y": 22,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "hole",
            "fromStep": 6,
            "toStep": 6
          }
        ],
        "prompts": [
          "翻開故事書",
          "放進紅色的石頭",
          "放進黃色的石頭",
          "放進藍色的石頭",
          "放進白色的石頭",
          "放進黑色的石頭",
          "把五彩石送到破洞"
        ],
        "focus": [
          50,
          36,
          36,
          36,
          36,
          36,
          72,
          72
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {
          "stove": {
            "left": 29.5,
            "right": 42.5,
            "top": 33,
            "bottom": 57
          },
          "hole": {
            "left": 65.5,
            "right": 80.5,
            "top": 7,
            "bottom": 37
          }
        },
        "dropDark": true
      },
      "meter": [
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
            "para": 2,
            "sentences": [
              0,
              1,
              2,
              3
            ],
            "sha": [
              "21f8cc09",
              "0c186f24",
              "7594233a",
              "250632ad"
            ]
          },
          {
            "para": 2,
            "sentences": [
              4,
              5
            ],
            "sha": [
              "761359ab",
              "8ce32eb5"
            ]
          },
          {
            "para": 2,
            "sentences": [
              6,
              7
            ],
            "sha": [
              "2133a3ad",
              "f9c4c9cd"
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
          "id": "egg-evidence-2",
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
                "21f8cc09",
                "0c186f24",
                "7594233a",
                "250632ad"
              ]
            },
            {
              "para": 2,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "761359ab",
                "8ce32eb5"
              ]
            },
            {
              "para": 2,
              "sentences": [
                6,
                7
              ],
              "sha": [
                "2133a3ad",
                "f9c4c9cd"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "egg-stone",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "書裡的女媧用什麼補天空？",
          "options": [
            "五彩石",
            "蜘蛛絲",
            "白雲"
          ],
          "answer": 0,
          "why": [
            "石頭燒好以後變成五彩石，她用來補天上的破洞。",
            "蜘蛛絲不是書裡女媧用的東西。",
            "天上有白雲，可是女媧沒有用白雲來補。"
          ],
          "hints": [
            "想一想，書裡的女媧手上捧著什麼？",
            "五種顏色的石頭燒成了什麼？",
            "讀第2段最後兩句，找出補破洞的東西。"
          ],
          "explanation": "女媧捧著五彩石，把天上的破洞補起來。",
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
                "761359ab",
                "8ce32eb5",
                "2133a3ad",
                "f9c4c9cd"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "egg-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "書裡的女媧把天空補好了",
            "石頭有五種顏色"
          ],
          "answer": 0,
          "why": [
            "這張卡說出書裡的女媧做了什麼。",
            "石頭的顏色是小地方，沒有說到女媧做的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "書裡的女媧把天空補好了",
          "refs": [
            {
              "para": 2,
              "sentences": [
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "250632ad",
                "761359ab",
                "8ce32eb5",
                "2133a3ad",
                "f9c4c9cd"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-mended.webp",
            "sprites/summary-stones.webp"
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
                2,
                3
              ],
              "sha": [
                "21f8cc09",
                "0c186f24",
                "7594233a",
                "250632ad"
              ]
            }
          ],
          "imageIndex": 1,
          "focus": 72
        },
        {
          "kind": "act",
          "imageIndex": 1,
          "untilStep": 6
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "761359ab",
                "8ce32eb5"
              ]
            }
          ],
          "imageIndex": 1,
          "focus": 36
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
                6,
                7
              ],
              "sha": [
                "2133a3ad",
                "f9c4c9cd"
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
    },
    {
      "id": "egg-3",
      "act": 3,
      "title": "輪到小蜘蛛了",
      "goal": "靠近寶貝蛋",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H11/",
      "art": {
        "images": [
          "nest.webp",
          "egg.webp",
          "nest-nod.webp",
          "egg-silk.webp"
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
          1,
          3
        ],
        "actStepImages": [
          0,
          0,
          1,
          1,
          3
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "thread",
            "x": 49.2,
            "y": 47,
            "width": 1.6,
            "height": 50,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              1
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "near",
          "tell",
          "spin",
          "wrap"
        ],
        "objects": [
          {
            "action": "near",
            "label": "寶貝蛋",
            "x": 54.7,
            "y": 54,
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
            "action": "tell",
            "label": "鴿子媽媽",
            "x": 46,
            "y": 29,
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
            "action": "spin",
            "label": "蜘蛛絲",
            "x": 50,
            "y": 88,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "leg",
            "path": [
              [
                50,
                88
              ],
              [
                50,
                70
              ],
              [
                50,
                50
              ]
            ],
            "tolerance": 6,
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "wrap",
            "label": "蜘蛛絲",
            "x": 45,
            "y": 34,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "leg",
            "path": [
              [
                45,
                34
              ],
              [
                55,
                42
              ],
              [
                45,
                50
              ],
              [
                55,
                58
              ]
            ],
            "tolerance": 6,
            "fromStep": 3,
            "toStep": 3
          }
        ],
        "prompts": [
          "靠近寶貝蛋",
          "把辦法告訴鴿子媽媽",
          "吐出絲，拉到蛋上",
          "把絲繞在蛋上"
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
        "tracePrompt": "沿著線慢慢拉",
        "traceDark": true
      },
      "meter": [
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
              0,
              1,
              2,
              3
            ],
            "sha": [
              "681c18a8",
              "921cefc7",
              "bba6a57a",
              "9bb12c6e"
            ]
          },
          {
            "para": 3,
            "sentences": [
              4
            ],
            "sha": [
              "42f7e141"
            ]
          },
          {
            "para": 3,
            "sentences": [
              5,
              6
            ],
            "sha": [
              "d749af6b",
              "dcac5bdb"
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
          "id": "egg-evidence-3",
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
                "681c18a8",
                "921cefc7",
                "bba6a57a",
                "9bb12c6e"
              ]
            },
            {
              "para": 3,
              "sentences": [
                4
              ],
              "sha": [
                "42f7e141"
              ]
            },
            {
              "para": 3,
              "sentences": [
                5,
                6
              ],
              "sha": [
                "d749af6b",
                "dcac5bdb"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "egg-idea",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "小蜘蛛怎麼想到補蛋的？",
          "options": [
            "他看過女媧補天的書",
            "鴿子媽媽教他",
            "他補過別的蛋"
          ],
          "answer": 0,
          "why": [
            "他看過故事書，決定學女媧，把蛋補好。",
            "鴿子媽媽是同意他的辦法，不是教他。",
            "課文沒有說他補過別的蛋。"
          ],
          "hints": [
            "小蜘蛛決定要學誰？",
            "他在哪裡看過這個人的故事？",
            "讀第2段第一句，再讀第3段他的決定。"
          ],
          "explanation": "他看過女媧補天的故事書，所以學女媧把蛋補好。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                0
              ],
              "sha": [
                "21f8cc09"
              ]
            },
            {
              "para": 3,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "bba6a57a",
                "9bb12c6e"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "egg-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "小蜘蛛用絲把蛋補好",
            "鴿子媽媽同意了"
          ],
          "answer": 0,
          "why": [
            "這張卡說出小蜘蛛怎麼救寶貝蛋。",
            "媽媽同意以後，小蜘蛛才動手，所以這不是最重要的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "小蜘蛛用絲把蛋補好",
          "refs": [
            {
              "para": 3,
              "sentences": [
                2,
                3,
                4,
                5,
                6
              ],
              "sha": [
                "bba6a57a",
                "9bb12c6e",
                "42f7e141",
                "d749af6b",
                "dcac5bdb"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-silk.webp",
            "sprites/summary-agree.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "strategy",
          "id": "egg-predict",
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
              "para": 3,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "681c18a8",
                "921cefc7",
                "bba6a57a",
                "9bb12c6e"
              ]
            }
          ],
          "imageIndex": 1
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
                4
              ],
              "sha": [
                "42f7e141"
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
              "para": 3,
              "sentences": [
                5,
                6
              ],
              "sha": [
                "d749af6b",
                "dcac5bdb"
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
          "id": "egg-predict",
          "type": "predict",
          "prompt": "小蜘蛛會用什麼補？",
          "options": [
            "五彩石",
            "自己的絲",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 3,
            "n": 3
          },
          "refs": [
            {
              "para": 3,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "bba6a57a",
                "9bb12c6e"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "egg-4",
      "act": 4,
      "title": "小鴿子出生",
      "goal": "看鴿子媽媽照顧蛋",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H11/",
      "art": {
        "images": [
          "brood.webp",
          "hatch.webp",
          "family.webp"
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
          2
        ],
        "actStepImages": [
          0,
          0,
          2,
          2
        ],
        "resultImage": 2
      },
      "operation": {
        "type": "observe",
        "steps": [
          "care",
          "hatch",
          "wave"
        ],
        "objects": [
          {
            "action": "care",
            "label": "鴿子媽媽",
            "x": 46,
            "y": 29,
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
            "action": "hatch",
            "label": "寶貝蛋",
            "x": 54.7,
            "y": 54,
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
            "action": "wave",
            "label": "小蜘蛛的前腳",
            "x": 50,
            "y": 82,
            "width": 10,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "leg-wave",
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "看鴿子媽媽照顧蛋",
          "看看蛋的變化",
          "揮揮手，說再見"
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
          "level": 3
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
            "para": 4,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "795056c3",
              "ebf316ce"
            ]
          },
          {
            "para": 4,
            "sentences": [
              2,
              3,
              4
            ],
            "sha": [
              "b62c9f64",
              "143168af",
              "6d5a2376"
            ]
          },
          {
            "para": 4,
            "sentences": [
              5
            ],
            "sha": [
              "c63e35b3"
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
          "id": "egg-evidence-4",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "795056c3",
                "ebf316ce"
              ]
            },
            {
              "para": 4,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "b62c9f64",
                "143168af",
                "6d5a2376"
              ]
            },
            {
              "para": 4,
              "sentences": [
                5
              ],
              "sha": [
                "c63e35b3"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "egg-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "發現蛋有裂痕",
            "想到書裡的故事",
            "用絲把蛋補好",
            "小鴿子出生"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "鴿子媽媽先發現裂痕，才到處求救。",
            "小蜘蛛想到女媧補天，才有了辦法。",
            "有了辦法，他們一起搶救寶貝蛋。",
            "蛋補好，媽媽細心照顧，小鴿子才出生。"
          ],
          "hints": [
            "先找故事的開頭和最後的結果。",
            "小蜘蛛是先想到辦法，還是先補蛋？",
            "照發現裂痕、想到故事、補蛋、出生的經過排。"
          ],
          "explanation": "先發現裂痕，再想到書裡的故事，用絲補好蛋，小鴿子就出生了。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                1
              ],
              "sha": [
                "1bc3d74e"
              ]
            },
            {
              "para": 1,
              "sentences": [
                4
              ],
              "sha": [
                "7b91cd55"
              ]
            },
            {
              "para": 2,
              "sentences": [
                0
              ],
              "sha": [
                "21f8cc09"
              ]
            },
            {
              "para": 3,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "bba6a57a",
                "9bb12c6e"
              ]
            },
            {
              "para": 4,
              "sentences": [
                4
              ],
              "sha": [
                "6d5a2376"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "egg-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "小鴿子平安的出生了",
            "小蜘蛛離開了"
          ],
          "answer": 0,
          "why": [
            "這張卡說出寶貝蛋最後怎麼了。",
            "小蜘蛛放心離開，是因為小鴿子已經平安出生。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "小鴿子平安的出生了",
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
                "b62c9f64",
                "143168af",
                "6d5a2376",
                "c63e35b3"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-chick.webp",
            "sprites/summary-bye.webp"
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
                1
              ],
              "sha": [
                "795056c3",
                "ebf316ce"
              ]
            }
          ],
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
                2,
                3,
                4
              ],
              "sha": [
                "b62c9f64",
                "143168af",
                "6d5a2376"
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
              "para": 4,
              "sentences": [
                5
              ],
              "sha": [
                "c63e35b3"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "strategy",
          "id": "egg-cause",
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
          "id": "egg-cause",
          "type": "causeEffect",
          "prompt": "小鴿子為什麼平安？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "蛋補好以後，誰在照顧它？",
          "explanation": "小蜘蛛把蛋補好，鴿子媽媽也細心照顧，小鴿子才平安出生。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                3
              ],
              "sha": [
                "9bb12c6e"
              ]
            },
            {
              "para": 3,
              "sentences": [
                6
              ],
              "sha": [
                "dcac5bdb"
              ]
            },
            {
              "para": 4,
              "sentences": [
                0
              ],
              "sha": [
                "795056c3"
              ]
            },
            {
              "para": 4,
              "sentences": [
                4
              ],
              "sha": [
                "6d5a2376"
              ]
            }
          ],
          "options": [
            {
              "label": "蛋補好了，媽媽也照顧",
              "x": 54.3,
              "y": 50,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    3
                  ],
                  "sha": [
                    "9bb12c6e"
                  ]
                },
                {
                  "para": 4,
                  "sentences": [
                    0
                  ],
                  "sha": [
                    "795056c3"
                  ]
                }
              ]
            },
            {
              "label": "天空的破洞補好了",
              "x": 56.5,
              "y": 14,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    7
                  ],
                  "sha": [
                    "f9c4c9cd"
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
