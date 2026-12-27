// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG2H02",
  "version": 1,
  "title": "小水滴愛上探險",
  "gateTitle": "走進小水滴的故事",
  "introduction": "你是小水滴波波，頭上有一個小捲捲。泡泡的頭上有小泡泡。跟著波波，從雲上出發去探險。",
  "assetBase": "assets/situation/115BG2H02/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    7,
    12,
    11,
    8
  ],
  "sentenceCount": 38,
  "storySentenceCount": 38,
  "summaryLast": true,
  "speakers": {
    "1:0": "",
    "1:1": "",
    "1:2": "",
    "1:3": "泡泡",
    "1:4": "泡泡",
    "1:5": "泡泡",
    "1:6": "",
    "2:0": "",
    "2:1": "",
    "2:2": "",
    "2:3": "",
    "2:4": "",
    "2:5": "",
    "2:6": "",
    "2:7": "",
    "2:8": "",
    "2:9": "",
    "2:10": "",
    "2:11": "波波",
    "3:0": "",
    "3:1": "",
    "3:2": "",
    "3:3": "",
    "3:4": "雲媽媽",
    "3:5": "雲媽媽",
    "3:6": "雲媽媽",
    "3:7": "雲媽媽",
    "3:8": "",
    "3:9": "",
    "3:10": "",
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": "",
    "4:4": "",
    "4:5": "",
    "4:6": "",
    "4:7": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第8題（前後比較），對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "波波",
    "context": "你就是小水滴波波，帶著他走進這個故事。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "波波的心情",
    "subject": "波波",
    "states": [
      "害怕",
      "提起勇氣",
      "大開眼界"
    ],
    "faces": [
      "😨",
      "💪",
      "🤩"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 3,
        "n": 2,
        "state": 0,
        "level": 3
      },
      {
        "para": 3,
        "n": 9,
        "state": 1,
        "level": 2
      },
      {
        "para": 4,
        "n": 6,
        "state": 2,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "波波第一次探險很害怕，後來又願意再試一次。說說看，是什麼事情讓他改變了？"
    ]
  ],
  "ending": {
    "title": "下一次探險",
    "refs": [
      {
        "para": 4,
        "sentences": [
          4,
          5,
          6,
          7
        ],
        "sha": [
          "0f66bf31",
          "a28809f3",
          "9b43e0ff",
          "e69c0b91"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "drop-1",
      "act": 1,
      "title": "雲上的故事",
      "goal": "點泡泡，聽他說",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H02/",
      "art": {
        "images": [
          "cloud.webp",
          "lily.webp"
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
          0
        ],
        "actStepImages": [
          0,
          1,
          0
        ],
        "resultImage": 0,
        "stepOverlays": [
          {
            "sprite": "bobo",
            "x": 41.4,
            "y": 58.625,
            "width": 8,
            "height": 18.75,
            "fromStep": 0,
            "toStep": 1,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "bobo-happy",
            "x": 41.4,
            "y": 58.625,
            "width": 8,
            "height": 18.75,
            "fromStep": 2,
            "toStep": 2,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "paopao",
            "x": 50.6,
            "y": 58.625,
            "width": 8,
            "height": 18.75,
            "fromStep": 0,
            "toStep": 2,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "paopao",
            "x": 45.5,
            "y": 39.453,
            "width": 9,
            "height": 21.094,
            "fromStep": 2,
            "toStep": 2,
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
          "roll"
        ],
        "objects": [
          {
            "action": "near",
            "label": "泡泡",
            "x": 54.6,
            "y": 68,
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
            "toStep": 0,
            "viewMotion": "approach"
          },
          {
            "action": "roll",
            "label": "泡泡",
            "x": 45,
            "y": 40,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "paopao",
            "path": [
              [
                45,
                40
              ],
              [
                48,
                54
              ],
              [
                52,
                54
              ],
              [
                55,
                40
              ]
            ],
            "tolerance": 6,
            "fromStep": 1,
            "toStep": 1
          }
        ],
        "prompts": [
          "點泡泡，聽他說",
          "讓泡泡在荷葉上滾"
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
        "regions": {},
        "tracePrompt": "沿著線慢慢滾"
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
              "ee79194a"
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
              "f0e70656",
              "2b6e3ee5"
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
              "82f7629e",
              "c4e76922",
              "cf24ac01"
            ]
          },
          {
            "para": 1,
            "sentences": [
              6
            ],
            "sha": [
              "5422ea9e"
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
          "id": "drop-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0
              ],
              "sha": [
                "ee79194a"
              ]
            },
            {
              "para": 1,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "f0e70656",
                "2b6e3ee5"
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
                "82f7629e",
                "c4e76922",
                "cf24ac01"
              ]
            },
            {
              "para": 1,
              "sentences": [
                6
              ],
              "sha": [
                "5422ea9e"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "drop-who",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "誰在荷葉上滾來滾去？",
          "options": [
            "泡泡",
            "波波",
            "雲媽媽"
          ],
          "answer": 0,
          "why": [
            "泡泡說的是自己的探險故事。",
            "波波在旁邊聽故事，還沒有去探險。",
            "雲媽媽在天空上，沒有到荷葉上。"
          ],
          "hints": [
            "這個故事是誰說的？",
            "「我落在荷葉上」的「我」是誰？",
            "讀第1段，找出正在說故事的小水滴。"
          ],
          "explanation": "泡泡在說自己的故事，所以滾來滾去的是泡泡。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "f0e70656",
                "2b6e3ee5",
                "82f7629e",
                "c4e76922",
                "cf24ac01"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "drop-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "波波聽了故事，也想去探險",
            "荷葉大大的"
          ],
          "answer": 0,
          "why": [
            "這張卡說出波波聽完故事的想法。",
            "荷葉是故事裡的東西，沒有說到波波的想法。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "波波聽了故事，也想去探險",
          "refs": [
            {
              "para": 1,
              "sentences": [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              "sha": [
                "f0e70656",
                "2b6e3ee5",
                "82f7629e",
                "c4e76922",
                "cf24ac01",
                "5422ea9e"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-story.webp",
            "sprites/summary-leaf.webp"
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
                "ee79194a"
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
                1,
                2
              ],
              "sha": [
                "f0e70656",
                "2b6e3ee5"
              ]
            }
          ],
          "imageIndex": 0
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
                "82f7629e",
                "c4e76922",
                "cf24ac01"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 1,
              "sentences": [
                6
              ],
              "sha": [
                "5422ea9e"
              ]
            }
          ],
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
      "strategies": [],
      "meterRevealAt": {
        "para": 3,
        "n": 2
      }
    },
    {
      "id": "drop-2",
      "act": 2,
      "title": "第一次探險",
      "goal": "帶波波向下跳",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H02/",
      "art": {
        "images": [
          "cloud.webp",
          "wind.webp",
          "treeroad.webp",
          "river.webp",
          "sea.webp",
          "treeroad.webp"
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
          3,
          4,
          4
        ],
        "actStepImages": [
          0,
          1,
          2,
          2,
          3,
          4,
          4
        ],
        "resultImage": 4,
        "stepOverlays": [
          {
            "sprite": "paopao",
            "x": 52.5,
            "y": 55.797,
            "width": 7,
            "height": 16.406,
            "fromStep": 0,
            "toStep": 1,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "bobo-scared",
            "x": 42.5,
            "y": 36.453,
            "width": 9,
            "height": 21.094,
            "fromStep": 2,
            "toStep": 2,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "bobo-scared",
            "x": 30,
            "y": 30.625,
            "width": 8,
            "height": 18.75,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              5
            ]
          },
          {
            "sprite": "bobo-scared",
            "x": 66,
            "y": 62.625,
            "width": 8,
            "height": 18.75,
            "fromStep": 4,
            "toStep": 4,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "bobo-scared",
            "x": 50,
            "y": 56.625,
            "width": 8,
            "height": 18.75,
            "fromStep": 5,
            "toStep": 5,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "bobo-scared",
            "x": 45,
            "y": 46.281,
            "width": 10,
            "height": 23.438,
            "fromStep": 5,
            "toStep": 6,
            "imageIndices": [
              4
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "jump",
          "spin",
          "tree",
          "road",
          "river",
          "shout"
        ],
        "objects": [
          {
            "action": "jump",
            "label": "波波",
            "x": 46,
            "y": 60,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "bobo",
            "region": "jump",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "jump-target",
            "label": "把物件移到這裡",
            "x": 46,
            "y": 88,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "jump",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "spin",
            "label": "波波",
            "x": 47,
            "y": 30,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "bobo",
            "path": [
              [
                47,
                30
              ],
              [
                52,
                38
              ],
              [
                52,
                56
              ],
              [
                47,
                64
              ],
              [
                42,
                56
              ],
              [
                42,
                38
              ],
              [
                45.5,
                31
              ]
            ],
            "tolerance": 6,
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "tree",
            "label": "波波",
            "x": 44.5,
            "y": 28,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "bobo-scared",
            "region": "tree",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "tree-target",
            "label": "把物件移到這裡",
            "x": 34,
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
            "region": "tree",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "road",
            "label": "波波",
            "x": 60.5,
            "y": 40,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "bobo-scared",
            "region": "road",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "road-target",
            "label": "把物件移到這裡",
            "x": 70,
            "y": 72,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "road",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "river",
            "label": "波波",
            "x": 43,
            "y": 53,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "bobo-scared",
            "path": [
              [
                43,
                53
              ],
              [
                46,
                61
              ],
              [
                50,
                66
              ],
              [
                54,
                73
              ]
            ],
            "tolerance": 6,
            "fromStep": 4,
            "toStep": 4
          },
          {
            "action": "shout",
            "label": "波波",
            "x": 50,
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
            "fromStep": 5,
            "toStep": 5
          }
        ],
        "prompts": [
          "帶波波向下跳",
          "跟著風轉一圈",
          "落到大樹上",
          "落到馬路旁",
          "順著河水流",
          "點波波，大聲求救"
        ],
        "focus": [
          50,
          47,
          39,
          66,
          48.5,
          50,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {
          "jump": {
            "left": 40,
            "right": 52,
            "top": 77,
            "bottom": 99
          },
          "tree": {
            "left": 28.5,
            "right": 39.5,
            "top": 26,
            "bottom": 50
          },
          "road": {
            "left": 64.5,
            "right": 75.5,
            "top": 60,
            "bottom": 84
          }
        },
        "tracePrompt": "沿著線慢慢移動",
        "traceDark": true,
        "dropDark": true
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
            "para": 2,
            "sentences": [
              0,
              1,
              2,
              3
            ],
            "sha": [
              "3c7fd038",
              "affe3072",
              "a2955ecc",
              "d93b8407"
            ]
          },
          {
            "para": 2,
            "sentences": [
              4
            ],
            "sha": [
              "c9443546"
            ]
          },
          {
            "para": 2,
            "sentences": [
              5
            ],
            "sha": [
              "ff9b20cb"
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
              "0ca4f7a1",
              "2d9b0da8",
              "3aa1fd71"
            ]
          },
          {
            "para": 2,
            "sentences": [
              9,
              10,
              11
            ],
            "sha": [
              "424caaef",
              "e317855d",
              "537ac2a0"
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
          "id": "drop-evidence-2",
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
                "3c7fd038",
                "affe3072",
                "a2955ecc",
                "d93b8407"
              ]
            },
            {
              "para": 2,
              "sentences": [
                4
              ],
              "sha": [
                "c9443546"
              ]
            },
            {
              "para": 2,
              "sentences": [
                5
              ],
              "sha": [
                "ff9b20cb"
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
                "0ca4f7a1",
                "2d9b0da8",
                "3aa1fd71"
              ]
            },
            {
              "para": 2,
              "sentences": [
                9,
                10,
                11
              ],
              "sha": [
                "424caaef",
                "e317855d",
                "537ac2a0"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "drop-help",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "波波為什麼大叫求救？",
          "options": [
            "海浪又高又急",
            "他找不到泡泡",
            "他想回荷葉上"
          ],
          "answer": 0,
          "why": [
            "波波被沖到大海，海浪又高又急，他才大叫。",
            "課文沒有說他在找泡泡。",
            "在荷葉上玩的是泡泡，不是波波。"
          ],
          "hints": [
            "波波大叫的時候，在什麼地方？",
            "那裡的海浪怎麼樣？",
            "讀第2段最後三句，找出大叫前發生的事。"
          ],
          "explanation": "大海的浪又高又急，所以波波大叫求救。",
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
                "3aa1fd71",
                "424caaef",
                "e317855d",
                "537ac2a0"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "drop-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "第一次探險，波波被沖向大海",
            "馬路旁有樹"
          ],
          "answer": 0,
          "why": [
            "這張卡說出波波第一次探險遇到的事。",
            "樹和馬路是路過的地方，沒有說到波波最後怎麼了。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "第一次探險，波波被沖向大海",
          "refs": [
            {
              "para": 2,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "affe3072",
                "a2955ecc"
              ]
            },
            {
              "para": 2,
              "sentences": [
                6,
                7,
                8,
                9,
                10,
                11
              ],
              "sha": [
                "0ca4f7a1",
                "2d9b0da8",
                "3aa1fd71",
                "424caaef",
                "e317855d",
                "537ac2a0"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-sea.webp",
            "sprites/summary-tree.webp"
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
                2,
                3
              ],
              "sha": [
                "3c7fd038",
                "affe3072",
                "a2955ecc",
                "d93b8407"
              ]
            }
          ],
          "imageIndex": 1,
          "focus": 47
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
                4
              ],
              "sha": [
                "c9443546"
              ]
            }
          ],
          "imageIndex": 5,
          "focus": 38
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
              "para": 2,
              "sentences": [
                5
              ],
              "sha": [
                "ff9b20cb"
              ]
            }
          ],
          "imageIndex": 2,
          "focus": 66
        },
        {
          "kind": "act",
          "imageIndex": 3,
          "untilStep": 5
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
                "0ca4f7a1",
                "2d9b0da8",
                "3aa1fd71"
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
              "para": 2,
              "sentences": [
                9,
                10,
                11
              ],
              "sha": [
                "424caaef",
                "e317855d",
                "537ac2a0"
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
        "n": 2
      }
    },
    {
      "id": "drop-3",
      "act": 3,
      "title": "雲媽媽的話",
      "goal": "跟著陽光往上升",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H02/",
      "art": {
        "images": [
          "sunray.webp",
          "cloud.webp",
          "earth.webp",
          "cloud.webp"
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
          2,
          3
        ],
        "actStepImages": [
          0,
          2,
          2,
          3
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "bobo-scared",
            "x": 46,
            "y": 36.625,
            "width": 8,
            "height": 18.75,
            "fromStep": 1,
            "toStep": 1,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "bobo-scared",
            "x": 45.5,
            "y": 58.453,
            "width": 9,
            "height": 21.094,
            "fromStep": 1,
            "toStep": 3,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "bobo",
            "x": 45.5,
            "y": 58.453,
            "width": 9,
            "height": 21.094,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              3
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "rise",
          "plants",
          "animals"
        ],
        "objects": [
          {
            "action": "rise",
            "label": "波波",
            "x": 50,
            "y": 84,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "bobo-scared",
            "path": [
              [
                50,
                84
              ],
              [
                50,
                64
              ],
              [
                50,
                44
              ]
            ],
            "tolerance": 6,
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "plants",
            "label": "植物",
            "x": 35.5,
            "y": 46,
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
            "action": "animals",
            "label": "喝水的動物",
            "x": 66,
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
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "跟著陽光往上升",
          "看看下面的植物",
          "看看下面的動物"
        ],
        "focus": [
          50,
          36,
          66,
          50
        ],
        "silentObserve": true,
        "hideOnResult": true,
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {},
        "tracePrompt": "沿著線往上升",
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
              "b2b3cc18",
              "b8d2b7a4",
              "9431cfb4"
            ]
          },
          {
            "para": 3,
            "sentences": [
              3,
              4
            ],
            "sha": [
              "f52609b9",
              "a08b07f2"
            ]
          },
          {
            "para": 3,
            "sentences": [
              5,
              6,
              7
            ],
            "sha": [
              "7d7017ed",
              "77235b2f",
              "21977e91"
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
              "d646d9f5",
              "e29ac200",
              "81bc4b51"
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
          "id": "drop-evidence-3",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "b2b3cc18",
                "b8d2b7a4",
                "9431cfb4"
              ]
            },
            {
              "para": 3,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "f52609b9",
                "a08b07f2"
              ]
            },
            {
              "para": 3,
              "sentences": [
                5,
                6,
                7
              ],
              "sha": [
                "7d7017ed",
                "77235b2f",
                "21977e91"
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
                "d646d9f5",
                "e29ac200",
                "81bc4b51"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "drop-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "波波知道水很重要，想再試試看",
            "太陽在天空"
          ],
          "answer": 0,
          "why": [
            "這張卡說出波波改變想法的原因。",
            "太陽在天空是畫面，沒有說到波波的想法。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "波波知道水很重要，想再試試看",
          "refs": [
            {
              "para": 3,
              "sentences": [
                5,
                6,
                7,
                8,
                9,
                10
              ],
              "sha": [
                "7d7017ed",
                "77235b2f",
                "21977e91",
                "d646d9f5",
                "e29ac200",
                "81bc4b51"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-water.webp",
            "sprites/summary-sun.webp"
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
                2
              ],
              "sha": [
                "b2b3cc18",
                "b8d2b7a4",
                "9431cfb4"
              ]
            }
          ],
          "imageIndex": 0,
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
              "para": 3,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "f52609b9",
                "a08b07f2"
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
                5,
                6,
                7
              ],
              "sha": [
                "7d7017ed",
                "77235b2f",
                "21977e91"
              ]
            }
          ],
          "imageIndex": 2,
          "focus": 52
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
                "d646d9f5",
                "e29ac200",
                "81bc4b51"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "strategy",
          "id": "drop-cause",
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
          "id": "drop-cause",
          "type": "causeEffect",
          "prompt": "他為什麼想再試一次？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "雲媽媽說，有了水會怎麼樣？",
          "explanation": "雲媽媽說水能幫助植物和動物，波波想了想，決定再試試看。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10
              ],
              "sha": [
                "f52609b9",
                "a08b07f2",
                "7d7017ed",
                "77235b2f",
                "21977e91",
                "d646d9f5",
                "e29ac200",
                "81bc4b51"
              ]
            }
          ],
          "options": [
            {
              "label": "水能幫助植物和動物",
              "x": 50,
              "y": 41,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    5,
                    6,
                    7
                  ],
                  "sha": [
                    "7d7017ed",
                    "77235b2f",
                    "21977e91"
                  ]
                }
              ]
            },
            {
              "label": "荷葉上很好玩",
              "x": 56,
              "y": 68,
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    3,
                    4,
                    5
                  ],
                  "sha": [
                    "82f7629e",
                    "c4e76922",
                    "cf24ac01"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 3,
        "n": 2
      }
    },
    {
      "id": "drop-4",
      "act": 4,
      "title": "再試一次",
      "goal": "牽起小水滴的手",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H02/",
      "art": {
        "images": [
          "cloud.webp",
          "desert.webp",
          "desert-rain.webp",
          "flowers.webp"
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
          2,
          3
        ],
        "actStepImages": [
          0,
          0,
          1,
          2,
          3
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "bobo",
            "x": 41.2,
            "y": 58.625,
            "width": 8,
            "height": 18.75,
            "fromStep": 0,
            "toStep": 0,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "friends",
            "x": 49.85,
            "y": 56.867,
            "width": 9.5,
            "height": 22.266,
            "fromStep": 0,
            "toStep": 0,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "trio",
            "x": 43.5,
            "y": 30.766,
            "width": 13,
            "height": 30.469,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "bobo-happy",
            "x": 45,
            "y": 22.281,
            "width": 10,
            "height": 23.438,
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
          "hold",
          "fall",
          "land",
          "bloom"
        ],
        "objects": [
          {
            "action": "hold",
            "label": "小水滴的手",
            "x": 50.3,
            "y": 70,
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
            "action": "fall",
            "label": "手拉手的小水滴",
            "x": 50,
            "y": 60,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "trio",
            "region": "fall",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "fall-target",
            "label": "把物件移到這裡",
            "x": 50,
            "y": 88,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "fall",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "land",
            "label": "手拉手的小水滴",
            "x": 50,
            "y": 30,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "trio",
            "region": "land",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "land-target",
            "label": "把物件移到這裡",
            "x": 50,
            "y": 70,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "land",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "bloom",
            "label": "濕濕的沙地",
            "x": 50,
            "y": 72,
            "width": 10,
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
          "牽起小水滴的手",
          "一起向下跳",
          "落在沙地上",
          "看看沙地的變化"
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
        "regions": {
          "fall": {
            "left": 43,
            "right": 57,
            "top": 77,
            "bottom": 99
          },
          "land": {
            "left": 43,
            "right": 57,
            "top": 57,
            "bottom": 83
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
            "para": 4,
            "sentences": [
              0,
              1,
              2,
              3
            ],
            "sha": [
              "7e797317",
              "4761b289",
              "aa7f84dd",
              "d0ad5628"
            ]
          },
          {
            "para": 4,
            "sentences": [
              4,
              5,
              6,
              7
            ],
            "sha": [
              "0f66bf31",
              "a28809f3",
              "9b43e0ff",
              "e69c0b91"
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
          "id": "drop-evidence-4",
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
                "7e797317",
                "4761b289",
                "aa7f84dd",
                "d0ad5628"
              ]
            },
            {
              "para": 4,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "0f66bf31",
                "a28809f3",
                "9b43e0ff",
                "e69c0b91"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "drop-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "聽泡泡說故事",
            "第一次探險很害怕",
            "雲媽媽說水很重要",
            "沙漠開出花海"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "波波先聽故事，才想去探險。",
            "第一次探險以後，他再也不想去了。",
            "聽了雲媽媽的話，他才決定再試試看。",
            "再試一次以後，沙漠開出花海，這是最後的結果。"
          ],
          "hints": [
            "先找故事的開頭和最後的結果。",
            "雲媽媽說話，是在第一次探險以前還是以後？",
            "照聽故事、第一次探險、雲媽媽說話、花海的經過排。"
          ],
          "explanation": "他聽了故事去探險，害怕以後聽雲媽媽說話，再試一次看到花海。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              "sha": [
                "f0e70656",
                "2b6e3ee5",
                "82f7629e",
                "c4e76922",
                "cf24ac01",
                "5422ea9e"
              ]
            },
            {
              "para": 3,
              "sentences": [
                2,
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "9431cfb4",
                "f52609b9",
                "a08b07f2",
                "7d7017ed",
                "77235b2f",
                "21977e91"
              ]
            },
            {
              "para": 4,
              "sentences": [
                5
              ],
              "sha": [
                "a28809f3"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "drop-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "沙漠開出花海，波波想再去探險",
            "小水滴手拉手"
          ],
          "answer": 0,
          "why": [
            "這張卡說出最後的結果和波波的想法。",
            "手拉手是出發時的動作，沒有說到最後的結果。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "沙漠開出花海，波波想再去探險",
          "refs": [
            {
              "para": 4,
              "sentences": [
                5,
                6,
                7
              ],
              "sha": [
                "a28809f3",
                "9b43e0ff",
                "e69c0b91"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-bloom.webp",
            "sprites/summary-hands.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "act",
          "imageIndex": 0,
          "untilStep": 3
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
                "7e797317",
                "4761b289",
                "aa7f84dd",
                "d0ad5628"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "strategy",
          "id": "drop-predict",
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
              "para": 4,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "0f66bf31",
                "a28809f3",
                "9b43e0ff",
                "e69c0b91"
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
          "id": "drop-predict",
          "type": "predict",
          "prompt": "沙漠會變成怎樣？",
          "options": [
            "開出花",
            "還是一樣",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 4,
            "n": 5
          },
          "refs": [
            {
              "para": 4,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "aa7f84dd",
                "d0ad5628"
              ]
            },
            {
              "para": 4,
              "sentences": [
                5
              ],
              "sha": [
                "a28809f3"
              ]
            }
          ]
        }
      ]
    }
  ]
};
