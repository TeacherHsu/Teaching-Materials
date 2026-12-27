// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG3H01",
  "version": 1,
  "title": "拔不起來的筆",
  "gateTitle": "走進練字的故事",
  "introduction": "先當路過的行人，看看牆上的字；再用王獻之的眼睛和拿筆的手，走進這個故事。",
  "assetBase": "assets/situation/115BG3H01/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    8,
    9,
    11,
    13,
    6
  ],
  "sentenceCount": 47,
  "storySentenceCount": 47,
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
    "2:0": "",
    "2:1": "",
    "2:2": "",
    "2:3": "",
    "2:4": "",
    "2:5": "",
    "2:6": "",
    "2:7": "父親",
    "2:8": "父親",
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
    "4:0": "",
    "4:1": "",
    "4:2": "",
    "4:3": "",
    "4:4": "",
    "4:5": "",
    "4:6": "",
    "4:7": "",
    "4:8": "",
    "4:9": "",
    "4:10": "",
    "4:11": "",
    "4:12": "",
    "5:0": "",
    "5:1": "",
    "5:2": "父親",
    "5:3": "父親",
    "5:4": "父親",
    "5:5": "父親"
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第1、2、4、5題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "王獻之",
    "context": "第一幕你是路過的行人，後面你用王獻之的眼睛看。",
    "safety": "只操作畫面中的物件。寫字要寫在紙上。"
  },
  "meter": {
    "title": "王獻之有多用心",
    "subject": "王獻之",
    "states": [
      "不願放棄",
      "好用心",
      "這麼專注"
    ],
    "faces": [
      "💪",
      "✍️",
      "🎯"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 3,
        "n": 4,
        "state": 0,
        "level": 1
      },
      {
        "para": 3,
        "n": 8,
        "state": 1,
        "level": 2
      },
      {
        "para": 4,
        "n": 3,
        "state": 2,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "如果要幫這個故事換一個題目，你會取什麼？為什麼？"
    ]
  ],
  "ending": {
    "title": "筆握得牢",
    "refs": [
      {
        "para": 5,
        "sentences": [
          2,
          3,
          4,
          5
        ],
        "sha": [
          "54f26c6c",
          "6ba747ec",
          "dc612fde",
          "6c71a36c"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "brush-1",
      "act": 1,
      "title": "牆上的大字",
      "goal": "走近看牆上的字",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H01/",
      "art": {
        "images": [
          "wall.webp",
          "ask.webp",
          "boywall.webp",
          "smile.webp"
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
            "sprite": "zi-da",
            "x": 40.5,
            "y": 16.422,
            "width": 15,
            "height": 35.156,
            "fromStep": 0,
            "toStep": 3,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "stick",
            "x": 45.6,
            "y": 60.594,
            "width": 14,
            "height": 32.813,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              2
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "look",
          "ask",
          "measure"
        ],
        "objects": [
          {
            "action": "look",
            "label": "牆上的字",
            "x": 48,
            "y": 34,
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
            "action": "ask",
            "label": "父親問家人",
            "x": 47.5,
            "y": 45,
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
            "action": "measure",
            "label": "竹尺",
            "x": 47.3,
            "y": 55,
            "width": 14,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "stick",
            "region": "boy",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "measure-target",
            "label": "把物件移到這裡",
            "x": 53,
            "y": 78,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "boy",
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "走近看牆上的字",
          "看父親一個一個問",
          "用竹尺量字，再比身高"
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
          "boy": {
            "left": 48,
            "right": 58,
            "top": 60,
            "bottom": 94
          }
        },
        "tracePrompt": "沿著線慢慢寫",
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
              "c3852257",
              "8cac4ff2"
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
              4,
              5,
              6,
              7
            ],
            "sha": [
              "134e12e7",
              "b7a5b0c2",
              "9fc27fab",
              "dcb71225",
              "04f72d43",
              "28e25165"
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
              "d21d062b",
              "9a390617",
              "eb47864e"
            ]
          },
          {
            "para": 2,
            "sentences": [
              3,
              4,
              5
            ],
            "sha": [
              "e91b5aa3",
              "32e69079",
              "7f52ed0a"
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
              "44219f0e",
              "c3318090",
              "cd1029c9"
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
          "id": "brush-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "c3852257",
                "8cac4ff2"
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
                "134e12e7",
                "b7a5b0c2",
                "9fc27fab",
                "dcb71225",
                "04f72d43",
                "28e25165"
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
                "d21d062b",
                "9a390617",
                "eb47864e"
              ]
            },
            {
              "para": 2,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "e91b5aa3",
                "32e69079",
                "7f52ed0a"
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
                "44219f0e",
                "c3318090",
                "cd1029c9"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "brush-reply",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "父親知道是誰寫的字以後，怎麼做？",
          "options": [
            "笑著答應讓他學字",
            "處罰他",
            "把牆洗乾淨"
          ],
          "answer": 0,
          "why": [
            "父親沒有生氣，還說他明天起可以學字。",
            "大家以為會處罰，可是父親沒有這樣做。",
            "課文沒有說父親把牆洗乾淨。"
          ],
          "hints": [
            "先找父親說話時的表情。",
            "「沒想到」後面的事，和大家想的一樣嗎？",
            "讀第2段最後三句。"
          ],
          "explanation": "大家以為他會被處罰，父親卻笑著答應讓他學字。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                5,
                6,
                7,
                8
              ],
              "sha": [
                "7f52ed0a",
                "44219f0e",
                "c3318090",
                "cd1029c9"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "brush-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他在牆上寫字，父親答應教他",
            "牆壁很白"
          ],
          "answer": 0,
          "why": [
            "這張卡說出人物做了什麼、父親怎麼回答。",
            "這張卡只說牆壁的樣子，沒有說到事情。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他在牆上寫字，父親答應教他",
          "refs": [
            {
              "para": 1,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "134e12e7",
                "b7a5b0c2"
              ]
            },
            {
              "para": 2,
              "sentences": [
                2,
                3,
                4,
                5,
                6,
                7,
                8
              ],
              "sha": [
                "eb47864e",
                "e91b5aa3",
                "32e69079",
                "7f52ed0a",
                "44219f0e",
                "c3318090",
                "cd1029c9"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-reply.webp",
            "sprites/summary-wall.webp"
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
                "c3852257",
                "8cac4ff2"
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
                2,
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "134e12e7",
                "b7a5b0c2",
                "9fc27fab",
                "dcb71225",
                "04f72d43",
                "28e25165"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "brush-who",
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
              "para": 2,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "d21d062b",
                "9a390617",
                "eb47864e"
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
              "para": 2,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "e91b5aa3",
                "32e69079",
                "7f52ed0a"
              ]
            }
          ],
          "imageIndex": 2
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
                "44219f0e",
                "c3318090",
                "cd1029c9"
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
          "id": "brush-who",
          "type": "predict",
          "prompt": "字是誰寫的？",
          "options": [
            "小孩",
            "大書法家",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 2,
            "n": 2
          },
          "refs": [
            {
              "para": 1,
              "sentences": [
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "b7a5b0c2",
                "9fc27fab",
                "dcb71225",
                "04f72d43",
                "28e25165"
              ]
            },
            {
              "para": 2,
              "sentences": [
                2
              ],
              "sha": [
                "eb47864e"
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 3,
        "n": 4
      }
    },
    {
      "id": "brush-2",
      "act": 2,
      "title": "原來是這樣",
      "goal": "站在一旁看父親寫字",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H01/",
      "art": {
        "images": [
          "mem-write.webp",
          "mem-plead.webp",
          "mem-wall.webp",
          "desk.webp",
          "window.webp"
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
          3,
          3,
          4,
          4,
          4
        ],
        "actStepImages": [
          0,
          0,
          3,
          3,
          4,
          4,
          4
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "zi-da",
            "x": 39.8,
            "y": 37.422,
            "width": 15,
            "height": 35.156,
            "fromStep": 0,
            "toStep": 6,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "faint-heng",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 3,
            "toStep": 3,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "zi-heng",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 4,
            "toStep": 5,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "zi-da",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 6,
            "toStep": 6,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "zi-heng",
            "x": 47,
            "y": 67.969,
            "width": 6,
            "height": 14.063,
            "fromStep": 4,
            "toStep": 5,
            "imageIndices": [
              4
            ]
          },
          {
            "sprite": "zi-da",
            "x": 47,
            "y": 67.969,
            "width": 6,
            "height": 14.063,
            "fromStep": 6,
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
          "watch",
          "beg",
          "hold",
          "first",
          "hear",
          "keep"
        ],
        "objects": [
          {
            "action": "watch",
            "label": "父親的毛筆",
            "x": 49.5,
            "y": 60,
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
            "toStep": 0
          },
          {
            "action": "beg",
            "label": "父親",
            "x": 52,
            "y": 24,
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
            "action": "hold",
            "label": "毛筆",
            "x": 50,
            "y": 82,
            "width": 9,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush",
            "region": "page",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "hold-target",
            "label": "把物件移到這裡",
            "x": 50,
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
            "region": "page",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "first",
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
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "hear",
            "label": "窗外的孩子",
            "x": 49.5,
            "y": 33,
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
            "action": "keep",
            "label": "桌上的紙",
            "x": 50,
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
            "fromStep": 5,
            "toStep": 5
          }
        ],
        "prompts": [
          "站在一旁看父親寫字",
          "請父親教我寫字",
          "拿起毛筆，放到紙上",
          "寫下第一個字：一",
          "聽見窗外有人找我",
          "不出去，繼續寫字"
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
          "page": {
            "left": 41.5,
            "right": 58.5,
            "top": 22,
            "bottom": 62
          }
        },
        "tracePrompt": "沿著線慢慢寫",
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
          "level": 1
        },
        {
          "state": 0,
          "level": 1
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
              "5da562eb"
            ]
          },
          {
            "para": 3,
            "sentences": [
              1
            ],
            "sha": [
              "605395dd"
            ]
          },
          {
            "para": 3,
            "sentences": [
              2,
              3
            ],
            "sha": [
              "3e1d1186",
              "5971b8f0"
            ]
          },
          {
            "para": 3,
            "sentences": [
              4,
              5
            ],
            "sha": [
              "3b4674cd",
              "684ede6c"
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
              "67fac93b",
              "b97561f0",
              "66298c8c"
            ]
          },
          {
            "para": 3,
            "sentences": [
              9,
              10
            ],
            "sha": [
              "980a8439",
              "2b738f98"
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
          "id": "brush-evidence-2",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0
              ],
              "sha": [
                "5da562eb"
              ]
            },
            {
              "para": 3,
              "sentences": [
                1
              ],
              "sha": [
                "605395dd"
              ]
            },
            {
              "para": 3,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "3e1d1186",
                "5971b8f0"
              ]
            },
            {
              "para": 3,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "3b4674cd",
                "684ede6c"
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
                "67fac93b",
                "b97561f0",
                "66298c8c"
              ]
            },
            {
              "para": 3,
              "sentences": [
                9,
                10
              ],
              "sha": [
                "980a8439",
                "2b738f98"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "brush-proof",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "哪件事看得出他很用心？",
          "options": [
            "有人約他玩，他也不理",
            "他六歲",
            "父親是大書法家"
          ],
          "answer": 0,
          "why": [
            "他正在專心學字，連出門玩都沒有去。",
            "六歲是他的年紀，看不出用不用心。",
            "這是在說他的父親，不是他怎麼學字。"
          ],
          "hints": [
            "「用心」要從他做的事來找。",
            "誰來找他？他怎麼做？",
            "讀第3段最後三句。"
          ],
          "explanation": "村裡的孩子約他玩，他也不理，看得出他學字很用心。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                8,
                9,
                10
              ],
              "sha": [
                "66298c8c",
                "980a8439",
                "2b738f98"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "brush-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他很想學字，學得很用心",
            "父親坐在書桌前"
          ],
          "answer": 0,
          "why": [
            "這張卡說出他想做什麼、怎麼做。",
            "這張卡只說父親坐在哪裡，沒有說他怎麼學字。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他很想學字，學得很用心",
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
                9,
                10
              ],
              "sha": [
                "605395dd",
                "3e1d1186",
                "5971b8f0",
                "3b4674cd",
                "684ede6c",
                "67fac93b",
                "b97561f0",
                "66298c8c",
                "980a8439",
                "2b738f98"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-study.webp",
            "sprites/summary-desk.webp"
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
                "5da562eb"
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
                "605395dd"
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
              "para": 3,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "3e1d1186",
                "5971b8f0"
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
                4,
                5
              ],
              "sha": [
                "3b4674cd",
                "684ede6c"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "strategy",
          "id": "brush-why",
          "imageIndex": 2
        },
        {
          "kind": "act",
          "imageIndex": 3,
          "untilStep": 4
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
                "67fac93b",
                "b97561f0",
                "66298c8c"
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
              "para": 3,
              "sentences": [
                9,
                10
              ],
              "sha": [
                "980a8439",
                "2b738f98"
              ]
            }
          ],
          "imageIndex": 4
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
          "id": "brush-why",
          "type": "causeEffect",
          "prompt": "他為什麼寫「大」字？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "父親不肯教，他想讓父親知道什麼？",
          "explanation": "他想學寫字，所以寫「大」字，證明自己長大了。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                2,
                3,
                4,
                5
              ],
              "sha": [
                "3e1d1186",
                "5971b8f0",
                "3b4674cd",
                "684ede6c"
              ]
            }
          ],
          "options": [
            {
              "label": "想證明自己長大了",
              "x": 47.3,
              "y": 55,
              "refs": [
                {
                  "para": 3,
                  "sentences": [
                    5
                  ],
                  "sha": [
                    "684ede6c"
                  ]
                }
              ]
            },
            {
              "label": "牆壁很白",
              "x": 56,
              "y": 30,
              "refs": [
                {
                  "para": 1,
                  "sentences": [
                    2
                  ],
                  "sha": [
                    "134e12e7"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 3,
        "n": 4
      }
    },
    {
      "id": "brush-3",
      "act": 3,
      "title": "專心寫字的時候",
      "goal": "寫完「大」的最後一筆",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H01/",
      "art": {
        "images": [
          "desk.webp",
          "enter.webp",
          "grab.webp",
          "held.webp",
          "startled.webp"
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
          3
        ],
        "actStepImages": [
          0,
          2,
          3
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "faint-da",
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
            "sprite": "zi-da2",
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
            "sprite": "zi-da",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 1,
            "toStep": 2,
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
          "grip"
        ],
        "objects": [
          {
            "action": "write",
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
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "grip",
            "label": "拿筆的手",
            "x": 50.5,
            "y": 55,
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
          }
        ],
        "prompts": [
          "寫完「大」的最後一筆",
          "握緊毛筆"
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
        "tracePrompt": "沿著線慢慢寫",
        "traceDark": true,
        "dropDark": true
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
              0,
              1,
              2
            ],
            "sha": [
              "2311d7b2",
              "8613a0f0",
              "ac130a9b"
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
              "7beb5671",
              "8b090af2",
              "ad4ff562"
            ]
          },
          {
            "para": 4,
            "sentences": [
              6,
              7,
              8,
              9,
              10
            ],
            "sha": [
              "e797e78d",
              "0194fb0c",
              "c38a0302",
              "5ebc8a15",
              "bfd2f73a"
            ]
          },
          {
            "para": 4,
            "sentences": [
              11,
              12
            ],
            "sha": [
              "dcdbd3ef",
              "4ce41d53"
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
          "id": "brush-evidence-3",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "2311d7b2",
                "8613a0f0",
                "ac130a9b"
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
                "7beb5671",
                "8b090af2",
                "ad4ff562"
              ]
            },
            {
              "para": 4,
              "sentences": [
                6,
                7,
                8,
                9,
                10
              ],
              "sha": [
                "e797e78d",
                "0194fb0c",
                "c38a0302",
                "5ebc8a15",
                "bfd2f73a"
              ]
            },
            {
              "para": 4,
              "sentences": [
                11,
                12
              ],
              "sha": [
                "dcdbd3ef",
                "4ce41d53"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "brush-test",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "父親為什麼突然抓他的筆？",
          "options": [
            "想看他握得牢不牢",
            "想拿筆去洗",
            "不讓他寫字"
          ],
          "answer": 0,
          "why": [
            "父親後來稱讚他手中有勁、筆握得牢。",
            "課文沒有說筆要拿去洗。",
            "父親很高興，還要他好好練習。"
          ],
          "hints": [
            "抓筆以前，父親看到他在做什麼？",
            "父親後來稱讚他哪件事？",
            "讀第4段第四到六句，再讀第5段父親說的話。"
          ],
          "explanation": "父親想試試看他的手有沒有力氣，筆握得牢不牢。",
          "refs": [
            {
              "para": 4,
              "sentences": [
                3,
                4,
                5
              ],
              "sha": [
                "7beb5671",
                "8b090af2",
                "ad4ff562"
              ]
            },
            {
              "para": 5,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "54f26c6c",
                "6ba747ec"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "brush-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "他握得很牢，筆拔不起來",
            "父親走進書房"
          ],
          "answer": 0,
          "why": [
            "這張卡說出這一幕最重要的結果。",
            "父親走進來是開頭的小事，沒有說到結果。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "他握得很牢，筆拔不起來",
          "refs": [
            {
              "para": 4,
              "sentences": [
                2,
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
                "ac130a9b",
                "7beb5671",
                "8b090af2",
                "ad4ff562",
                "e797e78d",
                "0194fb0c",
                "c38a0302",
                "5ebc8a15",
                "bfd2f73a"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-held.webp",
            "sprites/summary-enter.webp"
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
                2
              ],
              "sha": [
                "2311d7b2",
                "8613a0f0",
                "ac130a9b"
              ]
            }
          ],
          "imageIndex": 1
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
                "7beb5671",
                "8b090af2",
                "ad4ff562"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "strategy",
          "id": "brush-pull",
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
                6,
                7,
                8,
                9,
                10
              ],
              "sha": [
                "e797e78d",
                "0194fb0c",
                "c38a0302",
                "5ebc8a15",
                "bfd2f73a"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 4,
              "sentences": [
                11,
                12
              ],
              "sha": [
                "dcdbd3ef",
                "4ce41d53"
              ]
            }
          ],
          "imageIndex": 4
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
          "id": "brush-pull",
          "type": "predict",
          "prompt": "筆會被拔走嗎？",
          "options": [
            "會",
            "不會",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 4,
            "n": 10
          },
          "refs": [
            {
              "para": 4,
              "sentences": [
                4,
                5,
                6,
                7,
                8,
                9,
                10
              ],
              "sha": [
                "8b090af2",
                "ad4ff562",
                "e797e78d",
                "0194fb0c",
                "c38a0302",
                "5ebc8a15",
                "bfd2f73a"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "brush-4",
      "act": 4,
      "title": "父親的話",
      "goal": "抬頭看父親",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG3H01/",
      "art": {
        "images": [
          "startled.webp",
          "pat.webp",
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
          0,
          2,
          1
        ],
        "actStepImages": [
          0,
          2,
          1
        ],
        "resultImage": 1,
        "stepOverlays": [
          {
            "sprite": "faint-shi",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 1,
            "toStep": 1,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "zi-shi1",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 1,
            "toStep": 1,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "zi-shi",
            "x": 41.5,
            "y": 22.078,
            "width": 17,
            "height": 39.844,
            "fromStep": 2,
            "toStep": 2,
            "imageIndices": [
              2
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "father",
          "again"
        ],
        "objects": [
          {
            "action": "father",
            "label": "父親",
            "x": 49.5,
            "y": 28,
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
            "toStep": 0
          },
          {
            "action": "again",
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
            "fromStep": 1,
            "toStep": 1
          }
        ],
        "prompts": [
          "抬頭看父親",
          "提筆再寫一個字：十"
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
        "tracePrompt": "沿著線慢慢寫",
        "traceDark": true,
        "dropDark": true
      },
      "meter": [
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
            "para": 5,
            "sentences": [
              0,
              1,
              2,
              3
            ],
            "sha": [
              "fe1b8557",
              "b2be7813",
              "54f26c6c",
              "6ba747ec"
            ]
          },
          {
            "para": 5,
            "sentences": [
              4,
              5
            ],
            "sha": [
              "dc612fde",
              "6c71a36c"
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
          "id": "brush-evidence-4",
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
                "fe1b8557",
                "b2be7813",
                "54f26c6c",
                "6ba747ec"
              ]
            },
            {
              "para": 5,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "dc612fde",
                "6c71a36c"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "brush-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照事情發生的經過排一排",
          "options": [
            "牆上出現大字",
            "跟父親學字",
            "筆拔不起來",
            "父親稱讚他"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "故事從牆上的大字開始。",
            "父親答應以後，他才開始學字。",
            "他正專心寫字，父親來抓他的筆。",
            "筆沒有被拔走，父親很高興的稱讚他。"
          ],
          "hints": [
            "先找故事最前面的事。",
            "父親是先答應教他，還是先抓他的筆？",
            "照牆上的字、學字、抓筆、稱讚來排。"
          ],
          "explanation": "牆上出現大字，父親答應教他；他專心寫字，筆拔不起來，父親稱讚他。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                3
              ],
              "sha": [
                "b7a5b0c2"
              ]
            },
            {
              "para": 2,
              "sentences": [
                7,
                8
              ],
              "sha": [
                "c3318090",
                "cd1029c9"
              ]
            },
            {
              "para": 4,
              "sentences": [
                10
              ],
              "sha": [
                "bfd2f73a"
              ]
            },
            {
              "para": 5,
              "sentences": [
                1,
                2,
                3
              ],
              "sha": [
                "b2be7813",
                "54f26c6c",
                "6ba747ec"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "brush-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "父親說，好好練習一定有成就",
            "桌上有紙"
          ],
          "answer": 0,
          "why": [
            "這張卡說出父親最後對他說的重要的話。",
            "這張卡只說桌上的東西，沒有說到父親的話。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "父親說，好好練習一定有成就",
          "refs": [
            {
              "para": 5,
              "sentences": [
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "b2be7813",
                "54f26c6c",
                "6ba747ec",
                "dc612fde",
                "6c71a36c"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-praise.webp",
            "sprites/summary-paper.webp"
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
              "para": 5,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "fe1b8557",
                "b2be7813",
                "54f26c6c",
                "6ba747ec"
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
              "para": 5,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "dc612fde",
                "6c71a36c"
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
      "strategies": []
    }
  ]
};
