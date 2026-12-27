// 原文僅於解鎖後取用；設定保存段句索引與 SHA-256 前八碼。
export default {
  "schemaVersion": 1,
  "lessonId": "115BG6H02",
  "version": 1,
  "title": "到不來梅當個樂師吧",
  "gateTitle": "走進不來梅的故事",
  "introduction": "你是一位旅人，沿著童話大道走到不來梅。看到動物塑像以後，走進牠們的故事，再回到現在。",
  "assetBase": "assets/situation/115BG6H02/",
  "paragraphCounts": [
    8,
    9,
    11,
    6,
    9,
    15,
    13,
    6,
    12
  ],
  "sentenceCount": 89,
  "storySentenceCount": 89,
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
    "2:7": "",
    "2:8": "",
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
    "5:0": "",
    "5:1": "",
    "5:2": "",
    "5:3": "",
    "5:4": "",
    "5:5": "",
    "5:6": "",
    "5:7": "驢子",
    "5:8": "驢子",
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
    "7:2": "",
    "7:3": "",
    "7:4": "",
    "7:5": "",
    "7:6": "",
    "7:7": "",
    "7:8": "",
    "7:9": "",
    "7:10": "",
    "7:11": "",
    "7:12": "",
    "8:0": "",
    "8:1": "",
    "8:2": "",
    "8:3": "",
    "8:4": "",
    "8:5": "",
    "9:0": "",
    "9:1": "",
    "9:2": "",
    "9:3": "",
    "9:4": "",
    "9:5": "",
    "9:6": "",
    "9:7": "",
    "9:8": "",
    "9:9": "",
    "9:10": "",
    "9:11": ""
  },
  "source": {
    "text": "教師核定本機朗讀來源；僅保存段句索引與雜湊",
    "questions": "官方第2、4、7題，對應見實作紀錄",
    "checked": "2026-12-27"
  },
  "ui": {
    "enter": "走進故事",
    "return": "回到場景",
    "speaker": "旁白",
    "character": "旅人",
    "context": "你先用旅人的眼睛看不來梅，再走進動物們的故事。",
    "safety": "只操作畫面中的物件。"
  },
  "meter": {
    "title": "動物們的心情",
    "subject": "動物們",
    "states": [
      "傷心",
      "受到驚嚇",
      "愉快"
    ],
    "faces": [
      "😢",
      "😨",
      "😊"
    ],
    "preserveReadState": true,
    "events": [
      {
        "para": 5,
        "n": 5,
        "state": 0,
        "level": 2
      },
      {
        "para": 7,
        "n": 4,
        "state": 1,
        "level": 3
      },
      {
        "para": 7,
        "n": 12,
        "state": 2,
        "level": 3
      }
    ]
  },
  "review": [
    [
      "回顧",
      "你覺得動物樂隊的故事是真的，還是想像的？從課文找一個理由說說看。"
    ]
  ],
  "ending": {
    "title": "小小的心願",
    "refs": [
      {
        "para": 8,
        "sentences": [
          3,
          4,
          5
        ],
        "sha": [
          "6ae62b15",
          "b3692f71",
          "8abe185e"
        ]
      }
    ]
  },
  "scenes": [
    {
      "id": "bremen-1",
      "act": 1,
      "title": "走到不來梅",
      "goal": "沿著童話大道往前走",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG6H02/",
      "art": {
        "images": [
          "book.webp",
          "road.webp",
          "port.webp",
          "jar.webp",
          "square.webp",
          "statue.webp"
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
          3,
          4,
          5
        ],
        "actStepImages": [
          1,
          1,
          3,
          4,
          5
        ],
        "resultImage": 5
      },
      "operation": {
        "type": "observe",
        "steps": [
          "walk",
          "city",
          "coin",
          "statue"
        ],
        "objects": [
          {
            "action": "walk",
            "label": "往前的路",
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
            "path": [
              [
                50,
                84
              ],
              [
                50,
                68
              ],
              [
                50,
                54
              ]
            ],
            "drawPath": [
              [
                50,
                84
              ],
              [
                50,
                54
              ]
            ],
            "tolerance": 6,
            "tapCue": true,
            "fromStep": 0,
            "toStep": 0
          },
          {
            "action": "city",
            "label": "遠處的城市",
            "x": 50,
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
            "toStep": 1,
            "viewMotion": "approach"
          },
          {
            "action": "coin",
            "label": "硬幣",
            "x": 57,
            "y": 85,
            "width": 5,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "coin",
            "region": "can",
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "coin-target",
            "label": "把物件移到這裡",
            "x": 50,
            "y": 85,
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
            "fromStep": 2,
            "toStep": 2
          },
          {
            "action": "statue",
            "label": "廣場的塑像",
            "x": 50.5,
            "y": 58,
            "width": 8,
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
          }
        ],
        "prompts": [
          "沿著童話大道往前走",
          "走進遠處的港口城市",
          "把硬幣放進罐子裡",
          "走近看看廣場的塑像"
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
          "can": {
            "left": 46.5,
            "right": 53.5,
            "top": 78.5,
            "bottom": 91.5
          }
        },
        "tracePrompt": "沿著路慢慢往前走",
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
              3,
              4,
              5,
              6,
              7
            ],
            "sha": [
              "4e003e1f",
              "a0abfd7c",
              "8ba7d2e0",
              "eb837b17",
              "b61e5e18",
              "a489a31a",
              "b09e7634",
              "71653d2f"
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
              2,
              3,
              4
            ],
            "sha": [
              "1a476924",
              "9fa7b069",
              "d749af6b",
              "968dd04c",
              "7e043e4e"
            ]
          },
          {
            "para": 2,
            "sentences": [
              5,
              6,
              7,
              8
            ],
            "sha": [
              "8b2cfa60",
              "49e889b2",
              "ade4aeeb",
              "a0091dd0"
            ]
          },
          {
            "para": 3,
            "sentences": [
              0,
              1,
              2,
              3
            ],
            "sha": [
              "00172cf2",
              "c971b245",
              "5d85ad94",
              "87372c32"
            ]
          },
          {
            "para": 3,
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
              "fa9d7270",
              "d7b857a0",
              "c8b2c057",
              "2db455d7",
              "8f2ecf7f",
              "f8267590",
              "53ba751a"
            ]
          },
          {
            "para": 4,
            "sentences": [
              0,
              1,
              2,
              3,
              4,
              5
            ],
            "sha": [
              "b62277ba",
              "dacc54d9",
              "d7f9aca3",
              "e5ba1f2a",
              "c88b1b40",
              "25f2d269"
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
          "id": "bremen-evidence-1",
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
                "4e003e1f",
                "a0abfd7c",
                "8ba7d2e0",
                "eb837b17",
                "b61e5e18",
                "a489a31a",
                "b09e7634",
                "71653d2f"
              ]
            },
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
                "1a476924",
                "9fa7b069",
                "d749af6b",
                "968dd04c",
                "7e043e4e"
              ]
            },
            {
              "para": 2,
              "sentences": [
                5,
                6,
                7,
                8
              ],
              "sha": [
                "8b2cfa60",
                "49e889b2",
                "ade4aeeb",
                "a0091dd0"
              ]
            },
            {
              "para": 3,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "00172cf2",
                "c971b245",
                "5d85ad94",
                "87372c32"
              ]
            },
            {
              "para": 3,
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
                "fa9d7270",
                "d7b857a0",
                "c8b2c057",
                "2db455d7",
                "8f2ecf7f",
                "f8267590",
                "53ba751a"
              ]
            },
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "b62277ba",
                "dacc54d9",
                "d7f9aca3",
                "e5ba1f2a",
                "c88b1b40",
                "25f2d269"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "bremen-where",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "不來梅是怎樣的地方？",
          "options": [
            "德國的一座港口城市",
            "法國的一座山城",
            "格林兄弟的家鄉"
          ],
          "answer": 0,
          "why": [
            "不來梅在德國的西北端，是一座港口城市。",
            "不來梅在德國，不在法國，也不是山城。",
            "格林兄弟的家鄉在哈瑙附近，不是不來梅。"
          ],
          "hints": [
            "河邊停著什麼？這是怎樣的城市？",
            "「我」沿著童話大道，走到哪一個國家的城市？",
            "讀第2段後半，再讀第3段第1句。"
          ],
          "explanation": "不來梅位在德國西北端，是一座港口城市。",
          "refs": [
            {
              "para": 2,
              "sentences": [
                5
              ],
              "sha": [
                "8b2cfa60"
              ]
            },
            {
              "para": 3,
              "sentences": [
                0
              ],
              "sha": [
                "00172cf2"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "bremen-summary-1",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "「我」到不來梅，看到動物塑像",
            "街上有人拉手風琴",
            "河邊停著帆船"
          ],
          "answer": 0,
          "why": [
            "這張卡說出「我」去了哪裡、看到什麼。",
            "拉手風琴的人是路上看到的，不是最重要的事。",
            "帆船是港口的風景，沒有說到動物塑像。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "「我」到不來梅，看到動物塑像",
          "refs": [
            {
              "para": 2,
              "sentences": [
                3,
                4
              ],
              "sha": [
                "968dd04c",
                "7e043e4e"
              ]
            },
            {
              "para": 4,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "b62277ba",
                "dacc54d9",
                "d7f9aca3",
                "e5ba1f2a",
                "c88b1b40",
                "25f2d269"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-statue.webp",
            "sprites/summary-music.webp",
            "sprites/summary-boat.webp"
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
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ],
              "sha": [
                "4e003e1f",
                "a0abfd7c",
                "8ba7d2e0",
                "eb837b17",
                "b61e5e18",
                "a489a31a",
                "b09e7634",
                "71653d2f"
              ]
            }
          ],
          "imageIndex": 0,
          "hideOperations": true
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
                4
              ],
              "sha": [
                "1a476924",
                "9fa7b069",
                "d749af6b",
                "968dd04c",
                "7e043e4e"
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
                5,
                6,
                7,
                8
              ],
              "sha": [
                "8b2cfa60",
                "49e889b2",
                "ade4aeeb",
                "a0091dd0"
              ]
            },
            {
              "para": 3,
              "sentences": [
                0,
                1,
                2,
                3
              ],
              "sha": [
                "00172cf2",
                "c971b245",
                "5d85ad94",
                "87372c32"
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
                4,
                5,
                6,
                7,
                8,
                9,
                10
              ],
              "sha": [
                "fa9d7270",
                "d7b857a0",
                "c8b2c057",
                "2db455d7",
                "8f2ecf7f",
                "f8267590",
                "53ba751a"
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
              "para": 4,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "b62277ba",
                "dacc54d9",
                "d7f9aca3",
                "e5ba1f2a",
                "c88b1b40",
                "25f2d269"
              ]
            }
          ],
          "imageIndex": 5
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
      "strategies": [],
      "meterRevealAt": {
        "para": 5,
        "n": 5
      }
    },
    {
      "id": "bremen-2",
      "act": 2,
      "title": "組成動物樂隊",
      "goal": "陪驢子離開農場",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG6H02/",
      "art": {
        "images": [
          "farm.webp",
          "way.webp",
          "withdog.webp",
          "withcat.webp",
          "four.webp",
          "window.webp",
          "hut.webp",
          "tower.webp",
          "flee.webp",
          "eat.webp"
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
          6,
          7,
          8
        ],
        "actStepImages": [
          0,
          1,
          2,
          3,
          6,
          7,
          8
        ],
        "resultImage": 9
      },
      "operation": {
        "type": "observe",
        "steps": [
          "leave",
          "dog",
          "cat",
          "rooster",
          "stack",
          "sing"
        ],
        "objects": [
          {
            "action": "leave",
            "label": "驢子",
            "x": 45,
            "y": 62,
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
            "action": "dog",
            "label": "老狗",
            "x": 55.5,
            "y": 59,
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
            "action": "cat",
            "label": "老貓",
            "x": 57,
            "y": 51,
            "width": 5,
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
            "action": "rooster",
            "label": "老公雞",
            "x": 57,
            "y": 44,
            "width": 5,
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
          },
          {
            "action": "stack",
            "label": "老公雞",
            "x": 45,
            "y": 80,
            "width": 8,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "dragToTarget",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "sprite": "rooster",
            "region": "top",
            "fromStep": 4,
            "toStep": 4
          },
          {
            "action": "stack-target",
            "label": "把物件移到這裡",
            "x": 53.2,
            "y": 27,
            "width": 4,
            "ratio": 1,
            "angle": 0,
            "grounded": true,
            "gesture": "observe",
            "observation": "",
            "hotspot": true,
            "hideWhenCompleted": true,
            "target": true,
            "region": "top",
            "fromStep": 4,
            "toStep": 4
          },
          {
            "action": "sing",
            "label": "動物樂隊",
            "x": 53.5,
            "y": 56,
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
          "陪驢子離開農場",
          "問問路邊的老狗",
          "問問牆上的老貓",
          "問問門柱上的老公雞",
          "幫公雞站到最上面",
          "一起大聲唱歌"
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
          "top": {
            "left": 49.2,
            "right": 57.2,
            "top": 20,
            "bottom": 34
          }
        },
        "dropDark": false
      },
      "meter": [
        {
          "state": 0,
          "level": 2
        },
        {
          "state": 0,
          "level": 2
        },
        {
          "state": 0,
          "level": 2
        },
        {
          "state": 0,
          "level": 2
        },
        {
          "state": 0,
          "level": 2
        },
        {
          "state": 0,
          "level": 2
        },
        {
          "state": 0,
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
              1,
              2,
              3,
              4,
              5
            ],
            "sha": [
              "7594233a",
              "c7cc335b",
              "4ac8a754",
              "7e7bf578",
              "5d9820b9",
              "39af5a21"
            ]
          },
          {
            "para": 5,
            "sentences": [
              6,
              7,
              8
            ],
            "sha": [
              "f2eac6de",
              "5a50d1a1",
              "97476ecd"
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
              "41cfee9f",
              "54235cf8",
              "5b3f06f6"
            ]
          },
          {
            "para": 6,
            "sentences": [
              3
            ],
            "sha": [
              "367b58d5"
            ]
          },
          {
            "para": 6,
            "sentences": [
              4,
              5,
              6
            ],
            "sha": [
              "21176fb3",
              "61c46afb",
              "4d80983b"
            ]
          },
          {
            "para": 6,
            "sentences": [
              7,
              8,
              9,
              10
            ],
            "sha": [
              "55f59451",
              "da476f71",
              "2a05abc2",
              "b6282e0b"
            ]
          },
          {
            "para": 6,
            "sentences": [
              11,
              12,
              13,
              14
            ],
            "sha": [
              "c732e0d4",
              "765a6b75",
              "99b2907a",
              "58712c33"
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
          "id": "bremen-evidence-2",
          "refs": [
            {
              "para": 5,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "7594233a",
                "c7cc335b",
                "4ac8a754",
                "7e7bf578",
                "5d9820b9",
                "39af5a21"
              ]
            },
            {
              "para": 5,
              "sentences": [
                6,
                7,
                8
              ],
              "sha": [
                "f2eac6de",
                "5a50d1a1",
                "97476ecd"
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
                "41cfee9f",
                "54235cf8",
                "5b3f06f6"
              ]
            },
            {
              "para": 6,
              "sentences": [
                3
              ],
              "sha": [
                "367b58d5"
              ]
            },
            {
              "para": 6,
              "sentences": [
                4,
                5,
                6
              ],
              "sha": [
                "21176fb3",
                "61c46afb",
                "4d80983b"
              ]
            },
            {
              "para": 6,
              "sentences": [
                7,
                8,
                9,
                10
              ],
              "sha": [
                "55f59451",
                "da476f71",
                "2a05abc2",
                "b6282e0b"
              ]
            },
            {
              "para": 6,
              "sentences": [
                11,
                12,
                13,
                14
              ],
              "sha": [
                "c732e0d4",
                "765a6b75",
                "99b2907a",
                "58712c33"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "bremen-wish",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "牠們唱歌，本來想要什麼？",
          "options": [
            "換到一頓飽餐",
            "把強盜嚇跑",
            "搶走這間小屋"
          ],
          "answer": 0,
          "why": [
            "牠們想用歌聲換東西吃。",
            "嚇跑強盜是沒想到的結果，不是牠們本來的打算。",
            "牠們本來只想吃飽，沒有想要搶小屋。"
          ],
          "hints": [
            "強盜在屋裡做什麼？動物們看了會想要什麼？",
            "「本來想要的」和「後來發生的」一樣嗎？",
            "讀第6段，找出牠們決定唱歌的那幾句。"
          ],
          "explanation": "牠們本來想唱歌換一頓飽餐，沒想到把強盜嚇跑了。",
          "refs": [
            {
              "para": 6,
              "sentences": [
                5,
                6,
                7,
                8
              ],
              "sha": [
                "61c46afb",
                "4d80983b",
                "55f59451",
                "da476f71"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "bremen-summary-2",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "四隻老動物結伴，歌聲嚇跑強盜",
            "老狗坐在路邊",
            "桌上有很多食物"
          ],
          "answer": 0,
          "why": [
            "這張卡說出誰做了什麼，還有意外的結果。",
            "老狗坐在路邊只是開頭，沒有說到後來的事。",
            "食物是屋裡的東西，沒有說動物們做了什麼。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "四隻老動物結伴，歌聲嚇跑強盜",
          "refs": [
            {
              "para": 6,
              "sentences": [
                1,
                2
              ],
              "sha": [
                "54235cf8",
                "5b3f06f6"
              ]
            },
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
                "61c46afb",
                "4d80983b",
                "55f59451",
                "da476f71",
                "2a05abc2",
                "b6282e0b"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-sing.webp",
            "sprites/summary-dog.webp",
            "sprites/summary-food.webp"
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
                2,
                3,
                4,
                5
              ],
              "sha": [
                "7594233a",
                "c7cc335b",
                "4ac8a754",
                "7e7bf578",
                "5d9820b9",
                "39af5a21"
              ]
            }
          ],
          "imageIndex": 0
        },
        {
          "kind": "strategy",
          "id": "bremen-sad",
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
              "para": 5,
              "sentences": [
                6,
                7,
                8
              ],
              "sha": [
                "f2eac6de",
                "5a50d1a1",
                "97476ecd"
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
          "kind": "act",
          "imageIndex": 2,
          "untilStep": 3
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
              "para": 6,
              "sentences": [
                0,
                1,
                2
              ],
              "sha": [
                "41cfee9f",
                "54235cf8",
                "5b3f06f6"
              ]
            }
          ],
          "imageIndex": 4
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                3
              ],
              "sha": [
                "367b58d5"
              ]
            }
          ],
          "imageIndex": 5
        },
        {
          "kind": "act",
          "imageIndex": 6,
          "untilStep": 5
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                4,
                5,
                6
              ],
              "sha": [
                "21176fb3",
                "61c46afb",
                "4d80983b"
              ]
            }
          ],
          "imageIndex": 7
        },
        {
          "kind": "act",
          "imageIndex": 7
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                7,
                8,
                9,
                10
              ],
              "sha": [
                "55f59451",
                "da476f71",
                "2a05abc2",
                "b6282e0b"
              ]
            }
          ],
          "imageIndex": 8
        },
        {
          "kind": "strategy",
          "id": "bremen-why",
          "imageIndex": 8
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 6,
              "sentences": [
                11,
                12,
                13,
                14
              ],
              "sha": [
                "c732e0d4",
                "765a6b75",
                "99b2907a",
                "58712c33"
              ]
            }
          ],
          "imageIndex": 9
        },
        {
          "kind": "result",
          "imageIndex": 9
        },
        {
          "kind": "question",
          "imageIndex": 9
        }
      ],
      "strategies": [
        {
          "id": "bremen-sad",
          "type": "emotionClue",
          "prompt": "驢子為什麼傷心？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "站在牠旁邊的人，不想做什麼了？",
          "refs": [
            {
              "para": 5,
              "sentences": [
                4,
                5
              ],
              "sha": [
                "5d9820b9",
                "39af5a21"
              ]
            }
          ],
          "options": [
            {
              "label": "農夫不想再養牠了",
              "x": 55,
              "y": 52,
              "states": [
                0
              ],
              "refs": [
                {
                  "para": 5,
                  "sentences": [
                    4
                  ],
                  "sha": [
                    "5d9820b9"
                  ]
                }
              ]
            },
            {
              "label": "農場的房子很舊",
              "x": 49,
              "y": 36,
              "refs": [
                {
                  "para": 5,
                  "sentences": [
                    1
                  ],
                  "sha": [
                    "c7cc335b"
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "bremen-why",
          "type": "causeEffect",
          "prompt": "強盜為什麼逃走？",
          "focus": 50,
          "answer": [
            0
          ],
          "hint": "動物們一起唱歌，聲音聽起來怎麼樣？",
          "explanation": "動物們的歌聲又恐怖又沙啞，強盜聽了很害怕，就逃走了。",
          "refs": [
            {
              "para": 6,
              "sentences": [
                9,
                10
              ],
              "sha": [
                "2a05abc2",
                "b6282e0b"
              ]
            }
          ],
          "options": [
            {
              "label": "被動物的歌聲嚇到",
              "x": 55,
              "y": 58,
              "refs": [
                {
                  "para": 6,
                  "sentences": [
                    9
                  ],
                  "sha": [
                    "2a05abc2"
                  ]
                }
              ]
            },
            {
              "label": "屋裡沒有食物了",
              "x": 44,
              "y": 48,
              "refs": [
                {
                  "para": 6,
                  "sentences": [
                    3
                  ],
                  "sha": [
                    "367b58d5"
                  ]
                }
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 5,
        "n": 5
      },
      "meterHideAt": {
        "para": 6,
        "n": 2
      }
    },
    {
      "id": "bremen-3",
      "act": 3,
      "title": "黑暗的小屋",
      "goal": "走近黑暗的屋子",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG6H02/",
      "art": {
        "images": [
          "dark.webp",
          "inside.webp",
          "startle.webp",
          "crow.webp",
          "home.webp",
          "eat.webp"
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
        "resultImage": 4
      },
      "operation": {
        "type": "observe",
        "steps": [
          "house",
          "eyes",
          "crow"
        ],
        "objects": [
          {
            "action": "house",
            "label": "黑暗的小屋",
            "x": 55,
            "y": 54,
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
            "action": "eyes",
            "label": "老貓的眼睛",
            "x": 52,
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
            "action": "crow",
            "label": "梁上的公雞",
            "x": 50.5,
            "y": 31,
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
          "走近黑暗的屋子",
          "找出發亮的眼睛",
          "聽公雞大聲叫"
        ],
        "focus": [
          50,
          50,
          46.5,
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
          "level": 2
        },
        {
          "state": 0,
          "level": 2
        },
        {
          "state": 0,
          "level": 2
        },
        {
          "state": 0,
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
            "para": 7,
            "sentences": [
              0
            ],
            "sha": [
              "4a4863b8"
            ]
          },
          {
            "para": 7,
            "sentences": [
              1
            ],
            "sha": [
              "30d8c8d2"
            ]
          },
          {
            "para": 7,
            "sentences": [
              2,
              3
            ],
            "sha": [
              "35ccdc7f",
              "9c4445e2"
            ]
          },
          {
            "para": 7,
            "sentences": [
              4,
              5,
              6,
              7
            ],
            "sha": [
              "feeb720d",
              "75614350",
              "d22b8510",
              "3e962ca8"
            ]
          },
          {
            "para": 7,
            "sentences": [
              8,
              9,
              10,
              11
            ],
            "sha": [
              "45064062",
              "95c16172",
              "0b3eebe8",
              "25b01781"
            ]
          },
          {
            "para": 7,
            "sentences": [
              12
            ],
            "sha": [
              "a753014b"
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
          "id": "bremen-evidence-3",
          "refs": [
            {
              "para": 7,
              "sentences": [
                0
              ],
              "sha": [
                "4a4863b8"
              ]
            },
            {
              "para": 7,
              "sentences": [
                1
              ],
              "sha": [
                "30d8c8d2"
              ]
            },
            {
              "para": 7,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "35ccdc7f",
                "9c4445e2"
              ]
            },
            {
              "para": 7,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "feeb720d",
                "75614350",
                "d22b8510",
                "3e962ca8"
              ]
            },
            {
              "para": 7,
              "sentences": [
                8,
                9,
                10,
                11
              ],
              "sha": [
                "45064062",
                "95c16172",
                "0b3eebe8",
                "25b01781"
              ]
            },
            {
              "para": 7,
              "sentences": [
                12
              ],
              "sha": [
                "a753014b"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "bremen-summary-3",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "強盜不敢再來，動物們住下來",
            "老貓的眼睛會發亮",
            "屋裡一片漆黑"
          ],
          "answer": 0,
          "why": [
            "這張卡說出最後的結果：動物們有了新的家。",
            "眼睛發亮是中間的小事，沒有說到最後的結果。",
            "漆黑是屋裡的樣子，沒有說發生了什麼事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "強盜不敢再來，動物們住下來",
          "refs": [
            {
              "para": 7,
              "sentences": [
                9,
                10,
                11,
                12
              ],
              "sha": [
                "95c16172",
                "0b3eebe8",
                "25b01781",
                "a753014b"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-live.webp",
            "sprites/summary-eyes.webp",
            "sprites/summary-night.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "strategy",
          "id": "bremen-back",
          "imageIndex": 5
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 7,
              "sentences": [
                0
              ],
              "sha": [
                "4a4863b8"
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
              "para": 7,
              "sentences": [
                1
              ],
              "sha": [
                "30d8c8d2"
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
              "para": 7,
              "sentences": [
                2,
                3
              ],
              "sha": [
                "35ccdc7f",
                "9c4445e2"
              ]
            }
          ],
          "imageIndex": 1
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 7,
              "sentences": [
                4,
                5,
                6,
                7
              ],
              "sha": [
                "feeb720d",
                "75614350",
                "d22b8510",
                "3e962ca8"
              ]
            }
          ],
          "imageIndex": 2,
          "focus": 46.5
        },
        {
          "kind": "act",
          "imageIndex": 2
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 7,
              "sentences": [
                8,
                9,
                10,
                11
              ],
              "sha": [
                "45064062",
                "95c16172",
                "0b3eebe8",
                "25b01781"
              ]
            }
          ],
          "imageIndex": 3
        },
        {
          "kind": "read",
          "refs": [
            {
              "para": 7,
              "sentences": [
                12
              ],
              "sha": [
                "a753014b"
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
          "id": "bremen-back",
          "type": "predict",
          "prompt": "強盜會回來看看嗎？",
          "options": [
            "會",
            "不會",
            "我不確定"
          ],
          "shuffleOptions": true,
          "focus": 50,
          "revealAt": {
            "para": 7,
            "n": 0
          },
          "refs": [
            {
              "para": 7,
              "sentences": [
                0
              ],
              "sha": [
                "4a4863b8"
              ]
            }
          ]
        }
      ],
      "meterRevealAt": {
        "para": 7,
        "n": 4
      }
    },
    {
      "id": "bremen-4",
      "act": 4,
      "title": "回到塑像前",
      "goal": "走回廣場的塑像前",
      "view": "work",
      "stationType": "challenge",
      "assetBase": "assets/situation/115BG6H02/",
      "art": {
        "images": [
          "closing.webp",
          "dusk.webp",
          "dstatue.webp",
          "evening.webp"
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
          3
        ],
        "actStepImages": [
          1,
          2,
          3
        ],
        "resultImage": 3
      },
      "operation": {
        "type": "observe",
        "steps": [
          "back",
          "again"
        ],
        "objects": [
          {
            "action": "back",
            "label": "廣場的塑像",
            "x": 50.5,
            "y": 58,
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
            "action": "again",
            "label": "四個伙伴",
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
          }
        ],
        "prompts": [
          "走回廣場的塑像前",
          "再看一看四個伙伴"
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
            "para": 8,
            "sentences": [
              0,
              1,
              2,
              3,
              4,
              5
            ],
            "sha": [
              "787fdcde",
              "0dcecbe0",
              "7d1a251e",
              "6ae62b15",
              "b3692f71",
              "8abe185e"
            ]
          },
          {
            "para": 9,
            "sentences": [
              0,
              1,
              2,
              3,
              4
            ],
            "sha": [
              "ecdc23eb",
              "675e183e",
              "8d143a27",
              "d9bab13a",
              "1f965b93"
            ]
          },
          {
            "para": 9,
            "sentences": [
              5,
              6,
              7,
              8,
              9,
              10,
              11
            ],
            "sha": [
              "1d7c7e9b",
              "a34d87e6",
              "0a758530",
              "6c9026d6",
              "6fb9610e",
              "82a51840",
              "e13ad487"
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
          "id": "bremen-evidence-4",
          "refs": [
            {
              "para": 8,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "787fdcde",
                "0dcecbe0",
                "7d1a251e",
                "6ae62b15",
                "b3692f71",
                "8abe185e"
              ]
            },
            {
              "para": 9,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "ecdc23eb",
                "675e183e",
                "8d143a27",
                "d9bab13a",
                "1f965b93"
              ]
            },
            {
              "para": 9,
              "sentences": [
                5,
                6,
                7,
                8,
                9,
                10,
                11
              ],
              "sha": [
                "1d7c7e9b",
                "a34d87e6",
                "0a758530",
                "6c9026d6",
                "6fb9610e",
                "82a51840",
                "e13ad487"
              ]
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "bremen-reach",
          "type": "choice",
          "operationType": "chooseCard",
          "stem": "動物們最後走到不來梅了嗎？",
          "options": [
            "沒有，牠們住在小屋裡",
            "有，牠們當了樂師",
            "有，後來又回農場了"
          ],
          "answer": 0,
          "why": [
            "牠們在小屋裡快樂的生活，一直沒有到不來梅。",
            "牠們沒有到不來梅，也沒有在那裡當樂師。",
            "牠們沒有回農場，也沒有到不來梅。"
          ],
          "hints": [
            "第三幕最後，牠們住在哪裡？",
            "不來梅人為什麼要替牠們完成心願？",
            "讀第7段最後一句，再讀第8段第3句。"
          ],
          "explanation": "牠們住在小屋裡，沒有走到不來梅，所以居民做了塑像，完成牠們的心願。",
          "refs": [
            {
              "para": 7,
              "sentences": [
                12
              ],
              "sha": [
                "a753014b"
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
                "7d1a251e",
                "6ae62b15",
                "b3692f71",
                "8abe185e"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "bremen-order",
          "type": "order",
          "operationType": "orderCards",
          "stem": "把動物的故事排一排",
          "options": [
            "驢子離開農場",
            "遇見三個伙伴",
            "歌聲嚇跑強盜",
            "住進小屋"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "why": [
            "農夫不想養牠，驢子就離家了。",
            "牠在路上遇見老狗、老貓和老公雞。",
            "牠們想換一頓飯，卻把強盜嚇跑了。",
            "強盜不敢再來，牠們就住下來。"
          ],
          "hints": [
            "先找誰最早出發，最後住在哪裡。",
            "要先有伙伴，才能一起唱歌。",
            "照離家、結伴、唱歌、住下來的經過排。"
          ],
          "explanation": "驢子離家，遇見三個伙伴，一起唱歌嚇跑強盜，最後住進小屋。",
          "refs": [
            {
              "para": 5,
              "sentences": [
                5
              ],
              "sha": [
                "39af5a21"
              ]
            },
            {
              "para": 6,
              "sentences": [
                1
              ],
              "sha": [
                "54235cf8"
              ]
            },
            {
              "para": 6,
              "sentences": [
                8,
                9,
                10
              ],
              "sha": [
                "da476f71",
                "2a05abc2",
                "b6282e0b"
              ]
            },
            {
              "para": 7,
              "sentences": [
                12
              ],
              "sha": [
                "a753014b"
              ]
            }
          ],
          "shuffleOptions": true
        },
        {
          "id": "bremen-summary-4",
          "type": "summaryCard",
          "operationType": "summaryCard",
          "stem": "這一幕最重要的事是什麼？",
          "options": [
            "居民做塑像，完成動物的心願",
            "傍晚的路燈亮了",
            "故事書合起來了"
          ],
          "answer": 0,
          "why": [
            "這張卡說出不來梅人做了什麼、為了什麼。",
            "路燈是傍晚的風景，沒有說到塑像。",
            "合上書只是一個動作，沒有說到不來梅人做的事。"
          ],
          "hints": [
            "先想這一幕發生的大事。",
            "找說出人物和事件的卡。",
            "只說一樣東西的卡是細節。"
          ],
          "explanation": "居民做塑像，完成動物的心願",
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
                "7d1a251e",
                "6ae62b15",
                "b3692f71",
                "8abe185e"
              ]
            },
            {
              "para": 9,
              "sentences": [
                7
              ],
              "sha": [
                "0a758530"
              ]
            }
          ],
          "shuffleOptions": true,
          "summaryImages": [
            "sprites/summary-wish.webp",
            "sprites/summary-lamp.webp",
            "sprites/summary-closed.webp"
          ]
        }
      ],
      "timeline": [
        {
          "kind": "read",
          "refs": [
            {
              "para": 8,
              "sentences": [
                0,
                1,
                2,
                3,
                4,
                5
              ],
              "sha": [
                "787fdcde",
                "0dcecbe0",
                "7d1a251e",
                "6ae62b15",
                "b3692f71",
                "8abe185e"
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
              "para": 9,
              "sentences": [
                0,
                1,
                2,
                3,
                4
              ],
              "sha": [
                "ecdc23eb",
                "675e183e",
                "8d143a27",
                "d9bab13a",
                "1f965b93"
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
              "para": 9,
              "sentences": [
                5,
                6,
                7,
                8,
                9,
                10,
                11
              ],
              "sha": [
                "1d7c7e9b",
                "a34d87e6",
                "0a758530",
                "6c9026d6",
                "6fb9610e",
                "82a51840",
                "e13ad487"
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
      "meterHideAt": {
        "para": 8,
        "n": 0
      }
    }
  ]
};
