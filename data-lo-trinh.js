/* Dữ liệu Phát âm (12 ngày, 21 âm IPA, 26 chữ cái), Khung nói & Nguồn nghe mở rộng */
const PD = [
  {
    "n": "Bảng chữ cái",
    "abc": 1,
    "am": [],
    "w": [
      [
        "Bonjour !",
        "Xin chào!"
      ],
      [
        "Salut !",
        "Chào!"
      ],
      [
        "Ça va ?",
        "Khoẻ không?"
      ],
      [
        "Oui.",
        "Vâng."
      ],
      [
        "Non.",
        "Không."
      ],
      [
        "Merci.",
        "Cảm ơn."
      ],
      [
        "Au revoir.",
        "Tạm biệt."
      ],
      [
        "À demain !",
        "Hẹn mai gặp!"
      ]
    ]
  },
  {
    "n": "é và è",
    "am": [
      "e",
      "ɛ"
    ],
    "w": [
      [
        "un café",
        "một ly cà phê"
      ],
      [
        "le thé",
        "trà"
      ],
      [
        "la télé",
        "cái ti vi"
      ],
      [
        "le lait",
        "sữa"
      ],
      [
        "une mère",
        "người mẹ"
      ],
      [
        "un père",
        "người cha"
      ],
      [
        "une fenêtre",
        "cửa sổ"
      ],
      [
        "parler",
        "nói"
      ]
    ]
  },
  {
    "n": "o khép và o mở",
    "am": [
      "o",
      "ɔ"
    ],
    "w": [
      [
        "un vélo",
        "xe đạp"
      ],
      [
        "un stylo",
        "cây bút"
      ],
      [
        "l'eau",
        "nước"
      ],
      [
        "beau",
        "đẹp"
      ],
      [
        "un hôtel",
        "khách sạn"
      ],
      [
        "une pomme",
        "quả táo"
      ],
      [
        "une porte",
        "cánh cửa"
      ],
      [
        "alors",
        "vậy thì"
      ]
    ]
  },
  {
    "n": "u và ou",
    "am": [
      "y",
      "u"
    ],
    "w": [
      [
        "tu",
        "bạn"
      ],
      [
        "vous",
        "anh chị, các bạn"
      ],
      [
        "une rue",
        "con đường"
      ],
      [
        "une roue",
        "bánh xe"
      ],
      [
        "du sucre",
        "đường"
      ],
      [
        "la musique",
        "âm nhạc"
      ],
      [
        "tout",
        "tất cả"
      ],
      [
        "Salut, tu vas où ?",
        "Chào, bạn đi đâu đấy?"
      ]
    ]
  },
  {
    "n": "eu, œu và e ngắn",
    "am": [
      "ø",
      "œ",
      "ə"
    ],
    "w": [
      [
        "deux",
        "hai"
      ],
      [
        "un peu",
        "một chút"
      ],
      [
        "bleu",
        "xanh dương"
      ],
      [
        "une sœur",
        "chị, em gái"
      ],
      [
        "neuf heures",
        "chín giờ"
      ],
      [
        "le",
        "cái (giống đực)"
      ],
      [
        "je veux",
        "mình muốn"
      ],
      [
        "un petit peu",
        "một chút xíu"
      ]
    ]
  },
  {
    "n": "Ôn nguyên âm, chữ cuối câm",
    "am": [
      "Chữ cuối thường câm",
      "Có e ở sau thì phụ âm đọc ra"
    ],
    "p": [
      "y",
      "u",
      "ø",
      "e",
      "Có e ở sau thì phụ âm đọc ra"
    ],
    "w": [
      [
        "petit",
        "nhỏ (giống đực)"
      ],
      [
        "petite",
        "nhỏ (giống cái)"
      ],
      [
        "grand",
        "to (giống đực)"
      ],
      [
        "grande",
        "to (giống cái)"
      ],
      [
        "français",
        "người Pháp (nam)"
      ],
      [
        "française",
        "người Pháp (nữ)"
      ],
      [
        "Vous parlez français ?",
        "Anh chị nói tiếng Pháp không?"
      ],
      [
        "Il est tard.",
        "Muộn rồi."
      ]
    ]
  },
  {
    "n": "an và on",
    "am": [
      "ɑ̃",
      "ɔ̃"
    ],
    "w": [
      [
        "un enfant",
        "một đứa trẻ"
      ],
      [
        "la France",
        "nước Pháp"
      ],
      [
        "enchanté",
        "hân hạnh"
      ],
      [
        "les vacances",
        "kỳ nghỉ"
      ],
      [
        "non",
        "không"
      ],
      [
        "une maison",
        "ngôi nhà"
      ],
      [
        "bonsoir",
        "chào buổi tối"
      ],
      [
        "On mange ?",
        "Mình ăn nhé?"
      ]
    ]
  },
  {
    "n": "in, rồi cả ba âm mũi",
    "am": [
      "ɛ̃"
    ],
    "p": [
      "ɑ̃",
      "ɔ̃",
      "ɛ̃"
    ],
    "w": [
      [
        "le pain",
        "bánh mì"
      ],
      [
        "le matin",
        "buổi sáng"
      ],
      [
        "demain",
        "ngày mai"
      ],
      [
        "vingt",
        "hai mươi"
      ],
      [
        "la main",
        "bàn tay"
      ],
      [
        "un vin",
        "rượu vang"
      ],
      [
        "mon cousin",
        "anh em họ của mình"
      ],
      [
        "un bon vin blanc",
        "một ly vang trắng ngon"
      ]
    ]
  },
  {
    "n": "r và g",
    "am": [
      "ʁ",
      "ɡ"
    ],
    "w": [
      [
        "merci",
        "cảm ơn"
      ],
      [
        "rouge",
        "màu đỏ"
      ],
      [
        "au revoir",
        "tạm biệt"
      ],
      [
        "la gare",
        "nhà ga"
      ],
      [
        "un garçon",
        "cậu bé"
      ],
      [
        "une guitare",
        "đàn ghi-ta"
      ],
      [
        "à gauche",
        "bên trái"
      ],
      [
        "Je regarde un film.",
        "Mình xem phim."
      ]
    ]
  },
  {
    "n": "ch, j và p",
    "am": [
      "ʃ",
      "ʒ",
      "p"
    ],
    "w": [
      [
        "un chat",
        "con mèo"
      ],
      [
        "une chaise",
        "cái ghế"
      ],
      [
        "je cherche",
        "mình tìm"
      ],
      [
        "un jour",
        "một ngày"
      ],
      [
        "je mange",
        "mình ăn"
      ],
      [
        "un père",
        "người cha"
      ],
      [
        "petit",
        "nhỏ"
      ],
      [
        "Je parle français.",
        "Mình nói tiếng Pháp."
      ]
    ]
  },
  {
    "n": "oi, ill, ui và phụ âm cuối",
    "am": [
      "wa, j, ɥi",
      "Phụ âm cuối phải bật ra"
    ],
    "w": [
      [
        "trois",
        "ba"
      ],
      [
        "moi",
        "mình, tôi"
      ],
      [
        "une fille",
        "cô bé"
      ],
      [
        "une famille",
        "gia đình"
      ],
      [
        "le travail",
        "công việc"
      ],
      [
        "huit",
        "tám"
      ],
      [
        "je suis",
        "mình là"
      ],
      [
        "un sac et une table",
        "một cái túi và một cái bàn"
      ]
    ]
  },
  {
    "n": "Nối âm, ôn cả chặng",
    "am": [
      "Nối âm (liaison)"
    ],
    "p": [
      "y",
      "ø",
      "ɑ̃",
      "ɔ̃",
      "ɛ̃",
      "ʁ",
      "ʒ",
      "p",
      "wa, j, ɥi"
    ],
    "w": [
      [
        "les amis",
        "những người bạn"
      ],
      [
        "deux ans",
        "hai năm"
      ],
      [
        "un étudiant",
        "một sinh viên"
      ],
      [
        "vous êtes",
        "anh chị là"
      ],
      [
        "nous avons",
        "chúng mình có"
      ],
      [
        "C'est un ami.",
        "Đây là một người bạn."
      ],
      [
        "Les enfants sont ici.",
        "Bọn trẻ ở đây."
      ],
      [
        "Vous avez un hôtel ici ?",
        "Anh chị có khách sạn ở đây à?"
      ]
    ]
  }
];

const SOUNDS = [
  {
    "g": "Âm gần giống tiếng Việt",
    "l": [
      {
        "i": "e",
        "s": "é, er, ez",
        "how": "Như “ê” tiếng Việt, môi kéo sang hai bên và giữ yên.",
        "slip": "Hay mở miệng thành “e”, hoặc lướt sang “ây”.",
        "ex": [
          "un café",
          "parler",
          "enchanté"
        ],
        "p": [
          [
            "les",
            "lait"
          ],
          [
            "thé",
            "taie"
          ],
          [
            "pré",
            "près"
          ]
        ]
      },
      {
        "i": "ɛ",
        "s": "è, ê, ai, e trước hai phụ âm",
        "how": "Như “e” tiếng Việt, miệng mở rộng hơn âm trên.",
        "slip": "Hay khép miệng thành “ê”: mère không phải “mêr”.",
        "ex": [
          "une mère",
          "merci",
          "une fenêtre"
        ],
        "p": [
          [
            "lait",
            "les"
          ],
          [
            "près",
            "pré"
          ]
        ]
      },
      {
        "i": "o",
        "s": "ô, au, eau, o cuối từ",
        "how": "Như “ô” tiếng Việt, môi tròn, chu mạnh và giữ nguyên.",
        "slip": "Hay lướt sang “âu”.",
        "ex": [
          "un vélo",
          "beau",
          "à gauche"
        ],
        "p": [
          [
            "paume",
            "pomme"
          ],
          [
            "saule",
            "sol"
          ],
          [
            "haute",
            "hotte"
          ]
        ]
      },
      {
        "i": "ɔ",
        "s": "o trước phụ âm đọc ra",
        "how": "Như “o” tiếng Việt, miệng mở rộng hơn âm trên.",
        "slip": "Hay quên phụ âm đứng sau: pomme phải nghe được m.",
        "ex": [
          "une pomme",
          "une porte",
          "alors"
        ],
        "p": [
          [
            "pomme",
            "paume"
          ],
          [
            "sol",
            "saule"
          ]
        ]
      },
      {
        "i": "ə",
        "s": "e không dấu: le, je, de",
        "how": "Gần “ơ” tiếng Việt nhưng ngắn, môi hơi tròn. Nói nhanh thì âm này hay biến mất.",
        "slip": "Hay đọc thành “e” hoặc “ê”: le nghe ra les là đổi từ số ít sang số nhiều.",
        "ex": [
          "le",
          "je",
          "un petit café"
        ],
        "p": [
          [
            "le",
            "les"
          ],
          [
            "ce",
            "ces"
          ],
          [
            "de",
            "des"
          ]
        ]
      },
      {
        "i": "wa, j, ɥi",
        "s": "oi; ill, ail, y; ui",
        "how": "oi đọc như “oa” đi nhanh. ill, ail và y khép bằng một tiếng “i” lướt. ui bắt đầu bằng u của tiếng Pháp, môi chu, rồi trượt sang i.",
        "slip": "Hay đọc oi theo mặt chữ, và đọc ui mà không chu môi.",
        "ex": [
          "au revoir",
          "une fille",
          "le travail",
          "huit"
        ],
        "p": [
          [
            "lui",
            "Louis"
          ],
          [
            "fille",
            "fil"
          ],
          [
            "trois",
            "très"
          ]
        ]
      }
    ]
  },
  {
    "g": "Âm tiếng Việt không có hoặc dễ nhầm",
    "l": [
      {
        "i": "y",
        "s": "u, û",
        "how": "Giữ lưỡi như khi nói “i”, rồi chu môi tròn lại như thổi nến. Lưỡi không lùi về sau.",
        "slip": "Hay thành “uy” hoặc “u”.",
        "ex": [
          "tu",
          "une rue",
          "salut"
        ],
        "p": [
          [
            "tu",
            "tout"
          ],
          [
            "rue",
            "roue"
          ],
          [
            "vu",
            "vous"
          ],
          [
            "pull",
            "poule"
          ],
          [
            "dessus",
            "dessous"
          ]
        ]
      },
      {
        "i": "u",
        "s": "ou",
        "how": "Giống “u” trong tiếng Việt, môi chu mạnh hơn và giữ nguyên, không lướt sang âm khác.",
        "slip": "Trước r hay bị thành “ua”: jour không phải “giua”.",
        "ex": [
          "vous",
          "bonjour",
          "une rue ou une roue"
        ],
        "p": [
          [
            "fou",
            "faux"
          ],
          [
            "loup",
            "lot"
          ],
          [
            "boue",
            "beau"
          ]
        ]
      },
      {
        "i": "ø",
        "s": "eu, œu (âm tiết mở)",
        "how": "Giữ lưỡi như khi nói “ê”, rồi chu môi tròn.",
        "slip": "Hay thành “ơ”, tức là quên chu môi.",
        "ex": [
          "deux",
          "un peu",
          "bleu"
        ],
        "p": [
          [
            "deux",
            "des"
          ],
          [
            "peu",
            "pou"
          ],
          [
            "feu",
            "fée"
          ]
        ]
      },
      {
        "i": "œ",
        "s": "eu, œu (trước phụ âm đọc ra)",
        "how": "Giữ lưỡi như khi nói “e”, môi tròn nhẹ, miệng mở hơn âm trên.",
        "slip": "Hay thành “ơ”.",
        "ex": [
          "une sœur",
          "neuf",
          "un professeur"
        ],
        "p": [
          [
            "peur",
            "père"
          ],
          [
            "sœur",
            "sourd"
          ],
          [
            "heure",
            "air"
          ]
        ]
      },
      {
        "i": "ʁ",
        "s": "r",
        "how": "Đầu lưỡi nằm yên sau răng dưới. Hơi cọ nhẹ ở cuối họng, gần chỗ bạn nói “kh” hoặc “g” trong “ga”.",
        "slip": "Hay rung đầu lưỡi như “r” miền Nam, hoặc bỏ mất ở cuối từ.",
        "ex": [
          "merci",
          "rouge",
          "au revoir"
        ],
        "p": [
          [
            "rue",
            "lu"
          ],
          [
            "rouge",
            "bouge"
          ],
          [
            "pire",
            "pile"
          ]
        ]
      },
      {
        "i": "ɑ̃",
        "s": "an, am, en, em",
        "how": "Mở miệng như “a” lùi về sau, cho hơi ra cả mũi. Đừng khép miệng thành “ng”.",
        "slip": "Hay thành “ăng” hoặc “oong”.",
        "ex": [
          "enchanté",
          "la France",
          "un enfant"
        ],
        "p": [
          [
            "vent",
            "vin"
          ],
          [
            "cent",
            "son"
          ],
          [
            "banc",
            "bon"
          ]
        ]
      },
      {
        "i": "ɔ̃",
        "s": "on, om",
        "how": "Chu môi như “ô”, cho hơi ra mũi, miệng không khép lại.",
        "slip": "Hay thành “ông” và ngậm môi ở cuối.",
        "ex": [
          "bonjour",
          "un nom",
          "non"
        ],
        "p": [
          [
            "bon",
            "bain"
          ],
          [
            "blond",
            "blanc"
          ],
          [
            "mon",
            "main"
          ]
        ]
      },
      {
        "i": "ɛ̃",
        "s": "in, im, ain, ein, ien; un",
        "how": "Mở miệng như “e”, cho hơi ra mũi. Ở Paris, chữ un cũng thường đọc như vậy.",
        "slip": "Hay thành “anh” hoặc “ăng”.",
        "ex": [
          "un vin",
          "vietnamien",
          "vingt"
        ],
        "p": [
          [
            "vin",
            "vent"
          ],
          [
            "bain",
            "banc"
          ],
          [
            "pain",
            "pont"
          ]
        ]
      },
      {
        "i": "ʒ",
        "s": "j, g trước e, i, y",
        "how": "Chu môi, lưỡi cong gần vòm miệng, cổ họng rung.",
        "slip": "Hay thành “d” hoặc “gi” kiểu miền Bắc, tức là /z/.",
        "ex": [
          "je",
          "rouge",
          "un jour"
        ],
        "p": [
          [
            "joue",
            "chou"
          ],
          [
            "cage",
            "cache"
          ]
        ]
      },
      {
        "i": "ʃ",
        "s": "ch",
        "how": "Như “s” cong lưỡi trong “sông” miền Nam, môi chu ra, cổ họng không rung.",
        "slip": "Hay thành “x” hoặc “ch” tiếng Việt.",
        "ex": [
          "chercher",
          "une chaise",
          "un chat"
        ],
        "p": [
          [
            "chat",
            "ça"
          ],
          [
            "chou",
            "sous"
          ],
          [
            "bouche",
            "bouge"
          ]
        ]
      },
      {
        "i": "ɡ",
        "s": "g trước a, o, u; gu",
        "how": "Như “k” nhưng cổ họng rung. Hơi bị chặn hẳn rồi bật ra.",
        "slip": "“g” tiếng Việt xì hơi, không chặn lại.",
        "ex": [
          "un garçon",
          "grand",
          "à gauche"
        ],
        "p": [
          [
            "gare",
            "car"
          ],
          [
            "goût",
            "cou"
          ]
        ]
      },
      {
        "i": "p",
        "s": "p ở đầu từ",
        "how": "Ngậm hai môi rồi bật ra, cổ họng không rung.",
        "slip": "Hay thành “b”: père nghe như bère.",
        "ex": [
          "un père",
          "parler",
          "petit"
        ],
        "p": [
          [
            "pain",
            "bain"
          ],
          [
            "poire",
            "boire"
          ],
          [
            "port",
            "bord"
          ]
        ]
      }
    ]
  },
  {
    "g": "Bốn luật đọc nên biết ngay",
    "l": [
      {
        "i": "",
        "s": "Chữ cuối thường câm",
        "how": "Phần lớn chữ d, p, s, t, x, z ở cuối từ không đọc. Chữ c, f, l, r thì thường đọc, trừ đuôi -er của động từ.",
        "ex": [
          "petit",
          "vous",
          "sac",
          "neuf"
        ]
      },
      {
        "i": "",
        "s": "Có e ở sau thì phụ âm đọc ra",
        "how": "Chữ e cuối từ thường câm, nhưng làm phụ âm trước nó đọc rõ. Đây là cách nghe ra giống cái.",
        "ex": [
          "petit",
          "petite",
          "français",
          "française"
        ],
        "p": [
          [
            "petit",
            "petite"
          ],
          [
            "français",
            "française"
          ],
          [
            "grand",
            "grande"
          ]
        ]
      },
      {
        "i": "",
        "s": "Phụ âm cuối phải bật ra",
        "how": "Tiếng Việt nuốt âm cuối, tiếng Pháp thì không. Nói “table” phải nghe được bl, nói “sac” phải nghe được k.",
        "ex": [
          "un sac",
          "une table",
          "une adresse"
        ]
      },
      {
        "i": "",
        "s": "Nối âm (liaison)",
        "how": "Chữ cuối đang câm sẽ đọc ra khi từ sau mở đầu bằng nguyên âm hoặc h câm. s và x nối thành /z/, d nối thành /t/.",
        "ex": [
          "vous êtes",
          "les amis",
          "deux ans",
          "un étudiant"
        ]
      }
    ]
  }
];

const ABC = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
const ABCI = ["a","be","se","de","ə","ɛf","ʒe","aʃ","i","ʒi","ka","ɛl","ɛm","ɛn","o","pe","ky","ɛʁ","ɛs","te","y","ve","dubləve","iks","iɡʁɛk","zɛd"];

const FRAMES = {
  "FICHE": [
    "Phiếu cá nhân",
    "Đi theo thứ tự của một tờ khai: tên, từ đâu tới, ở đâu, làm gì. Mỗi ô một câu ngắn, xong ô này sang ô kia.",
    "Tên → Từ đâu → Ở đâu → Làm gì",
    [
      [
        "Je m'appelle",
        "Mình tên là"
      ],
      [
        "Je viens de",
        "Mình đến từ"
      ],
      [
        "J'habite à",
        "Mình ở"
      ]
    ]
  ],
  "REL": [
    "Trả lời, thêm, hỏi lại",
    "Trả lời thẳng, thêm một chi tiết nhỏ, rồi trả câu hỏi về cho người kia. Người Pháp chờ câu hỏi lại này.",
    "Trả lời → Thêm một chi tiết → Et vous ?",
    [
      [
        "Et vous ?",
        "Còn anh chị?"
      ],
      [
        "Et toi ?",
        "Còn bạn?"
      ]
    ]
  ],
  "GPR": [
    "Thích gì, nhất là gì, vì sao",
    "Nói sở thích chung, chọn một thứ cụ thể, rồi cho một lý do.",
    "J'aime → surtout → parce que",
    [
      [
        "J'aime surtout",
        "Mình thích nhất là"
      ],
      [
        "parce que c'est",
        "vì nó"
      ]
    ]
  ],
  "MAIS": [
    "Hai mặt với mais",
    "Nói thứ mình thích, lật sang thứ mình không thích. Hai câu ngắn nối bằng mais là đã dài hơn.",
    "J'aime → mais → je n'aime pas",
    [
      [
        "mais",
        "nhưng"
      ],
      [
        "je n'aime pas",
        "mình không thích"
      ]
    ]
  ],
  "POLI": [
    "Khung lịch sự",
    "Gặp người lạ, mở bằng bonjour và khép bằng merci. Ở phần đóng vai của DELF A1, phép lịch sự có điểm riêng.",
    "Bonjour → Mình cần gì → S'il vous plaît → Merci, au revoir",
    [
      [
        "Bonjour, madame.",
        "Chào bà."
      ],
      [
        "s'il vous plaît",
        "làm ơn"
      ],
      [
        "Merci, au revoir.",
        "Cảm ơn, tạm biệt."
      ]
    ]
  ],
  "MOT": [
    "Từ khoá thành câu hỏi",
    "Nhìn một từ, chọn từ để hỏi hợp với nó, hỏi, rồi đáp lại câu trả lời bằng một tiếng ngắn. Phần hai của DELF A1 làm đúng như vậy.",
    "Từ khoá → Từ để hỏi → Hỏi → D'accord !",
    [
      [
        "Qu'est-ce que",
        "Cái gì"
      ],
      [
        "Où",
        "Ở đâu"
      ],
      [
        "Ah, d'accord !",
        "À, ra vậy!"
      ]
    ]
  ],
  "PRES": [
    "Giới thiệu người khác",
    "Chỉ người đó, nói tên, tuổi hoặc nghề, rồi một điều người đó thích. Nhớ đổi je thành il hoặc elle.",
    "C'est → Il est, elle est → Il a, elle a → Il aime, elle aime",
    [
      [
        "Voici",
        "Đây là"
      ],
      [
        "Il a quinze ans.",
        "Em ấy mười lăm tuổi."
      ]
    ]
  ],
  "LISTE": [
    "Đếm rồi kể ba thứ",
    "Mở bằng il y a, kể đúng ba thứ, thứ cuối nối bằng et. Thứ ba nên kèm một tính từ.",
    "Il y a → một, hai → et ba",
    [
      [
        "Il y a",
        "Có"
      ],
      [
        "et",
        "và"
      ],
      [
        "aussi",
        "cũng"
      ]
    ]
  ],
  "TEMPS": [
    "Kể theo thứ tự",
    "Xếp việc theo thứ tự xảy ra, mỗi việc một câu. Ba chữ nối là đủ để người nghe không bị lạc.",
    "D'abord → ensuite → enfin",
    [
      [
        "d'abord",
        "đầu tiên"
      ],
      [
        "ensuite",
        "sau đó"
      ],
      [
        "enfin",
        "cuối cùng"
      ]
    ]
  ],
  "APPEL": [
    "Mở, hỏi, khép",
    "Giữa bạn bè: chào, hỏi thăm một câu, nói chuyện chính, hẹn gặp lại.",
    "Salut → Ça va ? → Chuyện chính → À bientôt",
    [
      [
        "Ça va ?",
        "Khoẻ không?"
      ],
      [
        "À samedi !",
        "Hẹn thứ Bảy!"
      ]
    ]
  ]
};

const KIND = {"me":"Về mình","ask":"Đặt câu hỏi","role":"Đóng vai"};

const SOURCES = [
  {
    "n": "Road to A1, NLF Academy (YouTube)",
    "u": "https://www.youtube.com/playlist?list=PL8zlR8aXkW8E2RNQbZvLdprSzhvgBfmax",
    "d": "Khoá 156 video từ số 0 tới A1. Mấy phần đầu giảng bằng tiếng Anh, càng về sau thầy càng nói nhiều tiếng Pháp.",
    "b": "Lộ trình đã chọn sẵn từng đoạn cho từng ngày. Bấm vào việc trong ngày là mở đúng phút cần xem."
  },
  {
    "n": "Première classe, TV5MONDE",
    "u": "https://apprendre.tv5monde.com/fr/exercices/premiere-classe",
    "d": "Hơn 500 bài miễn phí cho người mới, học qua video ngắn. Lộ trình gọi tên từng bài trong đó.",
    "b": "Dùng từ tuần 11. Trang có giao diện tiếng Việt."
  },
  {
    "n": "Français facile A1, RFI",
    "u": "https://francaisfacile.rfi.fr/fr/exercices/a1/",
    "d": "Bài nghe ngắn: tin tức, ngữ pháp và loạt kịch nhỏ về một toà nhà. Nhiều bài chỉ dài khoảng 1 phút.",
    "b": "Dùng ở tuần 21–22 để luyện tai trước thi, hoặc nghe thêm từ tuần 15."
  },
  {
    "n": "Mauril, Radio-Canada",
    "u": "https://mauril.ca/",
    "d": "Học qua chương trình truyền hình, giọng Canada. Có ứng dụng và bản web, miễn phí.",
    "b": "Để làm quen một giọng khác, nghe thêm khi rảnh."
  },
  {
    "n": "Đề nói mẫu DELF A1",
    "u": "https://www.fef.education/fileadmin/files/Ressources/Ressources_DELF/Exemples_d_Examen/DELF_A1/A1_TP/delf-dalf-a1-tp-examinateur-sujet-demo_exemple1.pdf",
    "d": "Bản dành cho giám khảo, có danh sách câu hỏi hay gặp và các tình huống đóng vai.",
    "b": "Dùng ở tuần 21–22."
  }
];
