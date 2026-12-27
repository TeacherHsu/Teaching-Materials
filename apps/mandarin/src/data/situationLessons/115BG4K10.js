// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG4K10",
  "version": 1,
  "title": "小青蛙想看海",
  "gateTitle": "走進小青蛙的故事",
  "introduction": "你是一隻小青蛙，住在一口井裡。有一天，井邊來了一位客人，跟著故事看看會發生什麼事。",
  "assetBase": "assets/situation/115BG4K10/",
  "paragraphCounts": [
    2,
    8,
    16,
    24,
    10,
    18
  ],
  "sentenceCount": 78,
  "storySentenceCount": 78,
  "summaryLast": true,
  "speakers": {
    "1:0": "",
    "1:1": "",
    "2:0": "",
    "2:1": "",
    "2:2": "",
    "2:3": "",
    "2:4": "",
    "2:5": "小青蛙",
    "2:6": "小青蛙",
    "2:7": "小青蛙",
    "3:0": "",
    "3:1": "",
    "3:2": "",
    "3:3": "小青蛙",
    "3:4": "小青蛙",
    "3:5": "小青蛙",
    "3:6": "",
    "3:7": "",
    "3:8": "",
    "3:9": "",
    "3:10": "",
    "3:11": "",
    "3:12": "小青蛙",
    "3:13": "小青蛙",
    "3:14": "小青蛙",
    "3:15": "小青蛙",
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": "",
    "4:4": "",
    "4:5": "",
    "4:6": "",
    "4:7": "海龜",
    "4:8": "",
    "4:9": "小青蛙",
    "4:10": "小青蛙",
    "4:11": "小青蛙",
    "4:12": "小青蛙",
    "4:13": "",
    "4:14": "海龜",
    "4:15": "海龜",
    "4:16": "海龜",
    "4:17": "海龜",
    "4:18": "海龜",
    "4:19": "海龜",
    "4:20": "海龜",
    "4:21": "海龜",
    "4:22": "海龜",
    "4:23": "海龜",
    "5:0": "小青蛙",
    "5:1": "",
    "5:2": "",
    "5:3": "",
    "5:4": "",
    "5:5": "",
    "5:6": "",
    "5:7": "",
    "5:8": "",
    "5:9": "",
    "6:0": "",
    "6:1": "",
    "6:2": "",
    "6:3": "",
    "6:4": "",
    "6:5": "",
    "6:6": "",
    "6:7": "",
    "6:8": "小青蛙",
    "6:9": "小青蛙",
    "6:10": "小青蛙",
    "6:11": "小青蛙",
    "6:12": "小青蛙",
    "6:13": "小青蛙",
    "6:14": "小青蛙",
    "6:15": "",
    "6:16": "",
    "6:17": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第4、5、9題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "小青蛙",
    "context": "你用小青蛙的眼睛和前腳，走進這個故事。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "小青蛙的心情",
    "subject": "小青蛙",
    "states": [
      "自豪",
      "得意",
      "生氣",
      "渴望"
    ],
    "faces": [
      "😌",
      "😄",
      "😠",
      "🤩"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 1,
        "n": 1,
        "state": 0,
        "level": 2
      },
      {
        "para": 3,
        "n": 2,
        "state": 1,
        "level": 3
      },
      {
        "para": 4,
        "n": 8,
        "state": 2,
        "level": 3
      },
      {
        "para": 5,
        "n": 3,
        "state": 3,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "小青蛙聽了海龜的話，先生氣，後來卻出發去找大海。說說看，他為什麼沒有遺憾？"
    ]
  ],
  "ending": {
    "title": "夢裡的大海",
    "refs": [
      {
        "para": 6,
        "sentences": [
          15,
          16,
          17
        ],
        "sha": [
          "314e60cf",
          "c3628fe0",
          "e761ae4f"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "frog-1",
      "act": 1,
      "title": "我有一口大井",
      "goal": "點音符，跟著唱歌",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K10/",
      "art": {
        "images": [
          "well.webp",
          "well-far.webp",
          "well-come.webp"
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
          "sing",
          "look",
          "wave"
        ],
        "objects": [
          {
            "action": "sing",
            "label": "音符",
            "x": 50,
            "y": 38,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "note",
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "look",
            "label": "遠處的海龜",
            "x": 65,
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
            "action": "wave",
            "label": "小青蛙的手",
            "x": 61,
            "y": 68,
            "width": 10,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "hand-wave",
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "點音符，跟著唱歌",
          "看看遠處是誰",
          "揮揮手，請他過來"
        ],
        "focus": [
          50,
          62,
          62,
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
        "intro": [
          {
            "para": 1,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "5775dbef",
              "364a547c"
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
              0,
              1,
              2
            ],
            "sha": [
              "ebf316ce",
              "1dd9aee5",
              "c8b23fe8"
            ]
          },
          {
            "para": 2,
            "sentences": [
              3
            ],
            "sha": [
              "1697963a"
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
              "13319d79",
              "5d24b787",
              "8847d0bb",
              "188ff35b"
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
          "id": "frog-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "5775dbef",
                "364a547c"
              ]
            },
            {
              "para": 2,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "ebf316ce",
                "1dd9aee5",
                "c8b23fe8"
              ]
            },
            {
              "para": 2,
              "sentences": [
                3
              ],
              "sha": [
                "1697963a"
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
                "13319d79",
                "5d24b787",
                "8847d0bb",
                "188ff35b"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "frog-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "小青蛙以大井自豪，邀海龜來看",
            "小青蛙坐在井邊",
            "海龜爬得很慢"
          ],
          "answer": 0,
          "why": [
            "這張卡說出小青蛙的心情，還有他做了什麼。",
            "坐在井邊是他唱歌的地方，沒有說到他邀請海龜。",
            "海龜怎麼走是小地方，沒有說到小青蛙的心情。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "小青蛙以大井自豪，邀海龜來看",
          "refs": [
            {
              "para": 1,
              "sentences": [
                1
              ],
              "sha": [
                "364a547c"
              ]
            },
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
                "1dd9aee5",
                "c8b23fe8",
                "1697963a",
                "13319d79",
                "5d24b787",
                "8847d0bb",
                "188ff35b"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-invite.webp",
            "sprites/summary-sit.webp",
            "sprites/summary-slow.webp"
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
                "5775dbef",
                "364a547c"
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
              "para": 2,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "ebf316ce",
                "1dd9aee5",
                "c8b23fe8"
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
                3
              ],
              "sha": [
                "1697963a"
              ]
            }
          ],
          "imageIndex": 1,
          "focus": 62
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
                4,
                5,
                6,
                7
              ],
              "sha": [
                "13319d79",
                "5d24b787",
                "8847d0bb",
                "188ff35b"
              ]
            }
          ],
          "imageIndex": 1,
          "focus": 62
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
      "strategies": [],
      "meterRevealAt": {
        "para": 1,
        "n": 1
      }
    },
    {
      "id": "frog-2",
      "act": 2,
      "title": "參觀我的家",
      "goal": "帶海龜看看井裡",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K10/",
      "art": {
        "images": [
          "well-come.webp",
          "well-down.webp",
          "well-frown.webp",
          "well-bottom.webp"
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
          3,
          3,
          2
        ],
        "actStepImages": [
          0,
          3,
          3,
          2
        ],
        "resultImage": 2,
        "stepOverlays": [
          {
            "sprite": "splash",
            "x": 41.5,
            "y": 65.797,
            "width": 7,
            "height": 16.406,
            "fromStep": 2,
            "toStep": 3,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "mud",
            "x": 52,
            "y": 53.797,
            "width": 7,
            "height": 16.406,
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
          "show",
          "swim",
          "roll"
        ],
        "objects": [
          {
            "action": "show",
            "label": "井口",
            "x": 44.5,
            "y": 53,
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
            "action": "swim",
            "label": "井底的水",
            "x": 45,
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
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "roll",
            "label": "井底的泥",
            "x": 55.5,
            "y": 63,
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
          }
        ],
        "prompts": [
          "帶海龜看看井裡",
          "跳進水裡游泳",
          "到泥裡打滾"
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
              "ae3a5a80",
              "906f11e6",
              "907740ad",
              "1aeea74e",
              "258fbfe0",
              "7127b1f9"
            ]
          },
          {
            "para": 3,
            "sentences": [
              6,
              7,
              8
            ],
            "sha": [
              "cad3278a",
              "5e682fa2",
              "443853a6"
            ]
          },
          {
            "para": 3,
            "sentences": [
              9
            ],
            "sha": [
              "ace17f16"
            ]
          },
          {
            "para": 3,
            "sentences": [
              10,
              11,
              12
            ],
            "sha": [
              "ef87a23f",
              "56c4e94c",
              "27c0125f"
            ]
          },
          {
            "para": 3,
            "sentences": [
              13,
              14,
              15
            ],
            "sha": [
              "8aeea118",
              "0f078ef5",
              "f91eeb18"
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
          "id": "frog-evidence-2",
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
                "ae3a5a80",
                "906f11e6",
                "907740ad",
                "1aeea74e",
                "258fbfe0",
                "7127b1f9"
              ]
            },
            {
              "para": 3,
              "sentences": [
                6,
                7,
                8
              ],
              "sha": [
                "cad3278a",
                "5e682fa2",
                "443853a6"
              ]
            },
            {
              "para": 3,
              "sentences": [
                9
              ],
              "sha": [
                "ace17f16"
              ]
            },
            {
              "para": 3,
              "sentences": [
                10,
                11,
                12
              ],
              "sha": [
                "ef87a23f",
                "56c4e94c",
                "27c0125f"
              ]
            },
            {
              "para": 3,
              "sentences": [
                13,
                14,
                15
              ],
              "sha": [
                "8aeea118",
                "0f078ef5",
                "f91eeb18"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "frog-notice",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "小青蛙有發現海龜皺眉嗎？",
          "options": [
            "沒有，他只顧著說自己的家",
            "有，他向海龜道歉",
            "有，他馬上去打掃"
          ],
          "answer": 0,
          "why": [
            "他沒注意海龜的表情，還接著誇自己的家。",
            "課文沒有說他道歉，他還是很得意。",
            "課文沒有說他打掃，他還在說井底多快樂。"
          ],
          "hints": [
            "海龜皺眉以後，小青蛙接著做什麼？",
            "他說話的時候，心情怎麼樣？",
            "讀第3段後半，找出他沒注意到什麼。"
          ],
          "explanation": "小青蛙很得意，只想著自己的家，沒注意到海龜的表情。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                9,
                10,
                11
              ],
              "sha": [
                "ace17f16",
                "ef87a23f",
                "56c4e94c"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "frog-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他說住在井底最快樂",
            "井裡有綠苔",
            "海龜探頭看"
          ],
          "answer": 0,
          "why": [
            "這張卡說出小青蛙怎麼看自己的家。",
            "綠苔是井裡的樣子，沒有說到小青蛙的想法。",
            "海龜探頭只是一個動作，沒有說到小青蛙的想法。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他說住在井底最快樂",
          "refs": [
            {
              "para": 3,
              "sentences": [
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
                13,
                14,
                15
              ],
              "sha": [
                "907740ad",
                "1aeea74e",
                "258fbfe0",
                "7127b1f9",
                "cad3278a",
                "5e682fa2",
                "443853a6",
                "ace17f16",
                "ef87a23f",
                "56c4e94c",
                "27c0125f",
                "8aeea118",
                "0f078ef5",
                "f91eeb18"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-happy.webp",
            "sprites/summary-moss.webp",
            "sprites/summary-peek.webp"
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
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "ae3a5a80",
                "906f11e6",
                "907740ad",
                "1aeea74e",
                "258fbfe0",
                "7127b1f9"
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
                6,
                7,
                8
              ],
              "sha": [
                "cad3278a",
                "5e682fa2",
                "443853a6"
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
                9
              ],
              "sha": [
                "ace17f16"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "strategy",
          "id": "frog-cause",
          "imageIndex": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                10,
                11,
                12
              ],
              "sha": [
                "ef87a23f",
                "56c4e94c",
                "27c0125f"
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
                13,
                14,
                15
              ],
              "sha": [
                "8aeea118",
                "0f078ef5",
                "f91eeb18"
              ]
            }
          ],
          "imageIndex": 3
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
          "id": "frog-cause",
          "type": "causeEffect",
          "prompt": "海龜為什麼皺眉頭？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "海龜往井裡看，看到什麼？聞到什麼？",
          "explanation": "井底是長滿綠苔的泥水，還有味道，所以他皺眉頭。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                6,
                7,
                8,
                9
              ],
              "sha": [
                "cad3278a",
                "5e682fa2",
                "443853a6",
                "ace17f16"
              ]
            }
          ],
          "options": [
            {
              "label": "井底的泥水和味道",
              "x": 45,
              "y": 50,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    7,
                    8
                  ],
                  "sha": [
                    "5e682fa2",
                    "443853a6"
                  ]
                }
              ]
            },
            {
              "label": "小青蛙的歌聲",
              "x": 50,
              "y": 68,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    1,
                    2
                  ],
                  "sha": [
                    "1dd9aee5",
                    "c8b23fe8"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "frog-3",
      "act": 3,
      "title": "海龜的家",
      "goal": "看海龜試著下井",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K10/",
      "art": {
        "images": [
          "well-come.webp",
          "well-stuck.webp",
          "sea.webp",
          "sea-rain.webp",
          "sea-sun.webp"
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
          4
        ],
        "actStepImages": [
          0,
          1,
          2,
          2,
          3,
          4
        ],
        "resultImage": 4
      },
      "operation": {
        "type": "observe",
        "steps": [
          "climb",
          "back",
          "wide",
          "rain",
          "dry"
        ],
        "objects": [
          {
            "action": "climb",
            "label": "海龜",
            "x": 55,
            "y": 51,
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
            "action": "back",
            "label": "海龜",
            "x": 44.8,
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
            "action": "wide",
            "label": "小青蛙的手",
            "x": 44.8,
            "y": 51.5,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "hand-point",
            "path": [
              [
                44.8,
                51.5
              ],
              [
                51,
                51.5
              ],
              [
                57.5,
                51.5
              ]
            ],
            "tolerance": 6,
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "rain",
            "label": "雨雲",
            "x": 47,
            "y": 33,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "cloud",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "dry",
            "label": "大太陽",
            "x": 47,
            "y": 33,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "sun",
            "fromStep": 4,
            "toStep": 4
          }
        ],
        "prompts": [
          "看海龜試著下井",
          "看海龜退回井邊",
          "沿著海面看過去",
          "看看大雨時的大海",
          "看看乾旱時的大海"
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
        "regions": {},
        "tracePrompt": "沿著線慢慢看過去",
        "traceDark": true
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
          "state": 2,
          "level": 3
        },
        {
          "state": 2,
          "level": 3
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
              0,
              1,
              2,
              3,
              4
            ],
            "sha": [
              "1419f4ed",
              "c822545e",
              "df529772",
              "3de47a31",
              "f925aa2b"
            ]
          },
          {
            "para": 4,
            "sentences": [
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
            ],
            "sha": [
              "9d4e6ab6",
              "4be96435",
              "0e6a7cfe",
              "5f008b89",
              "f3452ae5",
              "db27b3d2",
              "f44f8dc6",
              "6459d186"
            ]
          },
          {
            "para": 4,
            "sentences": [
              13,
              14,
              15,
              16,
              17
            ],
            "sha": [
              "441e440c",
              "a08bc834",
              "908ee37c",
              "46ff8ffc",
              "53df65e2"
            ]
          },
          {
            "para": 4,
            "sentences": [
              18,
              19
            ],
            "sha": [
              "9d93aa0b",
              "c1901c6b"
            ]
          },
          {
            "para": 4,
            "sentences": [
              20,
              21,
              22,
              23
            ],
            "sha": [
              "75295438",
              "655e1ab6",
              "9d976e53",
              "47d60ddd"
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
          "id": "frog-evidence-3",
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
                "1419f4ed",
                "c822545e",
                "df529772",
                "3de47a31",
                "f925aa2b"
              ]
            },
            {
              "para": 4,
              "sentences": [
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12
              ],
              "sha": [
                "9d4e6ab6",
                "4be96435",
                "0e6a7cfe",
                "5f008b89",
                "f3452ae5",
                "db27b3d2",
                "f44f8dc6",
                "6459d186"
              ]
            },
            {
              "para": 4,
              "sentences": [
                13,
                14,
                15,
                16,
                17
              ],
              "sha": [
                "441e440c",
                "a08bc834",
                "908ee37c",
                "46ff8ffc",
                "53df65e2"
              ]
            },
            {
              "para": 4,
              "sentences": [
                18,
                19
              ],
              "sha": [
                "9d93aa0b",
                "c1901c6b"
              ]
            },
            {
              "para": 4,
              "sentences": [
                20,
                21,
                22,
                23
              ],
              "sha": [
                "75295438",
                "655e1ab6",
                "9d976e53",
                "47d60ddd"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "frog-sea",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "海龜說東海怎麼樣？",
          "options": [
            "雨多雨少，水量都差不多",
            "一下雨就變得很深",
            "鬧旱災時就乾了"
          ],
          "answer": 0,
          "why": [
            "大海很深很廣，水災和旱災都沒有改變它。",
            "鬧水災時，海水沒有變深。",
            "鬧旱災時，海水沒有變少。"
          ],
          "hints": [
            "大雨和乾旱的圖裡，岩石旁的水面有改變嗎？",
            "海龜說水災時，海水有加深嗎？",
            "讀第4段最後六句，找出大海有沒有改變。"
          ],
          "explanation": "海龜說，東海又深又廣，雨下得多或少，水量都差不多。",
          "refs": [
            {
              "para": 4,
              "sentences": [
                17,
                18,
                19,
                20,
                21,
                22,
                23
              ],
              "sha": [
                "53df65e2",
                "9d93aa0b",
                "c1901c6b",
                "75295438",
                "655e1ab6",
                "9d976e53",
                "47d60ddd"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "frog-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "海龜說東海又深又廣",
            "海龜卡在井口",
            "附近有小河"
          ],
          "answer": 0,
          "why": [
            "這張卡說出海龜介紹的大海，也讓小青蛙開始想看海。",
            "卡在井口是中間發生的小事，沒有說到大海。",
            "小河是小青蛙見過的地方，不是海龜要說的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "海龜說東海又深又廣",
          "refs": [
            {
              "para": 4,
              "sentences": [
                7
              ],
              "sha": [
                "0e6a7cfe"
              ]
            },
            {
              "para": 4,
              "sentences": [
                13,
                14,
                15,
                16,
                17,
                18,
                19,
                20,
                21,
                22,
                23
              ],
              "sha": [
                "441e440c",
                "a08bc834",
                "908ee37c",
                "46ff8ffc",
                "53df65e2",
                "9d93aa0b",
                "c1901c6b",
                "75295438",
                "655e1ab6",
                "9d976e53",
                "47d60ddd"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-sea.webp",
            "sprites/summary-stuck.webp",
            "sprites/summary-river.webp"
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
                1,
                2,
                3,
                4
              ],
              "sha": [
                "1419f4ed",
                "c822545e",
                "df529772",
                "3de47a31",
                "f925aa2b"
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
              "para": 4,
              "sentences": [
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12
              ],
              "sha": [
                "9d4e6ab6",
                "4be96435",
                "0e6a7cfe",
                "5f008b89",
                "f3452ae5",
                "db27b3d2",
                "f44f8dc6",
                "6459d186"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "frog-angry",
          "imageIndex": 0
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
                13,
                14,
                15,
                16,
                17
              ],
              "sha": [
                "441e440c",
                "a08bc834",
                "908ee37c",
                "46ff8ffc",
                "53df65e2"
              ]
            }
          ],
          "imageIndex": 2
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
              "para": 4,
              "sentences": [
                18,
                19
              ],
              "sha": [
                "9d93aa0b",
                "c1901c6b"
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
                20,
                21,
                22,
                23
              ],
              "sha": [
                "75295438",
                "655e1ab6",
                "9d976e53",
                "47d60ddd"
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
          "id": "frog-angry",
          "type": "emotionClue",
          "prompt": "聽到什麼他生氣了？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "海龜退回井邊以後，說小井怎麼樣？",
          "refs": [
            {
              "para": 4,
              "sentences": [
                7,
                8,
                9
              ],
              "sha": [
                "0e6a7cfe",
                "5f008b89",
                "f3452ae5"
              ]
            }
          ],
          "options": [
            {
              "label": "小井比不上東海",
              "x": 56.5,
              "y": 50,
              "states": [
                2
              ],
              "refs": [
                {
                  "para": 4,
                  "sentences": [
                    7
                  ],
                  "sha": [
                    "0e6a7cfe"
                  ]
                }
              ]
            },
            {
              "label": "附近有池塘和小河",
              "x": 51,
              "y": 70,
              "refs": [
                {
                  "para": 4,
                  "sentences": [
                    11
                  ],
                  "sha": [
                    "f44f8dc6"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "frog-4",
      "act": 4,
      "title": "海龜離開以後",
      "goal": "穿過樹林和田野",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG4K10/",
      "art": {
        "images": [
          "well-alone.webp",
          "forest.webp",
          "pond.webp",
          "rest.webp",
          "winter.webp",
          "spring.webp",
          "stone.webp",
          "path.webp",
          "dream.webp"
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
          4,
          5,
          6,
          7,
          6,
          8
        ],
        "actStepImages": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          6,
          8
        ],
        "resultImage": 8,
        "stepOverlays": [
          {
            "sprite": "feet-young",
            "x": 46,
            "y": 61.625,
            "width": 8,
            "height": 18.75,
            "fromStep": 0,
            "toStep": 5,
            "imageIndices": [
              1,
              2,
              3,
              5
            ]
          },
          {
            "sprite": "feet-old",
            "x": 46,
            "y": 61.625,
            "width": 8,
            "height": 18.75,
            "fromStep": 5,
            "toStep": 7,
            "imageIndices": [
              6,
              7
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "forest",
          "pond",
          "rest",
          "winter",
          "spring",
          "lean",
          "back",
          "sleep"
        ],
        "objects": [
          {
            "action": "forest",
            "label": "樹林的出口",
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
            "toStep": 0,
            "viewMotion": "approach"
          },
          {
            "action": "pond",
            "label": "池塘和小河",
            "x": 54,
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
            "action": "rest",
            "label": "大葉子下",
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
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "winter",
            "label": "樹根旁的洞",
            "x": 50,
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
            "fromStep": 3,
            "toStep": 3,
            "viewMotion": "approach"
          },
          {
            "action": "spring",
            "label": "春天的洞口",
            "x": 50,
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
            "fromStep": 4,
            "toStep": 4
          },
          {
            "action": "lean",
            "label": "大石頭",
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
            "fromStep": 5,
            "toStep": 5
          },
          {
            "action": "back",
            "label": "走過的路",
            "x": 50,
            "y": 38,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "tapCue": "below",
            "fromStep": 6,
            "toStep": 6
          },
          {
            "action": "sleep",
            "label": "大石頭",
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
            "fromStep": 7,
            "toStep": 7
          }
        ],
        "prompts": [
          "穿過樹林和田野",
          "經過池塘和小河",
          "停下來休息一會兒",
          "躲進洞裡過冬",
          "天氣暖和，再趕路",
          "靠著石頭休息",
          "回頭看走過的路",
          "閉上眼睛睡一覺"
        ],
        "focus": [
          50,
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
        "traceCurrentOnly": true,
        "retry": "再看看目前的物件和目標。",
        "regions": {}
      },
      "meter": [
        {
          "state": 3,
          "level": 3
        },
        {
          "state": 3,
          "level": 3
        },
        {
          "state": 3,
          "level": 3
        },
        {
          "state": 3,
          "level": 3
        },
        {
          "state": 3,
          "level": 3
        },
        {
          "state": 3,
          "level": 3
        },
        {
          "state": 3,
          "level": 3
        },
        {
          "state": 3,
          "level": 3
        },
        {
          "state": 3,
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
            "para": 5,
            "sentences": [
              0,
              1,
              2
            ],
            "sha": [
              "9b396c36",
              "482d9a2c",
              "4f5d5709"
            ]
          },
          {
            "para": 5,
            "sentences": [
              3,
              4
            ],
            "sha": [
              "b44c95d7",
              "0d72fb66"
            ]
          },
          {
            "para": 5,
            "sentences": [
              5,
              6,
              7
            ],
            "sha": [
              "f60682bd",
              "64c356be",
              "885bfd15"
            ]
          },
          {
            "para": 5,
            "sentences": [
              8,
              9
            ],
            "sha": [
              "8a7298ba",
              "7a30c976"
            ]
          },
          {
            "para": 6,
            "sentences": [
              0,
              1
            ],
            "sha": [
              "3c68866e",
              "62124837"
            ]
          },
          {
            "para": 6,
            "sentences": [
              2,
              3
            ],
            "sha": [
              "75b82d3d",
              "f573d776"
            ]
          },
          {
            "para": 6,
            "sentences": [
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11
            ],
            "sha": [
              "c6e9f59a",
              "ebf316ce",
              "4c2629aa",
              "c0c1e2d0",
              "9ef62af5",
              "2c42987e",
              "998c1b60",
              "41d9a491"
            ]
          },
          {
            "para": 6,
            "sentences": [
              12,
              13,
              14
            ],
            "sha": [
              "e13cbe5a",
              "358704ed",
              "6feaa814"
            ]
          },
          {
            "para": 6,
            "sentences": [
              15,
              16,
              17
            ],
            "sha": [
              "314e60cf",
              "c3628fe0",
              "e761ae4f"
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
          "id": "frog-evidence-4",
          "refs": [
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "9b396c36",
                "482d9a2c",
                "4f5d5709"
              ]
            },
            {
              "para": 5,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "b44c95d7",
                "0d72fb66"
              ]
            },
            {
              "para": 5,
              "sentences": [
                5,
                6,
                7
              ],
              "sha": [
                "f60682bd",
                "64c356be",
                "885bfd15"
              ]
            },
            {
              "para": 5,
              "sentences": [
                8,
                9
              ],
              "sha": [
                "8a7298ba",
                "7a30c976"
              ]
            },
            {
              "para": 6,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "3c68866e",
                "62124837"
              ]
            },
            {
              "para": 6,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "75b82d3d",
                "f573d776"
              ]
            },
            {
              "para": 6,
              "sentences": [
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11
              ],
              "sha": [
                "c6e9f59a",
                "ebf316ce",
                "4c2629aa",
                "c0c1e2d0",
                "9ef62af5",
                "2c42987e",
                "998c1b60",
                "41d9a491"
              ]
            },
            {
              "para": 6,
              "sentences": [
                12,
                13,
                14
              ],
              "sha": [
                "e13cbe5a",
                "358704ed",
                "6feaa814"
              ]
            },
            {
              "para": 6,
              "sentences": [
                15,
                16,
                17
              ],
              "sha": [
                "314e60cf",
                "c3628fe0",
                "e761ae4f"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "frog-dream",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "小青蛙在哪裡看見大海？",
          "options": [
            "在夢裡",
            "走到海邊看見的",
            "在井裡看見的"
          ],
          "answer": 0,
          "why": [
            "他睡著以後，夢見自己和海龜到了海邊。",
            "課文沒有說他真的走到海邊。",
            "他離開井以後，才走了很久的路。"
          ],
          "hints": [
            "看到大海以前，他先做了什麼？",
            "他是醒著，還是睡著了？",
            "讀第6段最後三句，找出他怎麼看到海。"
          ],
          "explanation": "他靠著石頭睡著，在夢裡和海龜一起來到海邊。",
          "refs": [
            {
              "para": 6,
              "sentences": [
                15,
                16,
                17
              ],
              "sha": [
                "314e60cf",
                "c3628fe0",
                "e761ae4f"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "frog-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "邀海龜看井",
            "聽說大海很大",
            "出發去找大海",
            "在夢裡看見大海"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "他先請海龜來看自己的井。",
            "海龜看了井，才說起東海。",
            "他聽了以後很想看海，就出發了。",
            "走了很久，他在夢裡看見大海。"
          ],
          "hints": [
            "先找故事的開頭和最後的結果。",
            "他是先聽說大海，還是先出發？",
            "照邀請、聽說、出發、做夢的經過排。"
          ],
          "explanation": "他先邀海龜看井，聽說大海很大，就出發去找，最後在夢裡看見大海。",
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
                "13319d79",
                "5d24b787",
                "8847d0bb",
                "188ff35b"
              ]
            },
            {
              "para": 4,
              "sentences": [
                13,
                14,
                15,
                16,
                17
              ],
              "sha": [
                "441e440c",
                "a08bc834",
                "908ee37c",
                "46ff8ffc",
                "53df65e2"
              ]
            },
            {
              "para": 5,
              "sentences": [
                4
              ],
              "sha": [
                "0d72fb66"
              ]
            },
            {
              "para": 6,
              "sentences": [
                16
              ],
              "sha": [
                "c3628fe0"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "frog-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他去找大海，在夢裡到了海邊",
            "他餓了吃蟲子",
            "他冬天躲進洞裡"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他做了什麼事，還有最後的結果。",
            "吃蟲子是路上的小事，沒有說到他要去哪裡。",
            "躲進洞裡是路上的一段，沒有說到大海。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他去找大海，在夢裡到了海邊",
          "refs": [
            {
              "para": 5,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "b44c95d7",
                "0d72fb66"
              ]
            },
            {
              "para": 6,
              "sentences": [
                15,
                16,
                17
              ],
              "sha": [
                "314e60cf",
                "c3628fe0",
                "e761ae4f"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-dream.webp",
            "sprites/summary-bugs.webp",
            "sprites/summary-cave.webp"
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
                1,
                2
              ],
              "sha": [
                "9b396c36",
                "482d9a2c",
                "4f5d5709"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "frog-predict",
          "imageIndex": 0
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
                "b44c95d7",
                "0d72fb66"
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
          "kind": "act",
          "imageIndex": 2,
          "untilStep": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 5,
              "sentences": [
                5,
                6,
                7
              ],
              "sha": [
                "f60682bd",
                "64c356be",
                "885bfd15"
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
              "para": 5,
              "sentences": [
                8,
                9
              ],
              "sha": [
                "8a7298ba",
                "7a30c976"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "act",
          "imageIndex": 4,
          "untilStep": 4
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "3c68866e",
                "62124837"
              ]
            }
          ],
          "imageIndex": 4
        },
        {
          "kind": "act",
          "imageIndex": 5,
          "untilStep": 5
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "75b82d3d",
                "f573d776"
              ]
            }
          ],
          "imageIndex": 5
        },
        {
          "kind": "act",
          "imageIndex": 6,
          "untilStep": 6
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11
              ],
              "sha": [
                "c6e9f59a",
                "ebf316ce",
                "4c2629aa",
                "c0c1e2d0",
                "9ef62af5",
                "2c42987e",
                "998c1b60",
                "41d9a491"
              ]
            }
          ],
          "imageIndex": 6
        },
        {
          "kind": "act",
          "imageIndex": 7,
          "untilStep": 7
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                12,
                13,
                14
              ],
              "sha": [
                "e13cbe5a",
                "358704ed",
                "6feaa814"
              ]
            }
          ],
          "imageIndex": 7
        },
        {
          "kind": "act",
          "imageIndex": 6
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                15,
                16,
                17
              ],
              "sha": [
                "314e60cf",
                "c3628fe0",
                "e761ae4f"
              ]
            }
          ],
          "imageIndex": 8
        },
        {
          "kind": "result",
          "imageIndex": 8
        },
        {
          "kind": "question",
          "imageIndex": 8
        }
      ],
      "strategies": [
        {
          "id": "frog-predict",
          "type": "predict",
          "prompt": "小青蛙會怎麼做？",
          "options": [
            "留在井裡",
            "去看大海",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 5,
            "n": 4
          },
          "refs": [
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "9b396c36",
                "482d9a2c",
                "4f5d5709",
                "b44c95d7",
                "0d72fb66"
              ]
            }
          ]
        }
      ]
    }
  ]
};
