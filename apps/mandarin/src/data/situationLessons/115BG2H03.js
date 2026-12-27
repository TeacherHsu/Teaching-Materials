// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG2H03",
  "version": 1,
  "title": "紫斑蝶向北飛",
  "gateTitle": "走進紫斑蝶向北飛",
  "introduction": "你是一隻小紫斑蝶。春天到了，和姐姐、同伴一起飛向遠遠的北方。",
  "assetBase": "assets/situation/115BG2H03/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    5,
    14,
    15,
    7
  ],
  "sentenceCount": 41,
  "storySentenceCount": 41,
  "summaryLast": true,
  "speakers": {
    "1:0": "",
    "1:1": "",
    "1:2": "風兒",
    "1:3": "",
    "1:4": "",
    "2:0": "",
    "2:1": "",
    "2:2": "",
    "2:3": "",
    "2:4": "",
    "2:5": "",
    "2:6": "",
    "2:7": "姐姐",
    "2:8": "姐姐",
    "2:9": "姐姐",
    "2:10": "",
    "2:11": "",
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
    "3:10": "",
    "3:11": "",
    "3:12": "",
    "3:13": "",
    "3:14": "",
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": "",
    "4:4": "",
    "4:5": "",
    "4:6": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第3、4、5、7題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "小紫斑蝶",
    "context": "你用小紫斑蝶的眼睛，跟著大家一起飛。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "小紫斑蝶的心情",
    "subject": "小紫斑蝶",
    "states": [
      "好緊張",
      "一點也不害怕",
      "很快樂"
    ],
    "faces": [
      "😟",
      "😌",
      "😄"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 2,
        "n": 5,
        "state": 0,
        "level": 3
      },
      {
        "para": 3,
        "n": 14,
        "state": 1,
        "level": 3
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
      "紫斑蝶為什麼像「紫色的風」？說說看，他們飛過天空的時候是什麼樣子。"
    ]
  ],
  "ending": {
    "title": "北方到了",
    "refs": [
      {
        "para": 4,
        "sentences": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "sha": [
          "c449230c",
          "b40ebabc",
          "af76afa6",
          "daa01e01",
          "22ece276",
          "964267a3"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "fly-1",
      "act": 1,
      "title": "要出發了",
      "goal": "望向遠方",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H03/",
      "art": {
        "images": [
          "south.webp",
          "far.webp",
          "sister.webp",
          "flyup.webp"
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
          0,
          2,
          3,
          3
        ],
        "actStepImages": [
          1,
          0,
          2,
          3,
          3
        ],
        "resultImage": 3
      },
      "operation": {
        "type": "observe",
        "steps": [
          "far",
          "sister",
          "wings",
          "bye"
        ],
        "objects": [
          {
            "action": "far",
            "label": "遠方的天空",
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
            "fromStep": 0,
            "toStep": 0,
            "viewMotion": "approach"
          },
          {
            "action": "sister",
            "label": "姐姐",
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
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "wings",
            "label": "我的翅膀",
            "x": 50,
            "y": 80,
            "width": 11,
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
            "sprite": "me"
          },
          {
            "action": "bye",
            "label": "喜歡的花朵",
            "x": 50,
            "y": 74,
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
          "望向遠方",
          "飛到姐姐身邊",
          "拍拍自己的翅膀",
          "和花朵說再見"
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
        },
        {
          "state": 0,
          "level": 3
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
              "e33605fc"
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
              2,
              3,
              4
            ],
            "sha": [
              "4f169d0e",
              "c068d13a",
              "c852b707",
              "b187c856"
            ]
          },
          {
            "para": 2,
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
              "44cda3b1",
              "b384baca",
              "e96e983b",
              "635a966f",
              "b5189a2e",
              "0c478329",
              "47627b0a"
            ]
          },
          {
            "para": 2,
            "sentences": [
              7,
              8,
              9
            ],
            "sha": [
              "2f10f8b4",
              "26afe370",
              "3eefc6ba"
            ]
          },
          {
            "para": 2,
            "sentences": [
              10,
              11,
              12,
              13
            ],
            "sha": [
              "a738aa4a",
              "de721db1",
              "baa4109c",
              "014d6db7"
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
          "id": "fly-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0
              ],
              "sha": [
                "e33605fc"
              ]
            },
            {
              "para": 1,
              "sentences": [
                1,
                2,
                3,
                4
              ],
              "sha": [
                "4f169d0e",
                "c068d13a",
                "c852b707",
                "b187c856"
              ]
            },
            {
              "para": 2,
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
                "44cda3b1",
                "b384baca",
                "e96e983b",
                "635a966f",
                "b5189a2e",
                "0c478329",
                "47627b0a"
              ]
            },
            {
              "para": 2,
              "sentences": [
                7,
                8,
                9
              ],
              "sha": [
                "2f10f8b4",
                "26afe370",
                "3eefc6ba"
              ]
            },
            {
              "para": 2,
              "sentences": [
                10,
                11,
                12,
                13
              ],
              "sha": [
                "a738aa4a",
                "de721db1",
                "baa4109c",
                "014d6db7"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "fly-why",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "紫斑蝶為什麼要飛到北方？",
          "options": [
            "那裡有更多花朵",
            "那裡有更多屋子",
            "要去找姐姐"
          ],
          "answer": 0,
          "why": [
            "遠方有更多花朵，是大家喜歡的地方。",
            "課文沒有說北方有很多屋子。",
            "姐姐和大家一起飛，不用去找。"
          ],
          "hints": [
            "先找出說到遠方的那幾句。",
            "遠方有什麼東西，讓大家喜歡？",
            "讀第2段前三句。"
          ],
          "explanation": "遠方有更多花朵，所以紫斑蝶要飛到北方。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "b384baca",
                "e96e983b"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "fly-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "春天到了，紫斑蝶要飛向北方",
            "花朵很美麗"
          ],
          "answer": 0,
          "why": [
            "這張卡說出誰在什麼時候要做什麼。",
            "這張卡只說花的樣子，沒有說紫斑蝶要做的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "春天到了，紫斑蝶要飛向北方",
          "refs": [
            {
              "para": 1,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "c852b707",
                "b187c856"
              ]
            },
            {
              "para": 2,
              "sentences": [
                10,
                11,
                12,
                13
              ],
              "sha": [
                "a738aa4a",
                "de721db1",
                "baa4109c",
                "014d6db7"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-go.webp",
            "sprites/summary-flower.webp"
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
                "e33605fc"
              ]
            }
          ],
          "imageIndex": 0,
          "hideOperations": true
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 1,
              "sentences": [
                1,
                2,
                3,
                4
              ],
              "sha": [
                "4f169d0e",
                "c068d13a",
                "c852b707",
                "b187c856"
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
              "para": 2,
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
                "44cda3b1",
                "b384baca",
                "e96e983b",
                "635a966f",
                "b5189a2e",
                "0c478329",
                "47627b0a"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "strategy",
          "id": "fly-nervous",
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
              "para": 2,
              "sentences": [
                7,
                8,
                9
              ],
              "sha": [
                "2f10f8b4",
                "26afe370",
                "3eefc6ba"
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
                10,
                11,
                12,
                13
              ],
              "sha": [
                "a738aa4a",
                "de721db1",
                "baa4109c",
                "014d6db7"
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
          "id": "fly-nervous",
          "type": "emotionClue",
          "prompt": "想到什麼覺得緊張？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "哪一個會讓他擔心自己飛不到？",
          "refs": [
            {
              "para": 2,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "b5189a2e",
                "0c478329"
              ]
            }
          ],
          "options": [
            {
              "label": "要飛很遠的路",
              "x": 50,
              "y": 40,
              "states": [
                0
              ],
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    4,
                    5
                  ],
                  "sha": [
                    "b5189a2e",
                    "0c478329"
                  ]
                }
              ]
            },
            {
              "label": "美麗的花朵",
              "x": 55,
              "y": 70,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    1,
                    2
                  ],
                  "sha": [
                    "b384baca",
                    "e96e983b"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 2,
        "n": 5
      }
    },
    {
      "id": "fly-2",
      "act": 2,
      "title": "乘著風飛",
      "goal": "順著風往下滑",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H03/",
      "art": {
        "images": [
          "slide.webp",
          "swing.webp",
          "house.webp",
          "orchard.webp",
          "purple.webp"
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
        "resultImage": 4,
        "stepOverlays": [
          {
            "sprite": "me",
            "x": 44,
            "y": 70.938,
            "width": 12,
            "height": 28.125,
            "fromStep": 2,
            "toStep": 3,
            "imageIndices": [
              2,
              3
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "slide",
          "swing",
          "house",
          "orchard"
        ],
        "objects": [
          {
            "action": "slide",
            "label": "我",
            "x": 45,
            "y": 52,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "me",
            "path": [
              [
                45,
                52
              ],
              [
                54.5,
                71
              ]
            ],
            "drawPath": [
              [
                45,
                52
              ],
              [
                45.26,
                54.04
              ],
              [
                45.61,
                56
              ],
              [
                46.06,
                57.88
              ],
              [
                46.61,
                59.67
              ],
              [
                47.26,
                61.37
              ],
              [
                48,
                63
              ],
              [
                48.84,
                64.54
              ],
              [
                49.78,
                66
              ],
              [
                50.81,
                67.38
              ],
              [
                51.94,
                68.67
              ],
              [
                53.17,
                69.88
              ],
              [
                54.5,
                71
              ]
            ],
            "tolerance": 6,
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "swing",
            "label": "我",
            "x": 45,
            "y": 56,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "me",
            "path": [
              [
                45,
                56
              ],
              [
                50,
                70
              ],
              [
                55,
                56
              ]
            ],
            "drawPath": [
              [
                45,
                56
              ],
              [
                45.83,
                60.28
              ],
              [
                46.67,
                63.78
              ],
              [
                47.5,
                66.5
              ],
              [
                48.33,
                68.44
              ],
              [
                49.17,
                69.61
              ],
              [
                50,
                70
              ],
              [
                50.83,
                69.61
              ],
              [
                51.67,
                68.44
              ],
              [
                52.5,
                66.5
              ],
              [
                53.33,
                63.78
              ],
              [
                54.17,
                60.28
              ],
              [
                55,
                56
              ]
            ],
            "tolerance": 6,
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "house",
            "label": "屋子",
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
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "orchard",
            "label": "果園",
            "x": 50,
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
          }
        ],
        "prompts": [
          "順著風往下滑",
          "隨著風左右搖",
          "飛過屋子",
          "飛過果園"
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
        "tracePrompt": "沿著風慢慢飛"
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
              "96f30628",
              "5fd29299",
              "4fbab216",
              "6b27c5b5"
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
              "5fd29299",
              "2668c85c",
              "ba451846"
            ]
          },
          {
            "para": 3,
            "sentences": [
              7,
              8
            ],
            "sha": [
              "0e3d337b",
              "984fcf82"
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
          "id": "fly-evidence-2",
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
                "96f30628",
                "5fd29299",
                "4fbab216",
                "6b27c5b5"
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
                "5fd29299",
                "2668c85c",
                "ba451846"
              ]
            },
            {
              "para": 3,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "0e3d337b",
                "984fcf82"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "fly-swing",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "哪一種飛法像在盪秋千？",
          "options": [
            "被風搖來搖去",
            "被風吹得好快",
            "停在花上休息"
          ],
          "answer": 0,
          "why": [
            "盪秋千會一來一回，和被風搖來搖去很像。",
            "飛得好快，像的是溜滑梯。",
            "停在花上沒有搖動，不像盪秋千。"
          ],
          "hints": [
            "先找出說到秋千的那一句。",
            "盪秋千的時候，身體怎麼動？",
            "讀第3段第五句到第七句。"
          ],
          "explanation": "風把紫斑蝶搖來搖去，就像盪秋千一樣。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                4,
                5,
                6
              ],
              "sha": [
                "5fd29299",
                "2668c85c",
                "ba451846"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "fly-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他們乘著風，飛過很多地方",
            "屋子有屋頂"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他們怎麼飛、飛過哪裡。",
            "這張卡只說屋子的樣子，沒有說紫斑蝶做的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他們乘著風，飛過很多地方",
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
                6,
                7,
                8
              ],
              "sha": [
                "96f30628",
                "5fd29299",
                "4fbab216",
                "6b27c5b5",
                "5fd29299",
                "2668c85c",
                "ba451846",
                "0e3d337b",
                "984fcf82"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-wind.webp",
            "sprites/summary-roof.webp"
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
                3
              ],
              "sha": [
                "96f30628",
                "5fd29299",
                "4fbab216",
                "6b27c5b5"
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
                4,
                5,
                6
              ],
              "sha": [
                "5fd29299",
                "2668c85c",
                "ba451846"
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
              "para": 3,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "0e3d337b",
                "984fcf82"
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
    },
    {
      "id": "fly-3",
      "act": 3,
      "title": "繼續往北飛",
      "goal": "跟著同伴穿過大雨",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H03/",
      "art": {
        "images": [
          "purple.webp",
          "rain.webp",
          "bird.webp",
          "close.webp"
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
          3,
          3
        ],
        "actStepImages": [
          1,
          2,
          3,
          3
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "me",
            "x": 44,
            "y": 70.938,
            "width": 12,
            "height": 28.125,
            "fromStep": 0,
            "toStep": 0,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "me",
            "x": 43.5,
            "y": 55.453,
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
          "rain",
          "bird",
          "close"
        ],
        "objects": [
          {
            "action": "rain",
            "label": "雨中的同伴",
            "x": 50,
            "y": 47,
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
            "action": "bird",
            "label": "大葉子",
            "x": 50,
            "y": 37,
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
            "action": "close",
            "label": "我",
            "x": 50,
            "y": 85,
            "width": 10,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "me",
            "region": "friends",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "close-target",
            "label": "把物件移到這裡",
            "x": 48,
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
            "region": "friends",
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "跟著同伴穿過大雨",
          "躲到大葉子下面",
          "飛到同伴身邊"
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
          "friends": {
            "left": 42.5,
            "right": 53.5,
            "top": 46,
            "bottom": 70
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
            "para": 3,
            "sentences": [
              9,
              10
            ],
            "sha": [
              "0ad8f40e",
              "3a974a3e"
            ]
          },
          {
            "para": 3,
            "sentences": [
              11
            ],
            "sha": [
              "25c08247"
            ]
          },
          {
            "para": 3,
            "sentences": [
              12,
              13,
              14
            ],
            "sha": [
              "5f689784",
              "5eaa0c18",
              "2aacdb7d"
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
          "id": "fly-evidence-3",
          "refs": [
            {
              "para": 3,
              "sentences": [
                9,
                10
              ],
              "sha": [
                "0ad8f40e",
                "3a974a3e"
              ]
            },
            {
              "para": 3,
              "sentences": [
                11
              ],
              "sha": [
                "25c08247"
              ]
            },
            {
              "para": 3,
              "sentences": [
                12,
                13,
                14
              ],
              "sha": [
                "5f689784",
                "5eaa0c18",
                "2aacdb7d"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "fly-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "有大家陪著，遇到困難也不怕",
            "天空有雲"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他們遇到困難時怎麼樣。",
            "這張卡只說天空的樣子，沒有說他們怎麼了。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "有大家陪著，遇到困難也不怕",
          "refs": [
            {
              "para": 3,
              "sentences": [
                9,
                10,
                11,
                12,
                13,
                14
              ],
              "sha": [
                "0ad8f40e",
                "3a974a3e",
                "25c08247",
                "5f689784",
                "5eaa0c18",
                "2aacdb7d"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-together.webp",
            "sprites/summary-cloud.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "strategy",
          "id": "fly-predict",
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
                9,
                10
              ],
              "sha": [
                "0ad8f40e",
                "3a974a3e"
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
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                11
              ],
              "sha": [
                "25c08247"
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
                12,
                13,
                14
              ],
              "sha": [
                "5f689784",
                "5eaa0c18",
                "2aacdb7d"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "strategy",
          "id": "fly-cause",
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
          "id": "fly-predict",
          "type": "predict",
          "prompt": "路上會遇到什麼？",
          "options": [
            "大雨",
            "好吃的花蜜",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 3,
            "n": 10
          },
          "refs": [
            {
              "para": 3,
              "sentences": [
                9,
                10,
                11
              ],
              "sha": [
                "0ad8f40e",
                "3a974a3e",
                "25c08247"
              ]
            }
          ]
        },
        {
          "id": "fly-cause",
          "type": "causeEffect",
          "prompt": "他為什麼不害怕？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "路上又有大雨又有鳥，誰和他在一起？",
          "explanation": "有大家陪著，遇到大雨和鳥，他也不怕。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                12,
                13,
                14
              ],
              "sha": [
                "5f689784",
                "5eaa0c18",
                "2aacdb7d"
              ]
            }
          ],
          "options": [
            {
              "label": "有大家陪著",
              "x": 50,
              "y": 50,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    13
                  ],
                  "sha": [
                    "5eaa0c18"
                  ]
                }
              ]
            },
            {
              "label": "雨很小",
              "x": 49,
              "y": 28,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    10
                  ],
                  "sha": [
                    "3a974a3e"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "fly-4",
      "act": 4,
      "title": "北方到了",
      "goal": "慢慢拍動翅膀",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H03/",
      "art": {
        "images": [
          "tired.webp",
          "north.webp",
          "land.webp"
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
          2
        ],
        "actStepImages": [
          0,
          1,
          1,
          2
        ],
        "resultImage": 2
      },
      "operation": {
        "type": "observe",
        "steps": [
          "flap",
          "trees",
          "land"
        ],
        "objects": [
          {
            "action": "flap",
            "label": "我的翅膀",
            "x": 50,
            "y": 80,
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
            "toStep": 0,
            "sprite": "me"
          },
          {
            "action": "trees",
            "label": "北方的樹木",
            "x": 50,
            "y": 30,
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
            "action": "land",
            "label": "大白花",
            "x": 49.5,
            "y": 70,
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
            "toStep": 2,
            "viewMotion": "approach"
          }
        ],
        "prompts": [
          "慢慢拍動翅膀",
          "看看北方的樹木",
          "飛過去停在花上"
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
              "adb7a8c6"
            ]
          },
          {
            "para": 4,
            "sentences": [
              1
            ],
            "sha": [
              "c449230c"
            ]
          },
          {
            "para": 4,
            "sentences": [
              2,
              3,
              4,
              5,
              6
            ],
            "sha": [
              "b40ebabc",
              "af76afa6",
              "daa01e01",
              "22ece276",
              "964267a3"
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
          "id": "fly-evidence-4",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0
              ],
              "sha": [
                "adb7a8c6"
              ]
            },
            {
              "para": 4,
              "sentences": [
                1
              ],
              "sha": [
                "c449230c"
              ]
            },
            {
              "para": 4,
              "sentences": [
                2,
                3,
                4,
                5,
                6
              ],
              "sha": [
                "b40ebabc",
                "af76afa6",
                "daa01e01",
                "22ece276",
                "964267a3"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "fly-friends",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "「新同伴」是誰？",
          "options": [
            "花、草、樹木",
            "別的紫斑蝶",
            "飛過的鳥"
          ],
          "answer": 0,
          "why": [
            "他說的新同伴，就是北方的花、草、樹木。",
            "別的紫斑蝶是一路一起飛的同伴，不是新同伴。",
            "鳥讓他們覺得可怕，不是新同伴。"
          ],
          "hints": [
            "先找出說到新同伴的那一句。",
            "「這些」指的是前一句的什麼？",
            "讀第4段第四句和第五句。"
          ],
          "explanation": "北方的花、草、樹木，都是他的新同伴。",
          "refs": [
            {
              "para": 4,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "af76afa6",
                "daa01e01"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "fly-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "和花朵說再見",
            "乘著風飛",
            "碰上大雨和鳥",
            "到了北方"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "出發的時候，他先和花朵說再見。",
            "飛上天空後，風帶著他們滑、帶著他們搖。",
            "路上又遇到大雨和可怕的鳥。",
            "最後他們終於飛到北方。"
          ],
          "hints": [
            "先找故事最前面的事。",
            "他們是先乘著風飛，還是先遇到大雨？",
            "照出發、路上、遇到困難、到達來排。"
          ],
          "explanation": "他們先說再見，再乘著風飛，遇到大雨和鳥，最後到了北方。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                13
              ],
              "sha": [
                "014d6db7"
              ]
            },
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
                "5fd29299",
                "4fbab216",
                "6b27c5b5",
                "5fd29299",
                "2668c85c",
                "ba451846"
              ]
            },
            {
              "para": 3,
              "sentences": [
                9,
                10,
                11
              ],
              "sha": [
                "0ad8f40e",
                "3a974a3e",
                "25c08247"
              ]
            },
            {
              "para": 4,
              "sentences": [
                1
              ],
              "sha": [
                "c449230c"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "fly-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他終於飛到北方，看見新同伴",
            "陽光很亮"
          ],
          "answer": 0,
          "why": [
            "這張卡說出故事最後的結果。",
            "這張卡只說天氣，沒有說他到了哪裡。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他終於飛到北方，看見新同伴",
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
                "adb7a8c6",
                "c449230c",
                "b40ebabc",
                "af76afa6",
                "daa01e01",
                "22ece276",
                "964267a3"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-north.webp",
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
              "para": 4,
              "sentences": [
                0
              ],
              "sha": [
                "adb7a8c6"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 4,
              "sentences": [
                1
              ],
              "sha": [
                "c449230c"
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
                2,
                3,
                4,
                5,
                6
              ],
              "sha": [
                "b40ebabc",
                "af76afa6",
                "daa01e01",
                "22ece276",
                "964267a3"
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
