// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG2H07",
  "version": 1,
  "title": "色彩變變變",
  "gateTitle": "走進色彩變變變",
  "introduction": "你是妹妹。看姐姐調顏色，再自己拿起水彩筆，變出彩虹的顏色。",
  "assetBase": "assets/situation/115BG2H07/",
  "summaryCardCount": 2,
  "paragraphCounts": [
    8,
    11,
    12,
    7
  ],
  "sentenceCount": 38,
  "storySentenceCount": 38,
  "summaryLast": true,
  "speakers": {
    "1:0": "",
    "1:1": "",
    "1:2": "",
    "1:3": "",
    "1:4": "",
    "1:5": "",
    "1:6": "",
    "1:7": "妹妹",
    "2:0": "",
    "2:1": "",
    "2:2": "",
    "2:3": "",
    "2:4": "",
    "2:5": "",
    "2:6": "妹妹",
    "2:7": "",
    "2:8": "",
    "2:9": "姐姐",
    "2:10": "姐姐",
    "3:0": "",
    "3:1": "",
    "3:2": "",
    "3:3": "妹妹",
    "3:4": "妹妹",
    "3:5": "",
    "3:6": "",
    "3:7": "",
    "3:8": "",
    "3:9": "",
    "3:10": "",
    "3:11": "",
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
    "questions": "官方第3、4題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "妹妹",
    "context": "你用妹妹的眼睛看，用妹妹的手調顏色。",
    "safety": "顏料不能放進嘴裡。"
  },
  "meter": {
    "title": "妹妹的心情",
    "subject": "妹妹",
    "states": [
      "難過",
      "開心"
    ],
    "faces": [
      "😢",
      "😄"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 2,
        "n": 7,
        "state": 0,
        "level": 3
      },
      {
        "para": 4,
        "n": 1,
        "state": 1,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "為什麼說水彩筆就像魔法棒？說說看，它變出了什麼。"
    ]
  ],
  "ending": {
    "title": "色彩變變變",
    "refs": [
      {
        "para": 4,
        "sentences": [
          5,
          6
        ],
        "sha": [
          "6f58aaa4",
          "69bda44f"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "color-1",
      "act": 1,
      "title": "姐姐的調色盤",
      "goal": "看姐姐用紅配黃",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H07/",
      "art": {
        "images": [
          "ry.webp",
          "bw.webp",
          "magic1.webp"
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
          2
        ],
        "actStepImages": [
          0,
          1,
          2,
          2
        ],
        "resultImage": 2,
        "stepOverlays": [
          {
            "sprite": "tag-red",
            "x": 40.8,
            "y": 74.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
            "toStep": 3,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "tag-yellow",
            "x": 52.8,
            "y": 74.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
            "toStep": 3,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "tag-blue",
            "x": 40.8,
            "y": 74.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
            "toStep": 3,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "tag-white",
            "x": 52.8,
            "y": 74.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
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
          "red-yellow",
          "blue-white",
          "paper"
        ],
        "objects": [
          {
            "action": "red-yellow",
            "label": "紅色和黃色的顏料",
            "x": 48.8,
            "y": 76,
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
            "action": "blue-white",
            "label": "藍色和白色的顏料",
            "x": 48.8,
            "y": 76,
            "width": 7,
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
            "action": "paper",
            "label": "畫紙",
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
            "fromStep": 2,
            "toStep": 2
          }
        ],
        "prompts": [
          "看姐姐用紅配黃",
          "看姐姐用藍配白",
          "看看紙上的顏色"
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
              "f9b30ec6",
              "a7a35676"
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
              "21f0b1fd"
            ]
          },
          {
            "para": 1,
            "sentences": [
              3
            ],
            "sha": [
              "ab09b6c2"
            ]
          },
          {
            "para": 1,
            "sentences": [
              4,
              5,
              6,
              7
            ],
            "sha": [
              "940c4504",
              "6297b845",
              "9e11cdb7",
              "90417416"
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
          "id": "color-evidence-1",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "f9b30ec6",
                "a7a35676"
              ]
            },
            {
              "para": 1,
              "sentences": [
                2
              ],
              "sha": [
                "21f0b1fd"
              ]
            },
            {
              "para": 1,
              "sentences": [
                3
              ],
              "sha": [
                "ab09b6c2"
              ]
            },
            {
              "para": 1,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "940c4504",
                "6297b845",
                "9e11cdb7",
                "90417416"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "color-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "妹妹看姐姐調色，也想試試",
            "姐姐有調色盤"
          ],
          "answer": 0,
          "why": [
            "這張卡說出妹妹看到什麼、想做什麼。",
            "這張卡只說姐姐有什麼東西。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "妹妹看姐姐調色，也想試試",
          "refs": [
            {
              "para": 1,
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
                "f9b30ec6",
                "a7a35676",
                "21f0b1fd",
                "ab09b6c2",
                "940c4504",
                "6297b845",
                "9e11cdb7",
                "90417416"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-try.webp",
            "sprites/summary-plate.webp"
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
                "f9b30ec6",
                "a7a35676"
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
                2
              ],
              "sha": [
                "21f0b1fd"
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
                3
              ],
              "sha": [
                "ab09b6c2"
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
              "para": 1,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "940c4504",
                "6297b845",
                "9e11cdb7",
                "90417416"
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
      "strategies": [],
      "meterRevealAt": {
        "para": 2,
        "n": 7
      }
    },
    {
      "id": "color-2",
      "act": 2,
      "title": "顏料不夠了",
      "goal": "抬頭看彩虹",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H07/",
      "art": {
        "images": [
          "rainbow.webp",
          "box.webp",
          "open.webp",
          "three.webp"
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
          2
        ],
        "actStepImages": [
          0,
          1,
          2,
          2,
          2
        ],
        "resultImage": 3,
        "stepOverlays": [
          {
            "sprite": "tag-red",
            "x": 34,
            "y": 49.917,
            "width": 3.2,
            "height": 4.167,
            "fromStep": 0,
            "toStep": 4,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "tag-yellow",
            "x": 37.8,
            "y": 49.917,
            "width": 3.2,
            "height": 4.167,
            "fromStep": 0,
            "toStep": 4,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "tag-blue",
            "x": 41.6,
            "y": 49.917,
            "width": 3.2,
            "height": 4.167,
            "fromStep": 0,
            "toStep": 4,
            "imageIndices": [
              2
            ]
          },
          {
            "sprite": "tag-red",
            "x": 43.7,
            "y": 63.786,
            "width": 3.4,
            "height": 4.427,
            "fromStep": 0,
            "toStep": 4,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "tag-yellow",
            "x": 47.4,
            "y": 63.786,
            "width": 3.4,
            "height": 4.427,
            "fromStep": 0,
            "toStep": 4,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "tag-blue",
            "x": 51.1,
            "y": 63.786,
            "width": 3.4,
            "height": 4.427,
            "fromStep": 0,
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
          "rainbow",
          "open",
          "empty",
          "gone"
        ],
        "objects": [
          {
            "action": "rainbow",
            "label": "彩虹",
            "x": 50,
            "y": 27,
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
            "action": "open",
            "label": "顏料盒",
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
            "fromStep": 1,
            "toStep": 1
          },
          {
            "action": "empty",
            "label": "用完的顏料",
            "x": 49.5,
            "y": 70,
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
          },
          {
            "action": "gone",
            "label": "空空的格子",
            "x": 57,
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
            "fromStep": 3,
            "toStep": 3
          }
        ],
        "prompts": [
          "抬頭看彩虹",
          "打開顏料盒",
          "找出用完的顏料",
          "看看空空的格子"
        ],
        "focus": [
          50,
          50,
          50,
          53,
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
              2
            ],
            "sha": [
              "649f1f24",
              "4fe194f5",
              "db7b95a9"
            ]
          },
          {
            "para": 2,
            "sentences": [
              3
            ],
            "sha": [
              "90b07eca"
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
              "d1997c88",
              "f77ab24e",
              "bb9c6d89",
              "db298a4e"
            ]
          },
          {
            "para": 2,
            "sentences": [
              8,
              9,
              10
            ],
            "sha": [
              "abe7af37",
              "a2b9a0c7",
              "97a4454e"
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
          "id": "color-evidence-2",
          "refs": [
            {
              "para": 2,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "649f1f24",
                "4fe194f5",
                "db7b95a9"
              ]
            },
            {
              "para": 2,
              "sentences": [
                3
              ],
              "sha": [
                "90b07eca"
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
                "d1997c88",
                "f77ab24e",
                "bb9c6d89",
                "db298a4e"
              ]
            },
            {
              "para": 2,
              "sentences": [
                8,
                9,
                10
              ],
              "sha": [
                "abe7af37",
                "a2b9a0c7",
                "97a4454e"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "color-three",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "姐姐說，有哪三種顏料就可以？",
          "options": [
            "紅、黃、藍",
            "綠、橙、紫",
            "黑、白、灰"
          ],
          "answer": 0,
          "why": [
            "姐姐說，有這三種就能變出很多顏色。",
            "這三種顏色可以用別的顏料調出來。",
            "姐姐沒有說到這三種顏色。"
          ],
          "hints": [
            "先找出姐姐說話的那幾句。",
            "姐姐說的第一種顏色是什麼？",
            "讀第2段最後兩句。"
          ],
          "explanation": "姐姐說，有紅、黃、藍三種顏料就可以。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                9,
                10
              ],
              "sha": [
                "a2b9a0c7",
                "97a4454e"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "color-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "顏料不夠，妹妹不能畫彩虹",
            "天空下過雨"
          ],
          "answer": 0,
          "why": [
            "這張卡說出妹妹遇到的困難。",
            "這張卡只說天氣，沒有說妹妹怎麼了。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "顏料不夠，妹妹不能畫彩虹",
          "refs": [
            {
              "para": 2,
              "sentences": [
                2,
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "db7b95a9",
                "90b07eca",
                "d1997c88",
                "f77ab24e",
                "bb9c6d89",
                "db298a4e"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-lack.webp",
            "sprites/summary-rain.webp"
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
                2
              ],
              "sha": [
                "649f1f24",
                "4fe194f5",
                "db7b95a9"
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
                "90b07eca"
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
                4,
                5,
                6,
                7
              ],
              "sha": [
                "d1997c88",
                "f77ab24e",
                "bb9c6d89",
                "db298a4e"
              ]
            }
          ],
          "imageIndex": 2
        },
        {
          "kind": "strategy",
          "id": "color-sad",
          "imageIndex": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 2,
              "sentences": [
                8,
                9,
                10
              ],
              "sha": [
                "abe7af37",
                "a2b9a0c7",
                "97a4454e"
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
          "imageIndex": 0
        }
      ],
      "strategies": [
        {
          "id": "color-sad",
          "type": "causeEffect",
          "prompt": "妹妹為什麼難過？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "她想畫彩虹，打開盒子發現了什麼？",
          "explanation": "有些顏料用完、有些不見了，她以為不能畫彩虹。",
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
                "d1997c88",
                "f77ab24e",
                "bb9c6d89",
                "db298a4e"
              ]
            }
          ],
          "options": [
            {
              "label": "顏料用完了、不見了",
              "x": 50,
              "y": 66,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    4,
                    5
                  ],
                  "sha": [
                    "d1997c88",
                    "f77ab24e"
                  ]
                }
              ]
            },
            {
              "label": "天空下過雨",
              "x": 50,
              "y": 28,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    1
                  ],
                  "sha": [
                    "4fe194f5"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 2,
        "n": 7
      }
    },
    {
      "id": "color-3",
      "act": 3,
      "title": "開始變魔法",
      "goal": "看藍色加進黃色",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H07/",
      "art": {
        "images": [
          "start.webp",
          "green.webp",
          "grass.webp",
          "red.webp",
          "orange.webp",
          "redpal.webp",
          "arc.webp",
          "bowpaper.webp"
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
          5,
          6,
          7
        ],
        "actStepImages": [
          0,
          1,
          3,
          5,
          6,
          7
        ],
        "resultImage": 7,
        "stepOverlays": [
          {
            "sprite": "tag-blue",
            "x": 40.6,
            "y": 71.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
            "toStep": 5,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "tag-yellow",
            "x": 52.3,
            "y": 85.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
            "toStep": 5,
            "imageIndices": [
              0
            ]
          },
          {
            "sprite": "tag-green",
            "x": 52.8,
            "y": 85.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
            "toStep": 5,
            "imageIndices": [
              1
            ]
          },
          {
            "sprite": "tag-yellow",
            "x": 55,
            "y": 54.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
            "toStep": 5,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "tag-red",
            "x": 40.8,
            "y": 79.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
            "toStep": 5,
            "imageIndices": [
              3
            ]
          },
          {
            "sprite": "tag-orange",
            "x": 55,
            "y": 54.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
            "toStep": 5,
            "imageIndices": [
              4
            ]
          },
          {
            "sprite": "tag-red",
            "x": 55,
            "y": 54.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
            "toStep": 5,
            "imageIndices": [
              5
            ]
          },
          {
            "sprite": "tag-blue",
            "x": 40.8,
            "y": 79.135,
            "width": 4.4,
            "height": 5.729,
            "fromStep": 0,
            "toStep": 5,
            "imageIndices": [
              5
            ]
          }
        ]
      },
      "operation": {
        "type": "observe",
        "steps": [
          "mix-green",
          "grass",
          "mix-orange",
          "mix-more",
          "paint"
        ],
        "objects": [
          {
            "action": "mix-green",
            "label": "沾了藍色的筆",
            "x": 48,
            "y": 79,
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
            "action": "grass",
            "label": "空白的畫紙",
            "x": 53,
            "y": 69,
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
            "action": "mix-orange",
            "label": "沾了紅色的筆",
            "x": 50,
            "y": 82,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush-red",
            "region": "yellow",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "mix-orange-target",
            "label": "把物件移到這裡",
            "x": 50,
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
            "region": "yellow",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "mix-more",
            "label": "沾了藍色的筆",
            "x": 50,
            "y": 82,
            "width": 12,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush-blue",
            "region": "red",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "mix-more-target",
            "label": "把物件移到這裡",
            "x": 50,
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
            "region": "red",
            "fromStep": 3,
            "toStep": 3
          },
          {
            "action": "paint",
            "label": "水彩筆",
            "x": 45.5,
            "y": 72,
            "width": 10,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "tracePath",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "brush-red",
            "path": [
              [
                45.5,
                72
              ],
              [
                50,
                54
              ],
              [
                54.5,
                72
              ]
            ],
            "drawPath": [
              [
                45.5,
                72
              ],
              [
                46.25,
                66.5
              ],
              [
                47,
                62
              ],
              [
                47.75,
                58.5
              ],
              [
                48.5,
                56
              ],
              [
                49.25,
                54.5
              ],
              [
                50,
                54
              ],
              [
                50.75,
                54.5
              ],
              [
                51.5,
                56
              ],
              [
                52.25,
                58.5
              ],
              [
                53,
                62
              ],
              [
                53.75,
                66.5
              ],
              [
                54.5,
                72
              ]
            ],
            "tolerance": 6,
            "fromStep": 4,
            "toStep": 4
          }
        ],
        "prompts": [
          "看藍色加進黃色",
          "看姐姐畫出草地",
          "把紅色加進黃色",
          "再把藍色加進紅色",
          "沿著虛線畫彩虹"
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
        "regions": {
          "yellow": {
            "left": 45.5,
            "right": 54.5,
            "top": 47.5,
            "bottom": 66.5
          },
          "red": {
            "left": 45.5,
            "right": 54.5,
            "top": 47.5,
            "bottom": 66.5
          }
        },
        "dropDark": true,
        "traceDark": true,
        "tracePrompt": "沿著虛線慢慢畫"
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
              "3544fc53"
            ]
          },
          {
            "para": 3,
            "sentences": [
              1,
              2,
              3,
              4
            ],
            "sha": [
              "0093bfad",
              "151cecec",
              "bafc1bf3",
              "f603769d"
            ]
          },
          {
            "para": 3,
            "sentences": [
              5,
              6
            ],
            "sha": [
              "e0e63b9b",
              "021fdca7"
            ]
          },
          {
            "para": 3,
            "sentences": [
              7,
              8,
              9,
              10,
              11
            ],
            "sha": [
              "2959184a",
              "c43bde70",
              "047a628e",
              "59a08aa4",
              "5e3266f2"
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
          "id": "color-evidence-3",
          "refs": [
            {
              "para": 3,
              "sentences": [
                0
              ],
              "sha": [
                "3544fc53"
              ]
            },
            {
              "para": 3,
              "sentences": [
                1,
                2,
                3,
                4
              ],
              "sha": [
                "0093bfad",
                "151cecec",
                "bafc1bf3",
                "f603769d"
              ]
            },
            {
              "para": 3,
              "sentences": [
                5,
                6
              ],
              "sha": [
                "e0e63b9b",
                "021fdca7"
              ]
            },
            {
              "para": 3,
              "sentences": [
                7,
                8,
                9,
                10,
                11
              ],
              "sha": [
                "2959184a",
                "c43bde70",
                "047a628e",
                "59a08aa4",
                "5e3266f2"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "color-orange",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "紅色加黃色變成什麼？",
          "options": [
            "橙色",
            "綠色",
            "藍色"
          ],
          "answer": 0,
          "why": [
            "妹妹把這兩種顏色混合，就變成橙色。",
            "綠色是藍色和黃色調出來的。",
            "藍色是原來就有的顏料，不是調出來的。"
          ],
          "hints": [
            "先找出妹妹自己調色的那一句。",
            "調色盤裡出現了什麼顏色？",
            "讀第3段第六句和第七句。"
          ],
          "explanation": "紅色和黃色混合，變成橙色。",
          "refs": [
            {
              "para": 3,
              "sentences": [
                5,
                6
              ],
              "sha": [
                "e0e63b9b",
                "021fdca7"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "color-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "她們用三種顏料調出好多顏色",
            "草地是綠色"
          ],
          "answer": 0,
          "why": [
            "這張卡說出她們怎麼解決困難。",
            "這張卡只說一種顏色，沒有說她們做的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "她們用三種顏料調出好多顏色",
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
                8,
                9,
                10
              ],
              "sha": [
                "3544fc53",
                "0093bfad",
                "151cecec",
                "bafc1bf3",
                "f603769d",
                "e0e63b9b",
                "021fdca7",
                "2959184a",
                "c43bde70",
                "047a628e",
                "59a08aa4"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-mix.webp",
            "sprites/summary-grass.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "strategy",
          "id": "color-predict",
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
                0
              ],
              "sha": [
                "3544fc53"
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
                1,
                2,
                3,
                4
              ],
              "sha": [
                "0093bfad",
                "151cecec",
                "bafc1bf3",
                "f603769d"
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
              "para": 3,
              "sentences": [
                5,
                6
              ],
              "sha": [
                "e0e63b9b",
                "021fdca7"
              ]
            }
          ],
          "imageIndex": 4
        },
        {
          "kind": "act",
          "imageIndex": 5
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 3,
              "sentences": [
                7,
                8,
                9,
                10,
                11
              ],
              "sha": [
                "2959184a",
                "c43bde70",
                "047a628e",
                "59a08aa4",
                "5e3266f2"
              ]
            }
          ],
          "imageIndex": 7
        },
        {
          "kind": "result",
          "imageIndex": 7
        },
        {
          "kind": "question",
          "imageIndex": 7
        }
      ],
      "strategies": [
        {
          "id": "color-predict",
          "type": "predict",
          "prompt": "藍加黃會變什麼色？",
          "options": [
            "綠色",
            "橙色",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 3,
            "n": 1
          },
          "refs": [
            {
              "para": 3,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "3544fc53",
                "0093bfad"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "color-4",
      "act": 4,
      "title": "第一次調顏色",
      "goal": "看看調色盤",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG2H07/",
      "art": {
        "images": [
          "palette.webp",
          "mine.webp",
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
          0,
          1,
          1
        ],
        "actStepImages": [
          0,
          1,
          1
        ],
        "resultImage": 2
      },
      "operation": {
        "type": "observe",
        "steps": [
          "palette",
          "mine"
        ],
        "objects": [
          {
            "action": "palette",
            "label": "調色盤",
            "x": 50,
            "y": 39,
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
            "action": "mine",
            "label": "自己畫的彩虹",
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
            "fromStep": 1,
            "toStep": 1
          }
        ],
        "prompts": [
          "看看調色盤",
          "看看自己的畫"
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
              0,
              1,
              2
            ],
            "sha": [
              "fd102a4c",
              "ca87ab0e",
              "213cb045"
            ]
          },
          {
            "para": 4,
            "sentences": [
              3,
              4,
              5,
              6
            ],
            "sha": [
              "bfa39a4d",
              "ce26bac5",
              "6f58aaa4",
              "69bda44f"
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
          "id": "color-evidence-4",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "fd102a4c",
                "ca87ab0e",
                "213cb045"
              ]
            },
            {
              "para": 4,
              "sentences": [
                3,
                4,
                5,
                6
              ],
              "sha": [
                "bfa39a4d",
                "ce26bac5",
                "6f58aaa4",
                "69bda44f"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "color-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "照故事的經過排一排",
          "options": [
            "看姐姐調色",
            "發現顏料不夠",
            "用三種顏料調色",
            "畫出彩虹的顏色"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "一開始，妹妹在旁邊看姐姐畫畫。",
            "她想畫彩虹，打開盒子才發現顏料不夠。",
            "姐姐教她用紅、黃、藍來調色。",
            "最後姐妹一起調出彩虹的顏色。"
          ],
          "hints": [
            "先找故事最前面的事。",
            "她是先發現顏料不夠，還是先學會調色？",
            "照想試試、遇到困難、想辦法、完成來排。"
          ],
          "explanation": "妹妹先看姐姐調色，後來發現顏料不夠，就用三種顏料調色，畫出彩虹的顏色。",
          "refs": [
            {
              "para": 1,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "f9b30ec6",
                "a7a35676"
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
                "90b07eca",
                "d1997c88",
                "f77ab24e"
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
                "3544fc53",
                "0093bfad",
                "151cecec",
                "bafc1bf3",
                "f603769d",
                "e0e63b9b",
                "021fdca7"
              ]
            },
            {
              "para": 3,
              "sentences": [
                7,
                8,
                9
              ],
              "sha": [
                "2959184a",
                "c43bde70",
                "047a628e"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "color-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "妹妹第一次調色，覺得很開心",
            "媽媽還沒回家"
          ],
          "answer": 0,
          "why": [
            "這張卡說出妹妹做了什麼、心情怎麼樣。",
            "這張卡只說媽媽，沒有說妹妹做的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "妹妹第一次調色，覺得很開心",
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
                "fd102a4c",
                "ca87ab0e",
                "213cb045",
                "bfa39a4d",
                "ce26bac5",
                "6f58aaa4",
                "69bda44f"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-happy.webp",
            "sprites/summary-home.webp"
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
                "fd102a4c",
                "ca87ab0e",
                "213cb045"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "color-happy",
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
              "para": 4,
              "sentences": [
                3,
                4,
                5,
                6
              ],
              "sha": [
                "bfa39a4d",
                "ce26bac5",
                "6f58aaa4",
                "69bda44f"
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
      "strategies": [
        {
          "id": "color-happy",
          "type": "emotionClue",
          "prompt": "看到什麼她很開心？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "她第一次調出這麼多顏色，顏色在哪裡？",
          "refs": [
            {
              "para": 4,
              "sentences": [
                0,
                1
              ],
              "sha": [
                "fd102a4c",
                "ca87ab0e"
              ]
            }
          ],
          "options": [
            {
              "label": "調色盤裡的顏色",
              "x": 50,
              "y": 39,
              "states": [
                1
              ],
              "refs": [
                {
                  "para": 4,
                  "sentences": [
                    0,
                    1
                  ],
                  "sha": [
                    "fd102a4c",
                    "ca87ab0e"
                  ]
                }
              ]
            },
            {
              "label": "用完的顏料",
              "x": 50,
              "y": 66,
              "refs": [
                {
                  "para": 2,
                  "sentences": [
                    4
                  ],
                  "sha": [
                    "d1997c88"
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
