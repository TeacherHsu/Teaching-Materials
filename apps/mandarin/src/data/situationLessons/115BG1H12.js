// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG1H12",
  "version": 1,
  "title": "上臺說故事",
  "gateTitle": "走進上臺說故事",
  "introduction": "你是課文裡的「我」。下星期要上臺說故事，和千千、亮亮一起想辦法。",
  "assetBase": "assets/situation/115BG1H12/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    6,
    5,
    6,
    4
  ],
  "sentenceCount": 21,
  "storySentenceCount": 21,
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
    "3:0": "",
    "3:1": "",
    "3:2": "",
    "3:3": "",
    "3:4": "",
    "3:5": "",
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第2、3、6題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "我",
    "context": "你用「我」的眼睛和雙手，走進這個故事。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "上臺的心情",
    "subject": "我們",
    "subjects": [
      "千千",
      "我們",
      "大家"
    ],
    "states": [
      "不敢",
      "勇敢",
      "開心"
    ],
    "faces": [
      "😟",
      "😃",
      "😄"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 1,
        "n": 2,
        "state": 0,
        "level": 3
      },
      {
        "para": 3,
        "n": 1,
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
      "千千、亮亮和我，每個人怕的事情不一樣。說說看，他們一起上臺以後，怎麼幫忙彼此？"
    ]
  ],
  "ending": {
    "title": "我們做到了",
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
          "aa60cac0",
          "692003f0",
          "451aba9c",
          "17dc3f8d"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "stage-1",
      "act": 1,
      "title": "誰能上臺呢",
      "goal": "看看小舞臺",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG1H12/",
      "art": {
        "images": [
          "stage.webp",
          "worry.webp"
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
          1
        ],
        "actStepImages": [
          0,
          1,
          1,
          1,
          1
        ],
        "resultImage": 1
      },
      "operation": {
        "type": "observe",
        "steps": [
          "stage",
          "qian",
          "liang",
          "me"
        ],
        "objects": [
          {
            "action": "stage",
            "label": "小舞臺",
            "x": 50,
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
            "fromStep": 0,
            "toStep": 0,
            "viewMotion": "approach"
          },
          {
            "action": "qian",
            "label": "千千",
            "x": 45,
            "y": 43,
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
            "action": "liang",
            "label": "亮亮",
            "x": 55,
            "y": 43,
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
            "action": "me",
            "label": "我的想法",
            "x": 50,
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
            "sprite": "thought",
            "fromStep": 3,
            "toStep": 3
          }
        ],
        "prompts": [
          "看看小舞臺",
          "看看千千",
          "看看亮亮",
          "想想我要說什麼"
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
        "intro": [
          {
            "para": 1,
            "sentences": [
              0
            ],
            "sha": [
              "5cc4ba08"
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
              "c7eb61d9"
            ]
          },
          {
            "para": 1,
            "sentences": [
              2
            ],
            "sha": [
              "4d24c5d7"
            ]
          },
          {
            "para": 1,
            "sentences": [
              3
            ],
            "sha": [
              "2f32362f"
            ]
          },
          {
            "para": 1,
            "sentences": [
              4,
              5
            ],
            "sha": [
              "7c8d6d22",
              "c874806b"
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
          "id": "stage-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0
              ],
              "sha": [
                "5cc4ba08"
              ]
            },
            {
              "para": 1,
              "sentences": [
                1
              ],
              "sha": [
                "c7eb61d9"
              ]
            },
            {
              "para": 1,
              "sentences": [
                2
              ],
              "sha": [
                "4d24c5d7"
              ]
            },
            {
              "para": 1,
              "sentences": [
                3
              ],
              "sha": [
                "2f32362f"
              ]
            },
            {
              "para": 1,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "7c8d6d22",
                "c874806b"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "stage-me",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "「我」怕上臺會怎樣？",
          "options": [
            "忘記要說什麼",
            "說話會發抖",
            "不敢一個人上臺"
          ],
          "answer": 0,
          "why": [
            "「我」怕的是忘記要說什麼。",
            "說話會發抖的是亮亮。",
            "不敢一個人上臺的是千千。"
          ],
          "hints": [
            "先找出說到「我」的那一句。",
            "千千和亮亮怕的事情，和我一樣嗎？",
            "讀第1段倒數第二句。"
          ],
          "explanation": "三個人怕的事情不一樣，「我」會忘記要說什麼。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "4d24c5d7",
                "2f32362f",
                "7c8d6d22"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "stage-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "三個人都怕上臺說故事",
            "教室有小舞臺"
          ],
          "answer": 0,
          "why": [
            "這張卡說出三個人都遇到困難。",
            "這張卡只說教室的東西，沒有說三個人怎麼了。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "三個人都怕上臺說故事",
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
                "c7eb61d9",
                "4d24c5d7",
                "2f32362f",
                "7c8d6d22",
                "c874806b"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-afraid.webp",
            "sprites/summary-stage.webp"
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
                "5cc4ba08"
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
                "c7eb61d9"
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
              "para": 1,
              "sentences": [
                2
              ],
              "sha": [
                "4d24c5d7"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "strategy",
          "id": "stage-who",
          "imageIndex": 1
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
              "para": 1,
              "sentences": [
                3
              ],
              "sha": [
                "2f32362f"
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
                4,
                5
              ],
              "sha": [
                "7c8d6d22",
                "c874806b"
              ]
            }
          ],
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
          "id": "stage-who",
          "type": "emotionClue",
          "prompt": "誰不敢一個人上臺？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "想一想，剛才說的是誰？",
          "refs": [
            {
              "para": 1,
              "sentences": [
                2
              ],
              "sha": [
                "4d24c5d7"
              ]
            }
          ],
          "options": [
            {
              "label": "千千",
              "x": 45,
              "y": 43,
              "states": [
                0
              ],
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    2
                  ],
                  "sha": [
                    "4d24c5d7"
                  ]
                }
              ]
            },
            {
              "label": "亮亮",
              "x": 55,
              "y": 43,
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    3
                  ],
                  "sha": [
                    "2f32362f"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 1,
        "n": 2
      }
    },
    {
      "id": "stage-2",
      "act": 2,
      "title": "想出好辦法",
      "goal": "把故事書給千千",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG1H12/",
      "art": {
        "images": [
          "worry.webp",
          "idea.webp",
          "book.webp",
          "hood.webp"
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
            "sprite": "mittens",
            "x": 45,
            "y": 74.281,
            "width": 10,
            "height": 23.438,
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
          "book",
          "wolf",
          "sheep"
        ],
        "objects": [
          {
            "action": "book",
            "label": "故事書",
            "x": 52,
            "y": 84,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "book",
            "region": "qian",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "book-target",
            "label": "把物件移到這裡",
            "x": 45,
            "y": 57,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "qian",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "wolf",
            "label": "狼的裝扮",
            "x": 48,
            "y": 84,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "wolf",
            "region": "liang",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "wolf-target",
            "label": "把物件移到這裡",
            "x": 55,
            "y": 40,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "liang",
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "sheep",
            "label": "小羊的裝扮",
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
            "sprite": "sheep",
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "把故事書給千千",
          "把狼的裝扮給亮亮",
          "換上小羊的裝扮"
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
          "qian": {
            "left": 40.25,
            "right": 49.75,
            "top": 45,
            "bottom": 69
          },
          "liang": {
            "left": 50.25,
            "right": 59.75,
            "top": 26,
            "bottom": 54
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
              1
            ],
            "sha": [
              "5c34acc6",
              "ffd5e643"
            ]
          },
          {
            "para": 2,
            "sentences": [
              2
            ],
            "sha": [
              "5195d884"
            ]
          },
          {
            "para": 2,
            "sentences": [
              3
            ],
            "sha": [
              "7a4ca370"
            ]
          },
          {
            "para": 2,
            "sentences": [
              4
            ],
            "sha": [
              "19d6acf4"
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
          "id": "stage-evidence-2",
          "refs": [
            {
              "para": 2,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "5c34acc6",
                "ffd5e643"
              ]
            },
            {
              "para": 2,
              "sentences": [
                2
              ],
              "sha": [
                "5195d884"
              ]
            },
            {
              "para": 2,
              "sentences": [
                3
              ],
              "sha": [
                "7a4ca370"
              ]
            },
            {
              "para": 2,
              "sentences": [
                4
              ],
              "sha": [
                "19d6acf4"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "stage-role",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "亮亮負責做什麼？",
          "options": [
            "演狼",
            "說故事",
            "演小羊"
          ],
          "answer": 0,
          "why": [
            "三個人分工，亮亮負責演狼。",
            "說故事的是千千。",
            "演小羊的是「我」。"
          ],
          "hints": [
            "先找出說到亮亮的那一句。",
            "千千、亮亮和我，做的事一樣嗎？",
            "讀第2段倒數第二句。"
          ],
          "explanation": "千千說故事，亮亮演狼，「我」演小羊。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                2,
                3,
                4
              ],
              "sha": [
                "5195d884",
                "7a4ca370",
                "19d6acf4"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "stage-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他們決定一起上臺",
            "故事書是紅色的"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他們想到的好辦法。",
            "這張卡只說書的樣子，沒有說他們的辦法。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他們決定一起上臺",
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
                "5c34acc6",
                "ffd5e643",
                "5195d884",
                "7a4ca370",
                "19d6acf4"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-together.webp",
            "sprites/summary-book.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "strategy",
          "id": "stage-predict",
          "imageIndex": 0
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
                "5c34acc6",
                "ffd5e643"
              ]
            }
          ],
          "imageIndex": 1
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
                2
              ],
              "sha": [
                "5195d884"
              ]
            }
          ],
          "imageIndex": 2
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
              "para": 2,
              "sentences": [
                3
              ],
              "sha": [
                "7a4ca370"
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
              "para": 2,
              "sentences": [
                4
              ],
              "sha": [
                "19d6acf4"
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
          "id": "stage-predict",
          "type": "predict",
          "prompt": "他們會怎麼做？",
          "options": [
            "一起上臺",
            "都不上臺",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 2,
            "n": 1
          },
          "refs": [
            {
              "para": 2,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "5c34acc6",
                "ffd5e643"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "stage-3",
      "act": 3,
      "title": "一起上臺",
      "goal": "一起走上臺",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG1H12/",
      "art": {
        "images": [
          "up.webp",
          "onstage.webp",
          "audience.webp",
          "clap.webp"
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
          2,
          3
        ],
        "actStepImages": [
          0,
          1,
          1,
          1,
          2,
          3
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "mittens",
            "x": 45,
            "y": 74.281,
            "width": 10,
            "height": 23.438,
            "fromStep": 1,
            "toStep": 4,
            "imageIndices": [
              1
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "up",
          "listen",
          "howl",
          "baa",
          "look"
        ],
        "objects": [
          {
            "action": "up",
            "label": "舞臺",
            "x": 50,
            "y": 76,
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
            "action": "listen",
            "label": "千千",
            "x": 43,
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
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "howl",
            "label": "狼叫的音符",
            "x": 54.5,
            "y": 57,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "sprite": "note",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "baa",
            "label": "小羊叫的音符",
            "x": 50,
            "y": 57,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "sprite": "note",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "look",
            "label": "臺下的同學",
            "x": 50.5,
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
            "fromStep": 4,
            "toStep": 4
          }
        ],
        "prompts": [
          "一起走上臺",
          "聽千千說故事",
          "點音符，學狼叫",
          "點音符，學小羊叫",
          "看看臺下的同學"
        ],
        "focus": [
          50,
          47,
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
              0
            ],
            "sha": [
              "e1af8f43"
            ]
          },
          {
            "para": 3,
            "sentences": [
              1
            ],
            "sha": [
              "f9771c89"
            ]
          },
          {
            "para": 3,
            "sentences": [
              2
            ],
            "sha": [
              "9890b8d4"
            ]
          },
          {
            "para": 3,
            "sentences": [
              3,
              4
            ],
            "sha": [
              "87df8b83",
              "3e749168"
            ]
          },
          {
            "para": 3,
            "sentences": [
              5
            ],
            "sha": [
              "5270c3c4"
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
          "id": "stage-evidence-3",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0
              ],
              "sha": [
                "e1af8f43"
              ]
            },
            {
              "para": 3,
              "sentences": [
                1
              ],
              "sha": [
                "f9771c89"
              ]
            },
            {
              "para": 3,
              "sentences": [
                2
              ],
              "sha": [
                "9890b8d4"
              ]
            },
            {
              "para": 3,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "87df8b83",
                "3e749168"
              ]
            },
            {
              "para": 3,
              "sentences": [
                5
              ],
              "sha": [
                "5270c3c4"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "stage-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他們說故事，大家拍手",
            "亮亮學狼叫"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他們上臺做了什麼，還有同學的反應。",
            "這張卡只說亮亮一個人做的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他們說故事，大家拍手",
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
                "f9771c89",
                "9890b8d4",
                "87df8b83",
                "3e749168",
                "5270c3c4"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-clap.webp",
            "sprites/summary-howl.webp"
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
                "e1af8f43"
              ]
            }
          ],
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
                1
              ],
              "sha": [
                "f9771c89"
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
              "para": 3,
              "sentences": [
                2
              ],
              "sha": [
                "9890b8d4"
              ]
            }
          ],
          "imageIndex": 1,
          "focus": 47
        },
        {
          "kind": "act",
          "imageIndex": 1,
          "untilStep": 4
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
                "87df8b83",
                "3e749168"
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
                5
              ],
              "sha": [
                "5270c3c4"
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
    },
    {
      "id": "stage-4",
      "act": 4,
      "title": "我們做到了",
      "goal": "看看大家的臉",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG1H12/",
      "art": {
        "images": [
          "clap.webp",
          "cheer.webp",
          "end.webp"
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
          2
        ],
        "actStepImages": [
          0,
          2,
          2
        ],
        "resultImage": 2
      },
      "operation": {
        "type": "observe",
        "steps": [
          "faces",
          "friends"
        ],
        "objects": [
          {
            "action": "faces",
            "label": "同學的臉",
            "x": 50.5,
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
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "friends",
            "label": "千千和亮亮",
            "x": 49,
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
            "fromStep": 1,
            "toStep": 1
          }
        ],
        "prompts": [
          "看看大家的臉",
          "看看千千和亮亮"
        ],
        "focus": [
          50,
          47.5,
          47.5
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
          "state": 2,
          "level": 3
        },
        {
          "state": 2,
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
              "aa60cac0"
            ]
          },
          {
            "para": 4,
            "sentences": [
              1
            ],
            "sha": [
              "692003f0"
            ]
          },
          {
            "para": 4,
            "sentences": [
              2,
              3
            ],
            "sha": [
              "451aba9c",
              "17dc3f8d"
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
          "id": "stage-evidence-4",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0
              ],
              "sha": [
                "aa60cac0"
              ]
            },
            {
              "para": 4,
              "sentences": [
                1
              ],
              "sha": [
                "692003f0"
              ]
            },
            {
              "para": 4,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "451aba9c",
                "17dc3f8d"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "stage-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "不敢上臺",
            "分工合作",
            "大家拍手叫好"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "why": [
            "一開始，三個人都怕上臺。",
            "他們想出辦法，每個人做一件事。",
            "他們一起上臺以後，同學拍手叫好。"
          ],
          "hints": [
            "先找故事最前面的事。",
            "他們是先想辦法，還是先上臺？",
            "照不敢、分工、拍手的經過排。"
          ],
          "explanation": "他們先是不敢上臺，再分工合作，最後大家拍手叫好。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                2
              ],
              "sha": [
                "4d24c5d7"
              ]
            },
            {
              "para": 2,
              "sentences": [
                1,
                2,
                3,
                4
              ],
              "sha": [
                "ffd5e643",
                "5195d884",
                "7a4ca370",
                "19d6acf4"
              ]
            },
            {
              "para": 3,
              "sentences": [
                5
              ],
              "sha": [
                "5270c3c4"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "stage-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他們一起做到了",
            "千千拿著故事書"
          ],
          "answer": 0,
          "why": [
            "這張卡說出故事最後的結果。",
            "這張卡只說一個人拿的東西。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他們一起做到了",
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
                "aa60cac0",
                "692003f0",
                "451aba9c",
                "17dc3f8d"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-did.webp",
            "sprites/summary-hold.webp"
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
                "aa60cac0"
              ]
            }
          ],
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
              "para": 4,
              "sentences": [
                1
              ],
              "sha": [
                "692003f0"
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
                2,
                3
              ],
              "sha": [
                "451aba9c",
                "17dc3f8d"
              ]
            }
          ],
          "imageIndex": 2,
          "focus": 47.5
        },
        {
          "kind": "strategy",
          "id": "stage-cause",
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
          "id": "stage-cause",
          "type": "causeEffect",
          "prompt": "他們為什麼能做到？",
          "focus": 47.5,
          "answer": [
            0
          ],
          "hint": "他們是一個人上臺，還是一起上臺？",
          "explanation": "三個人分工合作，一起上臺，所以做到了。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                1,
                2,
                3,
                4
              ],
              "sha": [
                "ffd5e643",
                "5195d884",
                "7a4ca370",
                "19d6acf4"
              ]
            },
            {
              "para": 4,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "451aba9c",
                "17dc3f8d"
              ]
            }
          ],
          "options": [
            {
              "label": "三個人一起合作",
              "x": 49,
              "y": 46,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    1,
                    2,
                    3,
                    4
                  ],
                  "sha": [
                    "ffd5e643",
                    "5195d884",
                    "7a4ca370",
                    "19d6acf4"
                  ]
                }
              ]
            },
            {
              "label": "舞臺很小",
              "x": 50,
              "y": 68,
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    1
                  ],
                  "sha": [
                    "c7eb61d9"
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
