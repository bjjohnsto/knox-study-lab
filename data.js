/* ==========================================================================
   KNOX'S 6TH GRADE STUDY LAB  —  STUDY CONTENT

   THIS IS THE ONLY FILE YOU EVER NEED TO EDIT.
   To add new material, paste a new block into the STUDY_ITEMS list below.
   Everything else (index.html, style.css, app.js) can be left alone.

   Three kinds of study item are supported:
     type: "vocab"      -> words, meanings, fill-in-the-blank sentences
     type: "sequence"   -> a list that must be memorized IN ORDER
     type: "categorize" -> things that must be sorted INTO GROUPS
   ========================================================================== */


/* Bump this whenever you change this file. It shows in the footer of the site,
   so you can tell at a glance whether your upload actually went live. */
const BUILD = "Dec 13 \u2014 build 75";


/* --- The seven class tabs. You probably never need to change these. ------ */
const SUBJECTS = [
  { id: "bible",      name: "Bible" },
  { id: "literature", name: "Literature" },
  { id: "ela",        name: "ELA" },
  { id: "science",    name: "Science" },
  { id: "history",    name: "History" },
  { id: "grammar",    name: "Grammar" },
  { id: "math",       name: "Math" }
];


/* ==========================================================================
   STUDY ITEMS  —  add new material at the BOTTOM of this list.
   ========================================================================== */
/* ---------- This week's homework sheet -------------------------------------
   Replace this whole block each week. Subject rows become one entry per day;
   "optional" is the gray-italic only-if-not-finished-in-class kind, "test" is
   the red kind. ----------------------------------------------------------- */
const HOMEWORK = {
  "asOf": "2026-12-12",
  "label": "Week of Dec 14 – Dec 18",
  "tests": [
    {
      "date": "2026-12-15",
      "text": "Science Test: Chapter 8"
    },
    {
      "date": "2026-12-16",
      "text": "Bible Quiz: John 15:10–11, word for word"
    },
    {
      "date": "2026-12-17",
      "text": "Spelling Test: List 7"
    }
  ],
  "soon": [
    {
      "date": "2026-12-14",
      "text": "Literature reading log due"
    },
    {
      "date": "2026-12-15",
      "text": "A Father's Promise project due"
    },
    {
      "date": "2026-12-18",
      "text": "6th grade Christmas party · early release 1:50, no aftercare"
    },
    {
      "date": "2026-12-18",
      "text": "Bible, Literature, History, Math: not posted yet"
    },
    {
      "date": "2026-12-21",
      "text": "Christmas break Dec 21 – Jan 3 · classes resume Jan 4"
    }
  ],
  "days": [
    {
      "date": "2026-12-14",
      "tasks": [
        {
          "cls": "Literature",
          "teacher": "Mrs. Vowels · C206",
          "subject": "literature",
          "text": "DUE: Reading log",
          "test": true
        },
        {
          "cls": "Science",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "science",
          "text": "Blooket review for Tuesday's Ch. 8 test"
        },
        {
          "cls": "Spelling",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "ela",
          "text": "Study List 7 (test Thu)"
        },
        {
          "cls": "Bible",
          "teacher": "Mrs. Vowels · C206",
          "subject": "bible",
          "text": "Study John 15:10–11 (quiz Wed)"
        }
      ]
    },
    {
      "date": "2026-12-15",
      "tasks": [
        {
          "cls": "Science",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "science",
          "text": "TEST: Chapter 8",
          "test": true
        },
        {
          "cls": "Literature",
          "teacher": "Mrs. Vowels · C206",
          "subject": "literature",
          "text": "DUE: A Father's Promise project",
          "test": true
        },
        {
          "cls": "ELA",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "ela",
          "text": "Analytical Grammar Ch. 5: finish the evens not finished in class (no test this chapter)"
        },
        {
          "cls": "Spelling",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "ela",
          "text": "Study List 7 (test Thu)"
        },
        {
          "cls": "Bible",
          "teacher": "Mrs. Vowels · C206",
          "subject": "bible",
          "text": "Study John 15:10–11 for Wednesday quiz"
        }
      ]
    },
    {
      "date": "2026-12-16",
      "tasks": [
        {
          "cls": "Bible",
          "teacher": "Mrs. Vowels · C206",
          "subject": "bible",
          "text": "QUIZ: John 15:10–11",
          "test": true
        },
        {
          "cls": "Science",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "science",
          "text": "Famous Inventors Project"
        },
        {
          "cls": "ELA",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "ela",
          "text": "Analytical Grammar Ch. 5: finish the evens"
        },
        {
          "cls": "Spelling",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "ela",
          "text": "Study List 7 for Thursday test"
        }
      ]
    },
    {
      "date": "2026-12-17",
      "tasks": [
        {
          "cls": "Spelling",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "ela",
          "text": "TEST: List 7",
          "test": true
        },
        {
          "cls": "Science",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "science",
          "text": "Famous Inventors Project"
        },
        {
          "cls": "ELA",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "ela",
          "text": "Analytical Grammar Ch. 5: finish the evens"
        }
      ]
    },
    {
      "date": "2026-12-18",
      "tasks": [
        {
          "cls": "Science",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "science",
          "text": "No homework"
        },
        {
          "cls": "ELA",
          "teacher": "Mrs. Servizzi · C208",
          "subject": "ela",
          "text": "Christmas party · early release 1:50, no aftercare"
        }
      ]
    }
  ]
};

const STUDY_ITEMS = [
  {
    "id": "lit-furthest-back-vocab",
    "subject": "literature",
    "title": "My Furthest-Back Person Vocab",
    "added": "2026-08-29",
    "quiz": "2026-09-02",
    "note": "Lesson 2 word list, Unit 1 Workshop One. Definitions from the teacher.",
    "type": "vocab",
    "words": [
      {
        "word": "acutely",
        "meaning": "Sharply, intensely, or severely."
      },
      {
        "word": "cacophony",
        "meaning": "A harsh, loud, or discordant mixture of sounds."
      },
      {
        "word": "compulsion",
        "meaning": "A strong, irresistible impulse or urge to act."
      },
      {
        "word": "cumulative",
        "meaning": "Increasing or growing by successive additions over time."
      },
      {
        "word": "exotic",
        "meaning": "Strikingly unusual, colorful, or originating from a distant foreign land."
      },
      {
        "word": "hybrid",
        "meaning": "Combining two different species, origins, or elements."
      },
      {
        "word": "predominantly",
        "meaning": "Mainly, mostly, or for the most part."
      },
      {
        "word": "projected",
        "meaning": "Planned, estimated, or proposed for the future."
      },
      {
        "word": "revered",
        "meaning": "Deeply respected, honored, or admired."
      },
      {
        "word": "staccato",
        "meaning": "Short, sharp, clear, and detached (referring to sounds or speech)."
      },
      {
        "word": "wizened",
        "meaning": "Wrinkled, shriveled, or withered from age."
      }
    ]
  },
  {
    "id": "bible-john-15-3",
    "subject": "bible",
    "title": "John 15:3 verse quiz",
    "added": "2026-08-31",
    "quiz": "2026-09-04",
    "note": "Word for word, ESV. Test Friday.",
    "type": "verse",
    "reference": "John 15:3",
    "version": "ESV",
    "text": "Already you are clean because of the word that I have spoken to you.",
    "assess": "quiz"
  },
  {
    "id": "bible-unit-1",
    "subject": "bible",
    "title": "Bible Unit 1",
    "added": "2026-08-31",
    "quiz": "2026-09-03",
    "note": "Worldview definitions and the worldview diagram. Test Thursday.",
    "type": "vocab",
    "words": [
      {
        "word": "Basic Beliefs",
        "meaning": "Ideas people believe."
      },
      {
        "word": "Assumptions",
        "meaning": "Ideas people believe without analyzing them and without proof."
      },
      {
        "word": "Creation",
        "meaning": "The act of God to make the heavens and the earth in six days."
      },
      {
        "word": "Big Story",
        "meaning": "Where the world came from, why the world is the way it is, and where the world is going."
      },
      {
        "word": "Dualism",
        "meaning": "Believing there are two gods to be worshiped."
      },
      {
        "word": "Redemption",
        "meaning": "God restores sinners to Himself."
      }
    ],
    "extras": [
      {
        "prompt": "Name the three parts of a worldview, in order from the center out.",
        "answer": "1. Big Story   2. Basic Beliefs   3. Actions"
      },
      {
        "prompt": "What three questions does the Big Story answer?",
        "answer": "Where the world came from, why the world is the way it is, and where the world is going."
      },
      {
        "prompt": "Explain how the three parts of a worldview produce each other.",
        "answer": "The Big Story explains God's authority and why man was created. Out of the Big Story come our basic beliefs. Out of our beliefs come our actions — what we believe becomes what we do."
      }
    ]
  },
  {
    "id": "bible-ot-prophets-order",
    "subject": "bible",
    "title": "Old Testament Books — Isaiah to Malachi",
    "added": "2026-09-01",
    "quiz": "2026-09-08",
    "note": "17 books, in order. The test gives a word bank and blank lines, so all that matters is the order.",
    "type": "sequence",
    "groups": [
      {
        "name": "Major Prophets",
        "partOne": true,
        "books": [
          "Isaiah",
          "Jeremiah",
          "Lamentations",
          "Ezekiel",
          "Daniel"
        ]
      },
      {
        "name": "Minor Prophets",
        "partOne": true,
        "books": [
          "Hosea",
          "Joel",
          "Amos",
          "Obadiah",
          "Jonah",
          "Micah",
          "Nahum",
          "Habakkuk",
          "Zephaniah",
          "Haggai",
          "Zechariah",
          "Malachi"
        ]
      }
    ],
    "lines": [
      [
        "Isaiah",
        "Jeremiah",
        "Lamentations",
        "Ezekiel",
        "Daniel"
      ],
      [
        "Hosea",
        "Joel",
        "Amos",
        "Obadiah",
        "Jonah"
      ],
      [
        "Micah",
        "Nahum",
        "Habakkuk",
        "Zephaniah"
      ],
      [
        "Haggai",
        "Zechariah",
        "Malachi"
      ]
    ],
    "assess": "quiz"
  },
  {
    "id": "hist-ch2-test",
    "subject": "history",
    "title": "Chapter 2 History Test",
    "added": "2026-09-03",
    "quiz": "2026-09-04",
    "note": "Short on time? Match Day, then Her 25. That is about seven minutes.",
    "type": "bundle",
    "words": [
      {
        "word": "Silt",
        "meaning": "The fertile soil left behind by rivers after they flood."
      },
      {
        "word": "Irrigation",
        "meaning": "A way of supplying water to land or crops.",
        "key": true
      },
      {
        "word": "Mesopotamia",
        "meaning": "The region between the Tigris and Euphrates Rivers, often called the 'land between the rivers.'"
      },
      {
        "word": "Sumer",
        "meaning": "An ancient civilization in southern Mesopotamia known for developing some of the world's earliest cities."
      },
      {
        "word": "Surplus",
        "meaning": "More of something than is needed; extra food or goods that can be stored or traded."
      },
      {
        "word": "City-State",
        "meaning": "A city and the surrounding land and villages that it controlled.",
        "key": true
      },
      {
        "word": "Ur",
        "meaning": "A city in ancient Mesopotamia that became an important center of trade and religion."
      },
      {
        "word": "Social Class",
        "meaning": "A group of people in a society who have a similar level of wealth, power, or status."
      },
      {
        "word": "Barter",
        "meaning": "The process of exchanging goods or services without using money."
      },
      {
        "word": "Scribes",
        "meaning": "People in ancient societies who were trained to read and write and kept records."
      },
      {
        "word": "astrology",
        "meaning": "Studying the movements and position of the sun, moon, stars, and planets in the belief that they influence people's lives."
      },
      {
        "word": "twelve-month calendar",
        "meaning": "Developed by using the cycles of the moon."
      },
      {
        "word": "seeder plow",
        "meaning": "Allowed farmers to drop seeds down a funnel on the center of the plow."
      },
      {
        "word": "cylinder seal",
        "meaning": "Used to sign documents and record information."
      },
      {
        "word": "Astronomy",
        "meaning": "The study of stars, planets, and other objects in space."
      },
      {
        "word": "60-minute hour",
        "meaning": "Came from the development of a number system based on a certain number."
      },
      {
        "word": "Cuneiform",
        "meaning": "Improved record keeping that made literature possible — the wedge-shaped writing the Sumerians developed on clay tablets.",
        "key": true
      },
      {
        "word": "zero",
        "meaning": "The Mesopotamians were the first people to recognize the concept of this numeral."
      },
      {
        "word": "barley-corn",
        "meaning": "The smallest unit of weight."
      },
      {
        "word": "wheel",
        "meaning": "Invention that improved transportation and pottery making.",
        "key": true
      },
      {
        "word": "Epic",
        "meaning": "A long poem that tells the story of a hero.",
        "key": true
      },
      {
        "word": "Phalanx",
        "meaning": "A military formation in which soldiers stood close together in rows, usually holding shields and spears."
      },
      {
        "word": "Empire",
        "meaning": "A large group of lands and peoples ruled by one government or leader."
      },
      {
        "word": "Sargon I",
        "meaning": "Emperor of the Akkadian Empire; the first ruler to unite the city-states of Mesopotamia into one empire.",
        "key": true
      },
      {
        "word": "Babylon",
        "meaning": "An important ancient city in Mesopotamia that became the center of the Babylonian Empire."
      },
      {
        "word": "Hammurabi",
        "meaning": "King of the Amorites and a military leader; collected and organized 282 laws.",
        "key": true
      },
      {
        "word": "Nebuchadnezzar II",
        "meaning": "Received God's judgment and became like a beast of the field. He also threw Shadrach, Meshach, and Abednego into the fiery furnace.",
        "key": true
      },
      {
        "word": "artisan",
        "meaning": "Skilled craftsman.",
        "key": true
      },
      {
        "word": "polytheism",
        "meaning": "The worship of many gods.",
        "key": true
      },
      {
        "word": "Akkadian Empire",
        "meaning": "The first empire; led by Sargon I.",
        "key": true
      },
      {
        "word": "Assyrian Empire",
        "meaning": "Turned away from evil ways after Jonah preached repentance, and received God's mercy.",
        "key": true
      },
      {
        "word": "Babylonian Empire",
        "meaning": "Amorite civilization with Babylon as its capital, a city established by Nimrod, Noah's great-grandson.",
        "key": true
      }
    ],
    "extras": [
      {
        "prompt": "Why did the Sumerians build levees?",
        "answer": "To help control the destruction of floods."
      },
      {
        "prompt": "What did the people rely on the priests for?",
        "answer": "To gain the favor of the gods."
      },
      {
        "prompt": "Why were scribes important?",
        "answer": "They kept records for merchants, the temple, and the government."
      },
      {
        "prompt": "List 3 differences between Mesopotamian religious beliefs and Biblical truth.",
        "answer": "1. Mesopotamians practiced polytheism; the Bible teaches there is only one God. 2. Mesopotamians had statues of their gods; the Bible says not to make any idols. 3. Mesopotamians felt priests connected them to their gods; the Bible tells us Jesus is the one true way to God."
      },
      {
        "prompt": "What is the difference between astrology and astronomy?",
        "answer": "Astronomy is the scientific study of the stars and heavenly objects. Astrology is studying the sun, moon, stars, and planets in the belief that they influence people's lives. One is science, one is superstition."
      },
      {
        "prompt": "Which Mesopotamian number system gave us the 60-minute hour?",
        "answer": "A number system based on sixty. That is also where the 60-second minute and the 360-degree circle come from."
      },
      {
        "prompt": "What were epics written about?",
        "answer": "Sumerian gods and military victories. The Epic of Gilgamesh is the best known."
      },
      {
        "prompt": "Who is Utnapishtim and why does he matter?",
        "answer": "In the Epic of Gilgamesh he tells how he built a ship and gathered his family aboard. It is a flood account, but the historically accurate account of the Flood was revealed by God to Moses."
      }
    ],
    "questions": [
      {
        "kind": "tf",
        "prompt": "Sumerian schools were called tablet houses and were attached to the temple.",
        "answer": true,
        "why": "Students were usually boys from wealthy families, training to become scribes."
      },
      {
        "kind": "tf",
        "prompt": "Only men were ever allowed to learn to read and write in Mesopotamia.",
        "answer": false,
        "why": "Women born of royalty were allowed to learn to read and write. Some held administrative positions, conducted business, and owned property."
      },
      {
        "kind": "tf",
        "prompt": "Mesopotamian religion rejected the one true God and practiced polytheism.",
        "answer": true,
        "why": "They worshiped thousands of gods."
      },
      {
        "kind": "tf",
        "prompt": "The temple was the center of religion but had nothing to do with government.",
        "answer": false,
        "why": "The temple was both the center of religion and the seat of the Sumerian government."
      },
      {
        "kind": "tf",
        "prompt": "Each Sumerian king served as the chief lawmaker and judge.",
        "answer": true,
        "why": "He also directed the building of new canals, temples, and roads."
      },
      {
        "kind": "tf",
        "prompt": "Astrology is the scientific study of stars and heavenly bodies.",
        "answer": false,
        "why": "That is astronomy. Astrology is interpreting human events by the position of the stars — and the stars do not determine what happens. God does."
      },
      {
        "kind": "tf",
        "prompt": "The Mesopotamians divided the year into four seasons.",
        "answer": false,
        "why": "Two seasons: summer and winter. Their twelve-month calendar came from the cycles of the moon."
      },
      {
        "kind": "tf",
        "prompt": "Cuneiform comes from the Latin words for \"wedge-shaped.\"",
        "answer": true,
        "why": "Early writing used picture symbols, which were gradually replaced by wedge-shaped characters."
      },
      {
        "kind": "tf",
        "prompt": "A cylinder seal was rolled across a clay tablet and its envelope for security.",
        "answer": true,
        "why": "It meant the information inside could not be changed. The dried tablet was then stored in the temple."
      },
      {
        "kind": "tf",
        "prompt": "The Sumerians were the first people to recognize the concept of zero.",
        "answer": true,
        "why": "They were also first to give a number a place value."
      },
      {
        "kind": "mc",
        "prompt": "The temple that stood in the center of Ur was called a ___.",
        "options": [
          "ziggurat",
          "phalanx",
          "cylinder seal",
          "tablet house"
        ],
        "answer": "ziggurat",
        "why": "It was originally built by a king named Ur-Nammu, to honor the moon god."
      },
      {
        "kind": "mc",
        "prompt": "The moon god worshiped at Ur was named ___.",
        "options": [
          "Nanna",
          "Enlil",
          "Inanna",
          "Marduk"
        ],
        "answer": "Nanna",
        "why": "Ur-Nammu built the ziggurat at Ur to honor him."
      },
      {
        "kind": "mc",
        "prompt": "The Mesopotamian number system was based on the number ___.",
        "options": [
          "60",
          "10",
          "12",
          "100"
        ],
        "answer": "60",
        "why": "That is where our 60-minute hour, 60-second minute, and 360-degree circle come from."
      },
      {
        "kind": "mc",
        "prompt": "Sumerians made their clothing from wool or ___.",
        "options": [
          "flax",
          "cotton",
          "silk",
          "leather"
        ],
        "answer": "flax",
        "why": "Men wore skirt-like garments or robes. Both men and women wore jewelry — bracelets, necklaces, and earrings."
      },
      {
        "kind": "mc",
        "prompt": "People were taught that only ___ could intercede directly with the gods.",
        "options": [
          "priests",
          "kings",
          "scribes",
          "soldiers"
        ],
        "answer": "priests",
        "why": "That belief is what made priests so powerful in Mesopotamia."
      },
      {
        "kind": "mc",
        "prompt": "At first, who chose a military leader to defend the city-state?",
        "options": [
          "the priest",
          "the king",
          "the scribes",
          "the people"
        ],
        "answer": "the priest",
        "why": "When the fighting ended the leader was expected to return to normal life. Some held on to power and became rulers instead."
      },
      {
        "kind": "mc",
        "prompt": "Sumerians believed that a ___ selected the king.",
        "options": [
          "god",
          "priest",
          "council",
          "army"
        ],
        "answer": "god",
        "why": "The priest then acknowledged the king as the god's choice to rule the city-state."
      },
      {
        "kind": "mc",
        "prompt": "In Ur, a lawbreaker often had to pay ___ as punishment.",
        "options": [
          "fines",
          "taxes",
          "labor",
          "livestock"
        ],
        "answer": "fines",
        "why": "If a man cut off another man's foot or nose, he paid the injured man a certain amount of silver."
      },
      {
        "kind": "mc",
        "prompt": "Archaeologists often identify an ancient building by reading its ___.",
        "options": [
          "stamped bricks",
          "cylinder seals",
          "clay envelopes",
          "wall paintings"
        ],
        "answer": "stamped bricks",
        "why": "A brick can tell the type of building, the name of the city, which god was worshiped, and who was king."
      },
      {
        "kind": "mc",
        "prompt": "Which of these did the Sumerians NOT develop?",
        "options": [
          "the compass",
          "the plow",
          "the potter's wheel",
          "the sail"
        ],
        "answer": "the compass",
        "why": "Their advances included the plow, the wheel, irrigation, the potter's wheel, and the sail."
      },
      {
        "kind": "mc",
        "prompt": "The Sumerian word for barley was ___, and its symbol could stand for that sound in any word.",
        "options": [
          "she",
          "er",
          "ku",
          "ur"
        ],
        "answer": "she",
        "why": "In she-er-ku, the word for fig cake, the barley symbol represented the first syllable."
      },
      {
        "kind": "mc",
        "prompt": "Besides Sumerian, cuneiform was used to write Akkadian, Hittite, and ___.",
        "options": [
          "Urartian",
          "Egyptian",
          "Hebrew",
          "Greek"
        ],
        "answer": "Urartian",
        "why": "Different peoples all used the cuneiform script to record information."
      },
      {
        "kind": "mc",
        "prompt": "Mesopotamian advances in medicine included making a list of symptoms with ___.",
        "options": [
          "a diagnosis for each",
          "a prayer for each",
          "a fine for each",
          "a god for each"
        ],
        "answer": "a diagnosis for each",
        "why": "One of several sciences they studied, alongside astronomy and mathematics."
      },
      {
        "kind": "mc",
        "prompt": "Legal records were required for business transactions, contracts, marriages, adoptions, and ___.",
        "options": [
          "wills",
          "festivals",
          "harvests",
          "battles"
        ],
        "answer": "wills",
        "why": "Archaeologists have found many of Sumer's records still in their clay envelopes, filed in the temples."
      },
      {
        "kind": "multi",
        "prompt": "Which of these were Sumerian advances or inventions?",
        "options": [
          "The plow",
          "The wheel",
          "Irrigation",
          "The potter's wheel",
          "The sail",
          "Gunpowder"
        ],
        "answers": [
          "The plow",
          "The wheel",
          "Irrigation",
          "The potter's wheel",
          "The sail"
        ],
        "why": "Everything but gunpowder. All five shaped daily life in Sumer."
      },
      {
        "kind": "multi",
        "prompt": "What can a stamped brick tell archaeologists?",
        "options": [
          "The type of building",
          "The name of the city",
          "Which god was worshiped",
          "Who was king",
          "How many people lived there"
        ],
        "answers": [
          "The type of building",
          "The name of the city",
          "Which god was worshiped",
          "Who was king"
        ],
        "why": "Ur-Nammu's brick named his lady Inanna, himself as king of Ur, and the temple he built."
      },
      {
        "kind": "multi",
        "prompt": "Which were true of Mesopotamian women?",
        "options": [
          "Those born of royalty could learn to read and write",
          "Some held administrative positions",
          "They conducted business",
          "They owned property",
          "They were forbidden to wear jewelry"
        ],
        "answers": [
          "Those born of royalty could learn to read and write",
          "Some held administrative positions",
          "They conducted business",
          "They owned property"
        ],
        "why": "Both men and women wore jewelry — bracelets, necklaces, and earrings."
      },
      {
        "kind": "multi",
        "prompt": "What did scribes keep records for?",
        "options": [
          "Merchants",
          "The temple",
          "The government",
          "The army only"
        ],
        "answers": [
          "Merchants",
          "The temple",
          "The government"
        ],
        "why": "From those careful records we have learned much about Sumerian life."
      },
      {
        "kind": "multi",
        "prompt": "Which numbers or measures did the Mesopotamian base-60 system give us?",
        "options": [
          "The 60-minute hour",
          "The 60-second minute",
          "The 360-degree circle",
          "The 100-year century"
        ],
        "answers": [
          "The 60-minute hour",
          "The 60-second minute",
          "The 360-degree circle"
        ],
        "why": "They also used geometry to measure fields and build temples."
      },
      {
        "kind": "correct",
        "prompt": "Music was unimportant to religious rituals and daily work.",
        "underlined": "unimportant",
        "answer": false,
        "correction": "important",
        "options": [
          "important",
          "forbidden",
          "rare",
          "optional"
        ],
        "why": "Page 40: music WAS important to religious rituals and daily work. People sang to the gods and to the kings."
      },
      {
        "kind": "correct",
        "prompt": "Utnapishtim tells how he built a ship and gathered aboard his family in the Epic of Gilgamesh.",
        "underlined": "Gilgamesh",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "He also gathered the craftsmen who helped him and the animals of the field."
      },
      {
        "kind": "correct",
        "prompt": "The historically accurate account of the Flood was revealed to Moses by God.",
        "underlined": "Moses",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "God ensured the Flood was recorded accurately in Genesis 6–8, which Moses wrote."
      },
      {
        "kind": "correct",
        "prompt": "Mesopotamians made beautiful things with the stone they had.",
        "underlined": "stone",
        "answer": false,
        "correction": "materials",
        "options": [
          "materials",
          "gold",
          "clay",
          "bricks"
        ],
        "why": "Page 41: they did NOT have the natural resource of stone, so no large stone sculptures. They made beautiful things with the materials they DID have — gold, lapis lazuli, painted clay."
      },
      {
        "kind": "correct",
        "prompt": "Buildings were constructed of wood.",
        "underlined": "wood",
        "answer": false,
        "correction": "bricks made of mud",
        "options": [
          "bricks made of mud",
          "stone blocks",
          "reeds",
          "limestone"
        ],
        "why": "Page 41: wood was in short supply and stone was not available, so they built with mud bricks."
      },
      {
        "kind": "correct",
        "prompt": "Mesopotamians developed the arch and column.",
        "underlined": "column",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "They were also some of the first people to use domes. Found in temples and wealthy homes."
      },
      {
        "kind": "correct",
        "prompt": "If an enemy attacked, everyone moved inside the turrets.",
        "underlined": "turrets",
        "answer": false,
        "correction": "walls",
        "options": [
          "walls",
          "temples",
          "palaces",
          "gates"
        ],
        "why": "Page 41: the thick city WALLS had turrets and gates. When an enemy attacked everyone moved inside the walls for protection."
      },
      {
        "kind": "correct",
        "prompt": "Houses varied according to the social status of the owner.",
        "underlined": "social status",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Kings lived in palaces, wealthy families in two-story houses with courtyards, middle-class families in smaller one-story houses."
      },
      {
        "kind": "correct",
        "prompt": "Men wore skirt-like garments or robes pinned at the left shoulder.",
        "underlined": "left",
        "answer": false,
        "correction": "right",
        "options": [
          "right",
          "left",
          "either",
          "both"
        ],
        "why": "Page 44: MEN pinned at the right shoulder, WOMEN at the left. Easy to flip — worth memorizing."
      },
      {
        "kind": "correct",
        "prompt": "Parents in Sumer taught their children obedience and respect.",
        "underlined": "obedience and respect",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "They believed in strong discipline. A child who disobeyed might be disowned or sold into slavery."
      },
      {
        "kind": "tf",
        "prompt": "Sargon I established the world's first empire.",
        "answer": true,
        "why": "Around 2270 BC he came to power in the city-state of Kish, built Akkad as his capital, and united the city-states."
      },
      {
        "kind": "tf",
        "prompt": "Hammurabi created all the laws in his famous code himself.",
        "answer": false,
        "why": "He did NOT create them. He gathered, organized, and simplified laws that already existed — 282 of them."
      },
      {
        "kind": "tf",
        "prompt": "The Assyrians created the largest empire the world had seen up to that point.",
        "answer": true,
        "why": "By around 750 BC it included the Fertile Crescent, Egypt, and part of Asia Minor."
      },
      {
        "kind": "tf",
        "prompt": "Under Hammurabi's Code, everyone received the same penalty for the same crime.",
        "answer": false,
        "why": "The penalty varied by the social class of the offender. A wealthy man who broke a commoner's bone only paid a fine."
      },
      {
        "kind": "tf",
        "prompt": "The Hittites excelled at producing iron and made the strongest weapons of their time.",
        "answer": true,
        "why": "The Assyrians later learned iron weapon-making from them."
      },
      {
        "kind": "tf",
        "prompt": "The Chaldean Empire lasted more than three hundred years.",
        "answer": false,
        "why": "It did not last even one hundred years. Under Belshazzar the Medes and Persians conquered the Chaldeans."
      },
      {
        "kind": "mc",
        "prompt": "A group of warriors standing close together in a square was called a ___.",
        "options": [
          "phalanx",
          "cavalry",
          "province",
          "citadel"
        ],
        "answer": "phalanx",
        "why": "Sumerian soldiers wore copper helmets and carried rectangular shields."
      },
      {
        "kind": "mc",
        "prompt": "Sargon I made ___ the capital of his empire.",
        "options": [
          "Akkad",
          "Kish",
          "Babylon",
          "Nineveh"
        ],
        "answer": "Akkad",
        "why": "He came to power in Kish, then built Akkad as his capital."
      },
      {
        "kind": "mc",
        "prompt": "Ur is mentioned in Genesis 11:31 as the birthplace of ___.",
        "options": [
          "Abraham",
          "Noah",
          "Nimrod",
          "Moses"
        ],
        "answer": "Abraham",
        "why": "God revealed Himself to Abraham around 2100 BC and called him to leave Ur — and a whole way of life."
      },
      {
        "kind": "mc",
        "prompt": "The Amorites established the Babylonian Empire with its capital at ___.",
        "options": [
          "Babylon",
          "Akkad",
          "Nineveh",
          "Ur"
        ],
        "answer": "Babylon",
        "why": "On the Euphrates River near modern-day Baghdad, Iraq."
      },
      {
        "kind": "mc",
        "prompt": "The Tower of Babel was probably built in or near ___.",
        "options": [
          "Babylon",
          "Nineveh",
          "Ur",
          "Kish"
        ],
        "answer": "Babylon",
        "why": "Nimrod, the great-grandson of Noah, established a kingdom that included Babylon (Gen. 10:10)."
      },
      {
        "kind": "mc",
        "prompt": "Hammurabi had his code engraved on ___ placed throughout the kingdom.",
        "options": [
          "stone pillars",
          "clay tablets",
          "city gates",
          "temple walls"
        ],
        "answer": "stone pillars",
        "why": "So that everyone would know the law."
      },
      {
        "kind": "mc",
        "prompt": "The Hittites were descendants of Heth, the grandson of ___.",
        "options": [
          "Ham",
          "Shem",
          "Japheth",
          "Noah"
        ],
        "answer": "Ham",
        "why": "Heth was the grandson of Ham and great-grandson of Noah (Gen. 10:15)."
      },
      {
        "kind": "mc",
        "prompt": "The peninsula between the Black Sea and the Mediterranean, now Turkey, is ___.",
        "options": [
          "Asia Minor",
          "the Fertile Crescent",
          "Mesopotamia",
          "Media"
        ],
        "answer": "Asia Minor",
        "why": "The Hittites began settling there about 2000 BC."
      },
      {
        "kind": "mc",
        "prompt": "The capital of the Assyrian Empire, built earlier by Nimrod, was ___.",
        "options": [
          "Nineveh",
          "Babylon",
          "Akkad",
          "Ur"
        ],
        "answer": "Nineveh",
        "why": "One of the first libraries was there. God sent Jonah to Nineveh to preach repentance."
      },
      {
        "kind": "mc",
        "prompt": "In 612 BC, who destroyed Nineveh and ended the Assyrian Empire?",
        "options": [
          "The Chaldeans and Medes",
          "The Hittites",
          "The Amorites",
          "The Persians"
        ],
        "answer": "The Chaldeans and Medes",
        "why": "Babylon then became the capital of the Chaldean Empire, also called the New Babylonian Empire."
      },
      {
        "kind": "mc",
        "prompt": "The Hanging Gardens of Babylon were probably built by Nebuchadnezzar for ___.",
        "options": [
          "his wife",
          "his father",
          "the god Merodach",
          "Daniel"
        ],
        "answer": "his wife",
        "why": "She missed the plants of her mountain homeland. The gardens were one of the wonders of the ancient world."
      },
      {
        "kind": "mc",
        "prompt": "BC stands for \"before Christ\" and is written ___ the year.",
        "options": [
          "after",
          "before",
          "above",
          "either way"
        ],
        "answer": "after",
        "why": "AD stands for anno Domini, \"in the year of the Lord,\" and goes BEFORE the year."
      },
      {
        "kind": "mc",
        "prompt": "Circa, abbreviated ca. or c., is Latin for ___.",
        "options": [
          "around",
          "before",
          "after",
          "century"
        ],
        "answer": "around",
        "why": "It goes before a date when the exact year is not known with certainty."
      },
      {
        "kind": "mc",
        "prompt": "Modern-day ___ contains much of what was ancient Mesopotamia.",
        "options": [
          "Iraq",
          "Iran",
          "Turkey",
          "Syria"
        ],
        "answer": "Iraq",
        "why": "It sits in the Middle East at the head of the Persian Gulf."
      },
      {
        "kind": "multi",
        "prompt": "Which did the Akkadians borrow from the Sumerians?",
        "options": [
          "Cuneiform writing",
          "Farming techniques",
          "Religion",
          "Iron weapons"
        ],
        "answers": [
          "Cuneiform writing",
          "Farming techniques",
          "Religion"
        ],
        "why": "Iron came later, from the Hittites."
      },
      {
        "kind": "multi",
        "prompt": "Which were true of the Assyrian military?",
        "options": [
          "Foot soldiers",
          "Spearmen",
          "Archers",
          "A cavalry",
          "War chariots"
        ],
        "answers": [
          "Foot soldiers",
          "Spearmen",
          "Archers",
          "A cavalry",
          "War chariots"
        ],
        "why": "All five. They also tunneled under city walls and used battering rams on gates."
      },
      {
        "kind": "multi",
        "prompt": "How is Hammurabi's Code DIFFERENT from the Mosaic law?",
        "options": [
          "The Mosaic law has large sections on how to worship God",
          "The Mosaic law forbids special treatment for the wealthy",
          "The Mosaic law is God-centered",
          "Hammurabi's Code was longer"
        ],
        "answers": [
          "The Mosaic law has large sections on how to worship God",
          "The Mosaic law forbids special treatment for the wealthy",
          "The Mosaic law is God-centered"
        ],
        "why": "In the Mosaic law, crime is a sin against God, not just a wrong to another person. That concern with the heart sets God's law apart."
      },
      {
        "kind": "tf",
        "key": true,
        "prompt": "The Sumerian farmers produced a food surplus, which made job specialization possible.",
        "answer": true,
        "why": "A surplus meant not everyone had to farm, so people could specialize in other trades."
      },
      {
        "kind": "tf",
        "key": true,
        "prompt": "The ziggurat was a type of altar in a Sumerian house.",
        "answer": false,
        "why": "The ziggurat was the TEMPLE. It stood in the center of the city."
      },
      {
        "kind": "tf",
        "key": true,
        "prompt": "The Bible tells us that civilizations existed before the Flood.",
        "answer": true,
        "why": "Her answer key says True."
      },
      {
        "kind": "tf",
        "key": true,
        "prompt": "According to Hammurabi's Code, a crime is a sin against God.",
        "answer": false,
        "why": "There are no religious sections in Hammurabi's Code. That is the Mosaic law — crime as sin against God."
      },
      {
        "kind": "mc",
        "key": true,
        "prompt": "The Fertile Crescent was a curved area from the Mediterranean Sea to the ___ Gulf.",
        "options": [
          "Persian",
          "Arabian",
          "Red",
          "Black"
        ],
        "answer": "Persian",
        "why": "Fill-in-the-blank on the test — he has to write it."
      },
      {
        "kind": "mc",
        "key": true,
        "prompt": "The Tigris and the Euphrates provided fertile ___ for farming.",
        "options": [
          "soil",
          "silt",
          "clay",
          "sand"
        ],
        "answer": "soil",
        "why": "Her answer is \"soil.\" Fill-in-the-blank on the test."
      },
      {
        "kind": "mc",
        "key": true,
        "prompt": "Three of the Sumerian architectural features were domes, columns, and ___.",
        "options": [
          "arches",
          "turrets",
          "pillars",
          "gates"
        ],
        "answer": "arches",
        "why": "Domes, columns, and arches."
      },
      {
        "kind": "mc",
        "key": true,
        "prompt": "Asia Minor is a peninsula between the Mediterranean Sea and the ___ Sea.",
        "options": [
          "Black",
          "Red",
          "Caspian",
          "Aegean"
        ],
        "answer": "Black",
        "why": "That peninsula is modern-day Turkey."
      }
    ],
    "drills": [
      "match",
      "keyonly",
      "corronly",
      "extras"
    ],
    "rival": "Sumer City",
    "matchLength": 8
  },
  {
    "id": "sci-ch2-test",
    "subject": "science",
    "title": "Science Chapter 2 Test",
    "added": "2026-09-01",
    "quiz": "2026-09-09",
    "note": "Test Wednesday. Mark ALL that apply is the section he lost both points on last chapter.",
    "type": "bundle",
    "words": [
      {
        "word": "Rock cycle",
        "meaning": "The process of rocks changing from one type into another."
      },
      {
        "word": "Mass movement",
        "meaning": "Erosion caused by gravity, such as soil creep, mudflow, rockslide, or avalanche."
      },
      {
        "word": "Weathering",
        "meaning": "The process of breaking down rocks."
      },
      {
        "word": "Glacier",
        "meaning": "Unmelted snow that has been compacted into ice, heavy enough to slide downhill."
      },
      {
        "word": "Gravity",
        "meaning": "The primary force behind erosion."
      },
      {
        "word": "Abrasion",
        "meaning": "Mechanical weathering that happens when rocks rub against each other, caused by water or wind."
      },
      {
        "word": "Mechanical weathering",
        "meaning": "Breaking rocks into smaller pieces, changing only their size and shape."
      },
      {
        "word": "Chemical weathering",
        "meaning": "Weathering that changes rock into a different substance."
      },
      {
        "word": "Soil horizons",
        "meaning": "The layers soil is made of: O, A (topsoil), B (subsoil), C, and R (bedrock)."
      },
      {
        "word": "Humus",
        "meaning": "Decayed organic material in soil."
      },
      {
        "word": "Sand",
        "meaning": "The largest kind of soil particle, 0.06 mm to 2 mm, rough and quick-draining."
      },
      {
        "word": "Sediment",
        "meaning": "The small particles of rock and mineral that weathering produces."
      },
      {
        "word": "Texture",
        "meaning": "The amount of each kind of particle — sand, silt, and clay — in a soil sample."
      },
      {
        "word": "Delta",
        "meaning": "An area of sediment deposited at the mouth of a river."
      },
      {
        "word": "Deflation",
        "meaning": "When wind blows, picks up loose sediment, and carries it away."
      },
      {
        "word": "Deposition",
        "meaning": "When wind, water, or ice drops sediment and rocks in a new location."
      },
      {
        "word": "Load",
        "meaning": "The sediment that a stream carries."
      },
      {
        "word": "Moraine",
        "meaning": "A pile of soil and rock that a glacier deposits as it melts."
      },
      {
        "word": "Erosion",
        "meaning": "When weathered material moves from one location to another."
      }
    ],
    "extras": [
      {
        "prompt": "What is the difference between weathering and erosion?",
        "answer": "Weathering breaks rocks down. Erosion moves the broken-down material from one place to another. They often happen together but are not the same."
      },
      {
        "prompt": "What is the difference between mechanical and chemical weathering?",
        "answer": "Mechanical weathering changes only the size and shape of a rock. Chemical weathering changes the rock into a different substance."
      },
      {
        "prompt": "Name the types of mechanical weathering.",
        "answer": "Frost wedging, frost heaving, pressure release, exfoliation, abrasion, plants and animals, and catastrophic events like fires and floods."
      },
      {
        "prompt": "Name the examples of chemical weathering.",
        "answer": "Oxidation (rust), carbonic acid dissolving limestone, acid rain, and lichens and mosses secreting mild acids."
      },
      {
        "prompt": "List the three soil particles from largest to smallest.",
        "answer": "Sand, then silt, then clay. It takes about 100,000 clay particles to equal one sand particle."
      },
      {
        "prompt": "What are the three types of rock, and how does each form?",
        "answer": "Sedimentary forms when sediment and the remains of tiny living things settle and harden. Igneous forms when magma cools, below or above the surface. Metamorphic forms below the crust from great heat and pressure."
      },
      {
        "prompt": "What causes acid rain?",
        "answer": "Burning fossil fuels releases sulfur dioxide, which combines with water in the atmosphere to make sulfuric acid. That falls as acid rain and weathers rock much faster than carbonic acid alone."
      },
      {
        "prompt": "How do speleothems form?",
        "answer": "Acidic water seeps into limestone and dissolves calcite. As the water drips, the dissolved calcite is deposited, building stalactites, stalagmites, columns, and drip curtains."
      },
      {
        "prompt": "What is a moraine and what causes it?",
        "answer": "A pile of soil and rock, sometimes hundreds of meters deep. A glacier picks up material as it slides downhill, then deposits it in piles as it melts."
      },
      {
        "prompt": "What are the advantages and disadvantages of sediment deposition?",
        "answer": "Advantage: deposited sediment makes farmland rich, like floodplains and deltas. Disadvantage: it fills stream channels and shipping lanes, and floods can deposit sediment in homes and buildings."
      }
    ],
    "questions": [
      {
        "kind": "tf",
        "prompt": "Weathering breaks down rocks, and erosion moves the broken pieces.",
        "answer": true,
        "why": "That is exactly the difference between the two."
      },
      {
        "kind": "tf",
        "prompt": "Chemical weathering changes only the size and shape of a rock.",
        "answer": false,
        "why": "That describes mechanical weathering. Chemical weathering turns the rock into a different substance."
      },
      {
        "kind": "tf",
        "prompt": "Stalactites grow upward from the floor of a cavern.",
        "answer": false,
        "why": "Stalactites hang from the ceiling like stone icicles. Stalagmites grow up from the floor."
      },
      {
        "kind": "tf",
        "prompt": "Clay is the smallest of the three kinds of soil particle.",
        "answer": true,
        "why": "It takes about 100,000 clay particles to make one sand particle."
      },
      {
        "kind": "tf",
        "prompt": "Gravity is the primary force behind erosion.",
        "answer": true,
        "why": "Water, wind, and ice are agents of erosion, but gravity is the force behind it."
      },
      {
        "kind": "tf",
        "prompt": "Sand particles are smaller than silt particles.",
        "answer": false,
        "why": "Sand is the largest particle, then silt, then clay."
      },
      {
        "kind": "tf",
        "prompt": "Loam is an especially fertile soil.",
        "answer": true,
        "why": "Equal parts sand and silt with about half as much clay. All three sets of properties combine."
      },
      {
        "kind": "tf",
        "prompt": "A glacier that melts faster than new snow falls is called a receding glacier.",
        "answer": true,
        "why": "One that melts completely often leaves a U-shaped valley behind."
      },
      {
        "kind": "mc",
        "prompt": "Mechanical weathering that happens when rocks rub against each other is called ___.",
        "options": [
          "abrasion",
          "plucking",
          "deflation",
          "exfoliation"
        ],
        "answer": "abrasion",
        "why": "Caused by water rolling rocks along a streambed, or by wind carrying sand against them."
      },
      {
        "kind": "mc",
        "prompt": "Water freezing in a crack and forcing the rock apart is called ___.",
        "options": [
          "frost wedging",
          "frost heaving",
          "pressure release",
          "oxidation"
        ],
        "answer": "frost wedging",
        "why": "Water expands as it freezes and acts like a wedge. Frost heaving is when it pushes a rock up out of the ground."
      },
      {
        "kind": "mc",
        "prompt": "Sheets of rock peeling away like the layers of an onion is called ___.",
        "options": [
          "exfoliation",
          "abrasion",
          "plucking",
          "deposition"
        ],
        "answer": "exfoliation",
        "why": "It results from pressure release cracking the rock."
      },
      {
        "kind": "mc",
        "prompt": "When oxygen in the air combines with iron, ___ forms.",
        "options": [
          "iron oxide",
          "carbonic acid",
          "sulfuric acid",
          "humus"
        ],
        "answer": "iron oxide",
        "why": "Iron oxide is rust. This is the most familiar example of oxidation."
      },
      {
        "kind": "mc",
        "prompt": "The weak acid that forms when carbon dioxide dissolves in water is ___.",
        "options": [
          "carbonic acid",
          "sulfuric acid",
          "iron oxide",
          "acid rain"
        ],
        "answer": "carbonic acid",
        "why": "Over long periods it dissolves limestone — that is what wears away old gravestones and carves caverns."
      },
      {
        "kind": "mc",
        "prompt": "Scientists who study soil are called ___.",
        "options": [
          "pedologists",
          "geologists",
          "spelunkers",
          "seismologists"
        ],
        "answer": "pedologists",
        "why": "Spelunkers explore caves. Geologists study rocks generally."
      },
      {
        "kind": "mc",
        "prompt": "The top layer of soil, made of leaf litter and humus, is the ___.",
        "options": [
          "O horizon",
          "A horizon",
          "B horizon",
          "R horizon"
        ],
        "answer": "O horizon",
        "why": "Then A (topsoil), B (subsoil), C, and R (bedrock) underneath."
      },
      {
        "kind": "mc",
        "prompt": "Rock that a glacier has ground into fine powder is called ___.",
        "options": [
          "rock flour",
          "moraine",
          "silt",
          "regolith"
        ],
        "answer": "rock flour",
        "why": "Moraines are often made of rock flour plus huge unbroken rocks."
      },
      {
        "kind": "mc",
        "prompt": "When a glacier pulls a piece of bedrock loose and carries it along, the process is ___.",
        "options": [
          "plucking",
          "abrasion",
          "deflation",
          "deposition"
        ],
        "answer": "plucking",
        "why": "It happens where there are weaknesses in the bedrock."
      },
      {
        "kind": "mc",
        "prompt": "Wind picking up loose sediment and carrying it away is called ___.",
        "options": [
          "deflation",
          "deposition",
          "abrasion",
          "exfoliation"
        ],
        "answer": "deflation",
        "why": "Wind cannot move large particles the way water can, but a strong wind can carry tons of sediment."
      },
      {
        "kind": "mc",
        "prompt": "An area of sediment at the mouth of a river is a ___.",
        "options": [
          "delta",
          "floodplain",
          "moraine",
          "sandbar"
        ],
        "answer": "delta",
        "why": "Named for the triangular Greek letter. A floodplain is an area that commonly floods."
      },
      {
        "kind": "mc",
        "prompt": "Sediment that a stream carries but does not dissolve is its ___.",
        "options": [
          "suspended load",
          "dissolved load",
          "moraine",
          "texture"
        ],
        "answer": "suspended load",
        "why": "Minerals that do dissolve are the dissolved load. Together they make up the stream's load."
      },
      {
        "kind": "mc",
        "prompt": "The slow downhill movement of soil that makes fences and trees lean is ___.",
        "options": [
          "soil creep",
          "mudflow",
          "rockslide",
          "avalanche"
        ],
        "answer": "soil creep",
        "why": "It is one of the slowest mass movements. A mudflow is one of the fastest."
      },
      {
        "kind": "mc",
        "prompt": "A stone icicle hanging from a cave ceiling is a ___.",
        "options": [
          "stalactite",
          "stalagmite",
          "column",
          "drip curtain"
        ],
        "answer": "stalactite",
        "why": "Stalactites hold tight to the ceiling. Stalagmites might reach the ceiling one day."
      },
      {
        "kind": "mc",
        "prompt": "When a stalactite and a stalagmite grow together they form a ___.",
        "options": [
          "column",
          "drip curtain",
          "speleothem",
          "moraine"
        ],
        "answer": "column",
        "why": "All cave formations are speleothems; a column is that specific one."
      },
      {
        "kind": "mc",
        "prompt": "Soil that is equal parts sand and silt with about half as much clay is called ___.",
        "options": [
          "loam",
          "humus",
          "silt loam",
          "regolith"
        ],
        "answer": "loam",
        "why": "The properties of all three particles combine, making it especially fertile."
      },
      {
        "kind": "multi",
        "prompt": "Which of these are types of MECHANICAL weathering?",
        "options": [
          "Frost wedging",
          "Abrasion",
          "Oxidation",
          "Exfoliation",
          "Acid rain",
          "Frost heaving"
        ],
        "answers": [
          "Frost wedging",
          "Abrasion",
          "Exfoliation",
          "Frost heaving"
        ],
        "why": "Oxidation and acid rain change the rock into a new substance, so they are chemical."
      },
      {
        "kind": "multi",
        "prompt": "Which of these are agents of erosion?",
        "options": [
          "Water",
          "Wind",
          "Ice",
          "Sunlight"
        ],
        "answers": [
          "Water",
          "Wind",
          "Ice"
        ],
        "why": "Gravity is the force behind erosion; water, wind, and ice are the agents that carry material."
      },
      {
        "kind": "multi",
        "prompt": "Which of these are mass movements?",
        "options": [
          "Soil creep",
          "Mudflow",
          "Deflation",
          "Rockslide",
          "Avalanche",
          "Earth flow"
        ],
        "answers": [
          "Soil creep",
          "Mudflow",
          "Rockslide",
          "Avalanche",
          "Earth flow"
        ],
        "why": "Deflation is wind erosion, not gravity. Every other one here is gravity pulling material downhill."
      },
      {
        "kind": "multi",
        "prompt": "Which of these are examples of CHEMICAL weathering?",
        "options": [
          "Oxidation",
          "Carbonic acid dissolving limestone",
          "Frost heaving",
          "Acid rain",
          "Lichens secreting acids"
        ],
        "answers": [
          "Oxidation",
          "Carbonic acid dissolving limestone",
          "Acid rain",
          "Lichens secreting acids"
        ],
        "why": "Frost heaving just lifts and cracks the rock, so it is mechanical."
      },
      {
        "kind": "multi",
        "prompt": "Which of these are kinds of soil particle?",
        "options": [
          "Sand",
          "Silt",
          "Clay",
          "Humus"
        ],
        "answers": [
          "Sand",
          "Silt",
          "Clay"
        ],
        "why": "Humus is decayed organic material, not a particle size."
      },
      {
        "kind": "multi",
        "prompt": "Which of these can form caves?",
        "options": [
          "Crashing waves",
          "Wind",
          "Running water",
          "Chemical weathering of limestone"
        ],
        "answers": [
          "Crashing waves",
          "Wind",
          "Running water",
          "Chemical weathering of limestone"
        ],
        "why": "All four. Waves, wind, and water form caves mechanically; limestone caverns form chemically."
      },
      {
        "kind": "multi",
        "prompt": "Which of these are true about deposition?",
        "options": [
          "The heaviest sediment drops first",
          "Deposits often look layered",
          "It builds deltas and floodplains",
          "It only happens in water"
        ],
        "answers": [
          "The heaviest sediment drops first",
          "Deposits often look layered",
          "It builds deltas and floodplains"
        ],
        "why": "Wind and ice deposit sediment too — sand dunes and moraines are both deposits."
      },
      {
        "kind": "mc",
        "prompt": "Which soil layer is made of leaf litter and humus?",
        "options": [
          "O horizon",
          "A horizon",
          "B horizon",
          "C horizon"
        ],
        "answer": "O horizon",
        "why": "The very top layer. Then A (topsoil), B (subsoil), C, and R (bedrock)."
      },
      {
        "kind": "mc",
        "prompt": "Topsoil, where most plants germinate and grow roots, is the ___.",
        "options": [
          "A horizon",
          "O horizon",
          "B horizon",
          "R horizon"
        ],
        "answer": "A horizon",
        "why": "It has a high proportion of humus along with minerals from weathered rock."
      },
      {
        "kind": "mc",
        "prompt": "Subsoil, made mostly of weathered minerals from bedrock, is the ___.",
        "options": [
          "B horizon",
          "A horizon",
          "C horizon",
          "O horizon"
        ],
        "answer": "B horizon",
        "why": "It holds a few nutrients washed down from the humus above."
      },
      {
        "kind": "mc",
        "prompt": "Unweathered parent rock underneath all the horizons is the ___.",
        "options": [
          "R horizon",
          "C horizon",
          "B horizon",
          "O horizon"
        ],
        "answer": "R horizon",
        "why": "Also called bedrock, or regolith. It shapes the texture of all the soil above it."
      },
      {
        "kind": "mc",
        "prompt": "From the surface downward, the soil horizons run in what order?",
        "options": [
          "O, A, B, C, R",
          "A, O, B, R, C",
          "R, C, B, A, O",
          "O, B, A, C, R"
        ],
        "answer": "O, A, B, C, R",
        "why": "Leaf litter, topsoil, subsoil, weathered bedrock fragments, then bedrock. Her Chapter 1 test had a label-the-diagram section — expect this one."
      },
      {
        "kind": "multi",
        "prompt": "Which of these belong to MECHANICAL weathering?",
        "options": [
          "Pressure release",
          "Exfoliation",
          "Tree roots splitting a rock",
          "Rust forming on iron",
          "Acid rain"
        ],
        "answers": [
          "Pressure release",
          "Exfoliation",
          "Tree roots splitting a rock"
        ],
        "why": "Rust is oxidation and acid rain is chemical — both change the rock into a new substance."
      }
    ],
    "sortGroups": [
      {
        "name": "Mechanical weathering",
        "partOne": true,
        "books": [
          "Frost wedging",
          "Frost heaving",
          "Pressure release",
          "Exfoliation",
          "Abrasion",
          "Tree roots splitting a rock",
          "Burrowing animals",
          "Wind blasting sand against rock",
          "A rockslide breaking rock apart"
        ]
      },
      {
        "name": "Chemical weathering",
        "partOne": true,
        "books": [
          "Oxidation",
          "Rust forming on iron",
          "Carbonic acid dissolving limestone",
          "Acid rain",
          "Lichens and mosses secreting acids",
          "Rainwater wearing away a limestone gravestone"
        ]
      }
    ],
    "orderGroups": [
      {
        "name": "Soil horizons, top to bottom",
        "partOne": true,
        "books": [
          "O horizon — leaf litter and humus",
          "A horizon — topsoil",
          "B horizon — subsoil",
          "C horizon — weathered bedrock fragments",
          "R horizon — bedrock"
        ]
      }
    ],
    "lines": [
      [
        "O horizon — leaf litter and humus",
        "A horizon — topsoil",
        "B horizon — subsoil",
        "C horizon — weathered bedrock fragments",
        "R horizon — bedrock"
      ]
    ],
    "drills": [
      "match",
      "meaning",
      "multionly",
      "mixed"
    ],
    "rival": "Granite Rovers"
  },
  {
    "id": "bible-john-15-4",
    "subject": "bible",
    "title": "John 15:4 verse quiz",
    "added": "2026-09-04",
    "quiz": "2026-09-11",
    "note": "Word for word, ESV. Quiz Friday. Study a little every day.",
    "type": "verse",
    "reference": "John 15:4",
    "version": "ESV",
    "text": "Abide in me, and I in you. As the branch cannot bear fruit by itself, unless it abides in the vine, neither can you, unless you abide in me.",
    "assess": "quiz"
  },
  {
    "id": "bible-nt-books",
    "subject": "bible",
    "title": "New Testament Books — In Order",
    "added": "2026-09-04",
    "quiz": "2026-09-14",
    "note": "All 27 books. Expect a word bank and blank lines, like the Old Testament quizzes.",
    "type": "sequence",
    "drills": [
      "chant",
      "recall",
      "bank"
    ],
    "groups": [
      {
        "name": "The Gospels",
        "partOne": true,
        "books": [
          "Matthew",
          "Mark",
          "Luke",
          "John"
        ]
      },
      {
        "name": "History",
        "partOne": true,
        "books": [
          "Acts"
        ]
      },
      {
        "name": "Paul's Letters",
        "partOne": true,
        "books": [
          "Romans",
          "1 Corinthians",
          "2 Corinthians",
          "Galatians",
          "Ephesians",
          "Philippians",
          "Colossians",
          "1 Thessalonians",
          "2 Thessalonians",
          "1 Timothy",
          "2 Timothy",
          "Titus",
          "Philemon"
        ]
      },
      {
        "name": "General Letters",
        "partOne": true,
        "books": [
          "Hebrews",
          "James",
          "1 Peter",
          "2 Peter",
          "1 John",
          "2 John",
          "3 John",
          "Jude"
        ]
      },
      {
        "name": "Prophecy",
        "partOne": true,
        "books": [
          "Revelation"
        ]
      }
    ],
    "lines": [
      [
        "Matthew",
        "Mark",
        "Luke",
        "John",
        "Acts"
      ],
      [
        "Romans",
        "1 Corinthians",
        "2 Corinthians",
        "Galatians"
      ],
      [
        "Ephesians",
        "Philippians",
        "Colossians"
      ],
      [
        "1 Thessalonians",
        "2 Thessalonians",
        "1 Timothy",
        "2 Timothy"
      ],
      [
        "Titus",
        "Philemon",
        "Hebrews",
        "James"
      ],
      [
        "1 Peter",
        "2 Peter",
        "1 John",
        "2 John",
        "3 John"
      ],
      [
        "Jude",
        "Revelation"
      ]
    ],
    "assess": "quiz"
  },
  {
    "id": "ela-spelling-2",
    "subject": "ela",
    "title": "Spelling List 2",
    "added": "2026-09-05",
    "quiz": "2026-09-10",
    "note": "Twenty words, test Thursday. Build it from letters, then spot the right spelling.",
    "type": "bundle",
    "spellWords": [
      "automobile",
      "automotive",
      "circumstances",
      "multilingual",
      "paralegal",
      "paramount",
      "photographer",
      "paramedic",
      "semifinal",
      "televised",
      "television",
      "finalists",
      "tiebreaker",
      "dominating",
      "irretrievable",
      "reverberate",
      "corporate",
      "corporation",
      "expel",
      "repel"
    ],
    "questions": [
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "automobile",
          "automobil",
          "autamobile",
          "automoble"
        ],
        "answer": "automobile",
        "why": "\"automobile\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "automotive",
          "automotiv",
          "autamotive",
          "automotave"
        ],
        "answer": "automotive",
        "why": "\"automotive\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "circumstances",
          "circumstanses",
          "circomstances",
          "circumstansces"
        ],
        "answer": "circumstances",
        "why": "\"circumstances\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "multilingual",
          "multilingal",
          "multilinguel",
          "multalingual"
        ],
        "answer": "multilingual",
        "why": "\"multilingual\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "paralegal",
          "parelegal",
          "paralagal",
          "parralegal"
        ],
        "answer": "paralegal",
        "why": "\"paralegal\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "paramount",
          "paramont",
          "paramaunt",
          "parramount"
        ],
        "answer": "paramount",
        "why": "\"paramount\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "photographer",
          "photographor",
          "fotographer",
          "photografer"
        ],
        "answer": "photographer",
        "why": "\"photographer\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "paramedic",
          "paremedic",
          "paramedec",
          "parramedic"
        ],
        "answer": "paramedic",
        "why": "\"paramedic\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "semifinal",
          "semifinel",
          "semmifinal",
          "semifinial"
        ],
        "answer": "semifinal",
        "why": "\"semifinal\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "televised",
          "televized",
          "telivised",
          "televiced"
        ],
        "answer": "televised",
        "why": "\"televised\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "television",
          "televison",
          "telivision",
          "televission"
        ],
        "answer": "television",
        "why": "\"television\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "finalists",
          "finalests",
          "finilists",
          "finalistes"
        ],
        "answer": "finalists",
        "why": "\"finalists\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "tiebreaker",
          "tiebraker",
          "tybreaker",
          "tiebreacker"
        ],
        "answer": "tiebreaker",
        "why": "\"tiebreaker\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "dominating",
          "dominateing",
          "domanating",
          "dominatting"
        ],
        "answer": "dominating",
        "why": "\"dominating\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "irretrievable",
          "irretreivable",
          "iretrievable",
          "irretrievible"
        ],
        "answer": "irretrievable",
        "why": "\"irretrievable\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "reverberate",
          "reverbarate",
          "revervberate",
          "reverberrate"
        ],
        "answer": "reverberate",
        "why": "\"reverberate\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "corporate",
          "corperate",
          "corporet",
          "coporate"
        ],
        "answer": "corporate",
        "why": "\"corporate\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "corporation",
          "corperation",
          "coporation",
          "corporashion"
        ],
        "answer": "corporation",
        "why": "\"corporation\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "expel",
          "expell",
          "exspel",
          "ecspel"
        ],
        "answer": "expel",
        "why": "\"expel\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "repel",
          "repell",
          "rapel",
          "repelle"
        ],
        "answer": "repel",
        "why": "\"repel\" is the one on her list."
      }
    ],
    "drills": [
      "spell",
      "mconly"
    ]
  },
  {
    "id": "math-unit-1",
    "subject": "math",
    "title": "Math Unit 1 Test",
    "added": "2026-09-05",
    "note": "TEST TOMORROW. Properties, GCF and LCM first — those are the ones costing marks. Then the paper practice test.",
    "type": "bundle",
    "mathTopics": [
      "gcf",
      "lcm",
      "factorcount",
      "largestprime",
      "primefactorcount",
      "nextprime",
      "rounding",
      "placevalue",
      "exponent",
      "squareroot",
      "orderops",
      "orderopsfrac"
    ],
    "mathRound": 10,
    "drills": [
      "mconly",
      "decide",
      "multionly",
      "numpad"
    ],
    "words": [
      {
        "word": "Factor",
        "meaning": "A number that divides into another number evenly, with nothing left over. The factors of 12 are 1, 2, 3, 4, 6, and 12."
      },
      {
        "word": "Multiple",
        "meaning": "The result of multiplying a number by a whole number. Multiples of 4 are 4, 8, 12, 16, and so on — they get bigger, while factors stay small."
      },
      {
        "word": "Prime number",
        "meaning": "A number greater than 1 whose only factors are 1 and itself. 2, 3, 5, 7, 11, 13."
      },
      {
        "word": "Composite number",
        "meaning": "A number greater than 1 that has more than two factors. 4, 6, 8, 9, 10."
      },
      {
        "word": "Greatest common factor (GCF)",
        "meaning": "The largest factor that two numbers share. The GCF of 18 and 24 is 6."
      },
      {
        "word": "Least common multiple (LCM)",
        "meaning": "The smallest multiple that two numbers share. The LCM of 6 and 8 is 24."
      },
      {
        "word": "Prime factorization",
        "meaning": "Writing a number as a multiplication of only prime numbers. 60 = 2 × 2 × 3 × 5."
      },
      {
        "word": "Commutative property",
        "meaning": "Changing the ORDER of the numbers does not change the sum or product. 5 + 4 = 4 + 5."
      },
      {
        "word": "Associative property",
        "meaning": "Changing the GROUPING of the numbers does not change the sum or product. (1 + 9) + 6 = 1 + (9 + 6)."
      },
      {
        "word": "Distributive property",
        "meaning": "Multiply across a sum: 8 × 23 = 8(20) + 8(3). Used to break a hard product into easy ones."
      },
      {
        "word": "Standard form",
        "meaning": "A number written the normal way, with digits: 1,423,715."
      },
      {
        "word": "Expanded form",
        "meaning": "A number written as the sum of each digit's value: 1,000,000 + 400,000 + 20,000 + 3,000 + 700 + 10 + 5."
      },
      {
        "word": "Perfect square",
        "meaning": "A number you get by multiplying a whole number by itself. 1, 4, 9, 16, 25, 36, 49, 64, 81, 100."
      },
      {
        "word": "Exponent",
        "meaning": "Tells how many times to multiply the base by itself. In 2^5, the 5 is the exponent and the value is 32."
      }
    ],
    "quiz": "2026-09-16",
    "questions": [
      {
        "kind": "mc",
        "prompt": "Name the property:   17(4 + 5) = 17(4) + 17(5)",
        "options": [
          "Commutative",
          "Associative",
          "Distributive",
          "Invalid"
        ],
        "answer": "Distributive",
        "why": "Multiplying across the sum inside the brackets."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   (18 · 3) · 7 = 18 · (3 · 7)",
        "options": [
          "Commutative",
          "Associative",
          "Distributive",
          "Invalid"
        ],
        "answer": "Associative",
        "why": "The GROUPING moved. Same numbers, same order."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   (10 − 4) − 1 = 1 − (10 − 4)",
        "options": [
          "Commutative",
          "Associative",
          "Distributive",
          "Invalid"
        ],
        "answer": "Invalid",
        "why": "Subtraction is not commutative. 5 does not equal −5."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   36 ÷ (7 + 2) = 36 ÷ (2 + 7)",
        "options": [
          "Commutative",
          "Associative",
          "Distributive",
          "Invalid"
        ],
        "answer": "Commutative",
        "why": "The ORDER inside the brackets swapped."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   (5 + 14) · 2 = 2 · (5 + 14)",
        "options": [
          "Commutative",
          "Associative",
          "Distributive",
          "Invalid"
        ],
        "answer": "Commutative",
        "why": "The order of the two factors swapped."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   8 · 23 = 8(20) + 8(3)",
        "options": [
          "Commutative",
          "Associative",
          "Distributive",
          "Invalid"
        ],
        "answer": "Distributive",
        "why": "23 was split into 20 + 3 and 8 multiplied across."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   2 + (13 + 6) = (2 + 13) + 6",
        "options": [
          "Commutative",
          "Associative",
          "Distributive",
          "Invalid"
        ],
        "answer": "Associative",
        "why": "The grouping moved; the order did not."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   4(7 + 3) = (4 + 7) · (4 + 3)",
        "options": [
          "Commutative",
          "Associative",
          "Distributive",
          "Invalid"
        ],
        "answer": "Invalid",
        "why": "You cannot distribute like that. 40 does not equal 77."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   6(20) + 6(3) = 6(23)",
        "options": [
          "Commutative",
          "Associative",
          "Distributive",
          "Invalid"
        ],
        "answer": "Distributive",
        "why": "The distributive property run backwards, pulling the 6 out."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   8(5 · 4) = 8(4 · 5)",
        "options": [
          "Commutative",
          "Associative",
          "Distributive",
          "Invalid"
        ],
        "answer": "Commutative",
        "why": "The order of 5 and 4 swapped inside the brackets."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   13 + (3 + 1) = (13 + 3) + 1",
        "options": [
          "Associative Property of Addition",
          "Associative Property of Multiplication",
          "Commutative Property of Addition",
          "Distributive Property"
        ],
        "answer": "Associative Property of Addition",
        "why": "The GROUPING moved and it is addition. Mrs. George writes the full name on her key — say which operation, not just 'associative'."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   (11 + 6) · 8 = 8 · (11 + 6)",
        "options": [
          "Commutative Property of Multiplication",
          "Commutative Property of Addition",
          "Associative Property of Multiplication",
          "Distributive Property"
        ],
        "answer": "Commutative Property of Multiplication",
        "why": "The two factors swapped ORDER. The bracket is just one of the factors — nothing was distributed."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   8(5 + 1) = 8(1 + 5)",
        "options": [
          "Distributive Property",
          "Commutative Property of Addition",
          "Associative Property of Addition",
          "Commutative Property of Multiplication"
        ],
        "answer": "Commutative Property of Addition",
        "why": "Only the 5 and 1 INSIDE the brackets swapped, and they are being added. The 8 never multiplied across, so it is not distributive."
      },
      {
        "kind": "mc",
        "prompt": "Name the property:   (2⁴ · 5) · 9 = 2⁴ · (5 · 9)",
        "options": [
          "Commutative Property of Multiplication",
          "Associative Property of Multiplication",
          "Distributive Property",
          "Invalid"
        ],
        "answer": "Associative Property of Multiplication",
        "why": "Same order, brackets moved, all multiplication."
      },
      {
        "kind": "mc",
        "prompt": "Which is an example of the commutative property of multiplication?",
        "options": [
          "6(11 + 3) = (11 + 3)6",
          "5(9 + 2) = 5(9) + 5(2)",
          "(4 · 3) + 8 = 8 + (4 · 3)",
          "(7 · 5) · 2 = 7 · (5 · 2)"
        ],
        "answer": "6(11 + 3) = (11 + 3)6",
        "why": "Two things being MULTIPLIED swapped order. The third choice also swaps order, but those two things are being added — that one is commutative of addition."
      },
      {
        "kind": "mc",
        "prompt": "Which is an example of the associative property of addition?",
        "options": [
          "3 + 12 = 12 + 3",
          "(2 + 7) + 5 = 2 + (7 + 5)",
          "(6 · 2) · 4 = 6 · (2 · 4)",
          "9(4 + 1) = 9(4) + 9(1)"
        ],
        "answer": "(2 + 7) + 5 = 2 + (7 + 5)",
        "why": "Brackets moved, order unchanged, addition. The third choice does the same thing but with multiplication."
      },
      {
        "kind": "mc",
        "prompt": "Which is an example of the commutative property of addition?",
        "options": [
          "8(3 + 4) = 8(3) + 8(4)",
          "(5 + 9) + 1 = 5 + (9 + 1)",
          "14 + 6 = 6 + 14",
          "(2 · 8) · 3 = 2 · (8 · 3)"
        ],
        "answer": "14 + 6 = 6 + 14",
        "why": "Order swapped, addition. Nothing regrouped and nothing distributed."
      },
      {
        "kind": "mc",
        "prompt": "Which is an example of the associative property of multiplication?",
        "options": [
          "7 · 12 = 12 · 7",
          "6(10 + 2) = 6(10) + 6(2)",
          "(9 + 3) + 2 = 9 + (3 + 2)",
          "(4 · 5) · 6 = 4 · (5 · 6)"
        ],
        "answer": "(4 · 5) · 6 = 4 · (5 · 6)",
        "why": "Brackets moved, order unchanged, multiplication. The third choice is the addition version."
      },
      {
        "kind": "mc",
        "prompt": "Which is an example of the distributive property?",
        "options": [
          "4(6 + 5) = 4(5 + 6)",
          "4 + (6 + 5) = (4 + 6) + 5",
          "4(6 + 5) = 4(6) + 4(5)",
          "4(6 + 5) = (6 + 5)4"
        ],
        "answer": "4(6 + 5) = 4(6) + 4(5)",
        "why": "The 4 multiplied across BOTH numbers in the sum. The others only move or reorder things."
      },
      {
        "kind": "mc",
        "prompt": "Which list contains the common factors of 12 and 18?",
        "options": [
          "1, 2, 3, and 6",
          "1 and 6",
          "36 and 72",
          "2, 3, and 4"
        ],
        "answer": "1, 2, 3, and 6",
        "why": "It asks for the common FACTORS, all of them — not just the greatest one. 6 alone would be the GCF."
      },
      {
        "kind": "mc",
        "prompt": "Lana is simplifying   45 − 10 + 18 ÷ 3².   What should she do FIRST?",
        "options": [
          "subtract 10 from 45",
          "add 18 to 10",
          "divide 18 by 3",
          "square the 3"
        ],
        "answer": "square the 3",
        "why": "Exponents come before multiply/divide and before add/subtract. Left-to-right only breaks ties within the same level."
      },
      {
        "kind": "multi",
        "prompt": "Which values is 4,050 divisible by? Check ALL that apply.",
        "options": [
          "2",
          "3",
          "4",
          "5",
          "6",
          "9",
          "10"
        ],
        "answers": [
          "2",
          "3",
          "5",
          "6",
          "9",
          "10"
        ],
        "why": "Even so 2. Digits add to 9, so 3 AND 9. Ends in 0, so 5 and 10. Even plus digit-sum-of-3 gives 6. Last two digits are 50, which is not divisible by 4."
      },
      {
        "kind": "multi",
        "prompt": "Which values is 1,176 divisible by? Check ALL that apply.",
        "options": [
          "2",
          "3",
          "4",
          "5",
          "6",
          "9",
          "10"
        ],
        "answers": [
          "2",
          "3",
          "4",
          "6"
        ],
        "why": "Even so 2. Digits add to 15 — a multiple of 3 but NOT of 9. Last two digits 76 divide by 4. Even and divisible by 3 gives 6. Ends in 6, so no 5 and no 10."
      },
      {
        "kind": "multi",
        "prompt": "Which values are composite numbers? Check ALL that apply.",
        "options": [
          "57",
          "83",
          "91",
          "101",
          "119"
        ],
        "answers": [
          "57",
          "91",
          "119"
        ],
        "why": "57 = 3 × 19, 91 = 7 × 13, 119 = 7 × 17. 83 and 101 are prime. Check the sevens and thirteens — they hide well."
      }
    ],
    "decideProblems": [
      {
        "prompt": "Scott is buying snacks for a baseball team. Drink boxes come in packs of 24 and fruit snacks come in packs of 15. He wants an equal number of drink boxes and fruit snacks. How many packages of each will he need to purchase?",
        "use": "LCM",
        "useWhy": "Two things repeating until they line up at the same total — that is a least common multiple.",
        "ask": "How many PACKS OF DRINK BOXES does he need?",
        "answer": 5,
        "label": "packs",
        "why": "LCM(24, 15) = 120, so he needs 120 of each. 120 ÷ 24 = 5 packs of drink boxes.",
        "also": {
          "ask": "And how many PACKS OF FRUIT SNACKS?",
          "answer": 8,
          "label": "packs",
          "why": "120 ÷ 15 = 8. The question says 'of each', so both numbers are part of the answer."
        }
      },
      {
        "prompt": "Nora baked cut-out cookies shaped like hearts and stars to put on plates for children to decorate. She has 108 hearts and 189 stars, and wants each child to get the same combination of hearts and stars. What is the greatest number of plates she will need?",
        "use": "GCF",
        "useWhy": "Splitting two piles into identical shares with nothing left over — that is a greatest common factor.",
        "ask": "What is the greatest number of plates?",
        "answer": 27,
        "label": "plates",
        "why": "108 = 2² × 3³ and 189 = 3³ × 7. The largest factor they share is 27, so 27 plates — 4 hearts and 7 stars on each."
      },
      {
        "prompt": "Plastic eggs are being filled with quarters, dimes, and nickels for an egg hunt. There are 54 quarters, 90 dimes, and 72 nickels, and each coin will be equally distributed to each egg. What is the largest number of eggs that can be filled if there are no leftover coins?",
        "use": "GCF",
        "useWhy": "Equal shares out of three piles, nothing left over. Largest number of groups means GCF.",
        "ask": "What is the largest number of eggs?",
        "answer": 18,
        "label": "eggs",
        "why": "The GCF of 54, 90 and 72 is 18. Each egg gets 3 quarters, 5 dimes and 4 nickels."
      },
      {
        "prompt": "The red-line train arrives every 48 minutes and the blue-line train arrives every 30 minutes. Both arrive at 11:30 am. When is the next time both trains arrive at the station simultaneously?",
        "use": "LCM",
        "useWhy": "'When will both happen again' is always a least common multiple.",
        "ask": "How many MINUTES until they next arrive together?",
        "answer": 240,
        "label": "minutes",
        "why": "LCM(48, 30) = 240 minutes, which is 4 hours. Careful — the question asks WHEN, so the answer she wants is 3:30 pm, not 240."
      },
      {
        "prompt": "Marla gets paid every 8 days at one job and every 28 days at her other job. If both jobs pay her on the same day, how many days until she gets paid by both jobs on the same day again?",
        "use": "LCM",
        "useWhy": "Two cycles lining up again — least common multiple.",
        "ask": "How many days?",
        "answer": 56,
        "label": "days",
        "why": "8 = 2³ and 28 = 2² × 7, so the LCM is 2³ × 7 = 56 days."
      },
      {
        "prompt": "Pencils come in packs of 6, markers come in packs of 9, and erasers come in packs of 18. You want an equal number of each. How many packages should you buy of each?",
        "use": "LCM",
        "useWhy": "Different pack sizes reaching the same total — least common multiple.",
        "ask": "What is the smallest number you can have of each item?",
        "answer": 18,
        "label": "of each",
        "why": "LCM(6, 9, 18) = 18.",
        "also": {
          "ask": "How many PACKS OF PENCILS is that?",
          "answer": 3,
          "label": "packs",
          "why": "18 ÷ 6 = 3 packs of pencils. Markers take 2 packs and erasers just 1."
        }
      },
      {
        "prompt": "A teacher has 40 pencils and 112 erasers. She wants to make identical supply kits using all of them, with nothing left over. What is the greatest number of kits she can make?",
        "use": "GCF",
        "useWhy": "Identical kits, nothing left over, greatest number of them — GCF.",
        "ask": "What is the greatest number of kits?",
        "answer": 8,
        "label": "kits",
        "why": "40 = 2³ × 5 and 112 = 2⁴ × 7. The largest factor they share is 8, so 8 kits — 5 pencils and 14 erasers in each."
      },
      {
        "prompt": "One machine finishes a cycle every 16 seconds and another finishes every 72 seconds. They both start a cycle at the same moment. How many seconds until they start a cycle together again?",
        "use": "LCM",
        "useWhy": "Two repeating cycles meeting again — least common multiple.",
        "ask": "How many seconds?",
        "answer": 144,
        "label": "seconds",
        "why": "16 = 2⁴ and 72 = 2³ × 3², so the LCM is 2⁴ × 3² = 144 seconds."
      },
      {
        "prompt": "A florist has 72 roses and 252 daisies. She wants to make identical bouquets using every flower. What is the greatest number of bouquets she can make?",
        "use": "GCF",
        "useWhy": "Identical bouquets using everything up — greatest common factor.",
        "ask": "What is the greatest number of bouquets?",
        "answer": 36,
        "label": "bouquets",
        "why": "GCF(72, 252) = 36. Each bouquet gets 2 roses and 7 daisies."
      },
      {
        "prompt": "Maya is packing gift bags with 84 stickers and 126 pencils. She wants the same combination of stickers and pencils in every bag, using all of them. What is the maximum number of bags she can make?",
        "use": "GCF",
        "useWhy": "Same combination in each bag, everything used up, maximum number of bags — greatest common factor.",
        "ask": "What is the maximum number of bags?",
        "answer": 42,
        "label": "bags",
        "why": "84 = 2² × 3 × 7 and 126 = 2 × 3² × 7. The shared factors are 2 × 3 × 7 = 42, so 42 bags — 2 stickers and 3 pencils in each."
      },
      {
        "prompt": "Bus A leaves the station every 24 minutes and Bus B leaves every 36 minutes. Both leave together at 2:15 pm. When is the next time both buses leave together?",
        "use": "LCM",
        "useWhy": "Two schedules lining up again — least common multiple.",
        "ask": "How many MINUTES until they leave together again?",
        "answer": 72,
        "label": "minutes",
        "why": "24 = 2³ × 3 and 36 = 2² × 3², so the LCM is 2³ × 3² = 72 minutes. Careful — it asks WHEN, so the answer she wants is 3:27 pm, not 72."
      },
      {
        "prompt": "Carrie is packing baskets with 150 blueberries and 180 raspberries. She wants the same combination of blueberries and raspberries in each basket. What is the maximum number of baskets she will need?",
        "use": "GCF",
        "useWhy": "Same combination in every basket, largest number of them — greatest common factor.",
        "ask": "What is the maximum number of baskets?",
        "answer": 30,
        "label": "baskets",
        "why": "150 = 2 × 3 × 5² and 180 = 2² × 3² × 5. Shared: 2 × 3 × 5 = 30 baskets — 5 blueberries and 6 raspberries each."
      },
      {
        "prompt": "Radio Station A plays a certain commercial every 18 minutes. Radio Station B plays the same commercial every 33 minutes. Both played it at 4:00 pm. When is the next time both commercials play at the same time?",
        "use": "LCM",
        "useWhy": "Two repeating schedules meeting again — least common multiple.",
        "ask": "How many MINUTES until they play together again?",
        "answer": 198,
        "label": "minutes",
        "why": "18 = 2 × 3² and 33 = 3 × 11, so the LCM is 2 × 3² × 11 = 198 minutes = 3 hours 18 minutes. That makes the answer 7:18 pm — the question asks WHEN."
      }
    ],
    "decideRound": 8,
    "extras": [
      {
        "prompt": "Use the distributive property to find 4(97). Say every step out loud, including the middle line.",
        "answer": "4(97) = 4(100 − 3) = 400 − 12 = 388. The middle line is the part she marks — the standard algorithm gets no credit here."
      },
      {
        "prompt": "Use the distributive property to find 9(53) + 7(28).",
        "answer": "9(53) = 9(50 + 3) = 450 + 27 = 477. 7(28) = 7(30 − 2) = 210 − 14 = 196. Then 477 + 196 = 673."
      },
      {
        "prompt": "On Homework 8 you wrote 5(62) = 5(60 + 2) and then jumped straight to 310. Say the line she wanted in between.",
        "answer": "5(62) = 5(60 + 2) = 5 · 60 + 5 · 2 = 300 + 10 = 310. That missing line cost a point four separate times."
      },
      {
        "prompt": "Write the prime factorization of 96 — then multiply your factors back together to check it.",
        "answer": "96 = 2⁵ × 3. Check: 2 × 2 × 2 × 2 × 2 = 32, and 32 × 3 = 96. On the homework you had 2·2·2·3, which multiplies back to only 24 — the check would have caught it."
      },
      {
        "prompt": "Write the prime factorization of 378 — then multiply back to check.",
        "answer": "378 = 2 × 3³ × 7. Check: 2 × 27 = 54, and 54 × 7 = 378. On the homework you had 2²·5·13, which is 260."
      },
      {
        "prompt": "Write 1,423,715 in word form.",
        "answer": "one million, four hundred twenty-three thousand, seven hundred fifteen. Hyphen in twenty-three, and no 'and' anywhere in a whole number."
      },
      {
        "prompt": "A stadium seats 62,005. There were 58,319 people at the game. How many seats were empty? Give the answer the way she wants it written.",
        "answer": "62,005 − 58,319 = 3,686 empty seats. The word 'seats' is the label — a bare 3,686 loses the mark."
      }
    ]
  },
  {
    "id": "math-divisibility",
    "subject": "math",
    "title": "Divisibility Rules",
    "added": "2026-09-09",
    "quiz": "2026-09-16",
    "note": "The seven rules on her worksheet. Learn the rules, then run the drill.",
    "type": "bundle",
    "divisors": [
      2,
      3,
      4,
      5,
      6,
      9,
      10
    ],
    "divisRound": 8,
    "drills": [
      "divis",
      "meaning",
      "define"
    ],
    "words": [
      {
        "word": "Divisible by 2",
        "meaning": "The last digit is even — 0, 2, 4, 6, or 8."
      },
      {
        "word": "Divisible by 3",
        "meaning": "Add up all the digits. If that sum is a multiple of 3, so is the number."
      },
      {
        "word": "Divisible by 4",
        "meaning": "Look at the last two digits only. If that two-digit number divides by 4, so does the whole thing."
      },
      {
        "word": "Divisible by 5",
        "meaning": "The last digit is 0 or 5."
      },
      {
        "word": "Divisible by 6",
        "meaning": "It must pass BOTH the 2 rule and the 3 rule. Even, and its digits add to a multiple of 3."
      },
      {
        "word": "Divisible by 9",
        "meaning": "Add up all the digits. If that sum is a multiple of 9, so is the number."
      },
      {
        "word": "Divisible by 10",
        "meaning": "The last digit is 0."
      }
    ]
  },
  {
    "id": "bible-john-15-5",
    "subject": "bible",
    "title": "John 15:5 verse quiz",
    "added": "2026-09-15",
    "quiz": "2026-09-18",
    "note": "Word for word, ESV. Quiz Friday. Same vine passage as 15:3 and 15:4 — the rhythm carries over.",
    "type": "verse",
    "reference": "John 15:5",
    "version": "ESV",
    "text": "I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing.",
    "assess": "quiz"
  },
  {
    "id": "ela-spelling-3",
    "subject": "ela",
    "title": "Spelling List 3",
    "added": "2026-09-15",
    "quiz": "2026-09-24",
    "note": "Twenty words, test Thursday 9/24. Build it from letters, then spot the right spelling.",
    "type": "bundle",
    "spellWords": [
      "insist",
      "difficult",
      "contact",
      "method",
      "attitude",
      "progress",
      "anticipate",
      "physical",
      "dangerous",
      "equipment",
      "basis",
      "cooperate",
      "medium",
      "rotation",
      "designed",
      "diameter",
      "deflect",
      "reflective",
      "daydream",
      "reasons"
    ],
    "questions": [
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "insist",
          "insest",
          "insisst",
          "incist"
        ],
        "answer": "insist",
        "why": "\"insist\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "difficultt",
          "difficult",
          "dificult",
          "diffacult"
        ],
        "answer": "difficult",
        "why": "\"difficult\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "comtact",
          "contacte",
          "contact",
          "contect"
        ],
        "answer": "contact",
        "why": "\"contact\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "methid",
          "mehtod",
          "methud",
          "method"
        ],
        "answer": "method",
        "why": "\"method\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "attitude",
          "atitude",
          "attitide",
          "attatude"
        ],
        "answer": "attitude",
        "why": "\"attitude\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "progresss",
          "progress",
          "progres",
          "prograss"
        ],
        "answer": "progress",
        "why": "\"progress\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "antisipate",
          "anticipait",
          "anticipate",
          "anticapate"
        ],
        "answer": "anticipate",
        "why": "\"anticipate\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "fysical",
          "physicle",
          "phisical",
          "physical"
        ],
        "answer": "physical",
        "why": "\"physical\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "dangerous",
          "dangerus",
          "dangeros",
          "daingerous"
        ],
        "answer": "dangerous",
        "why": "\"dangerous\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "equipement",
          "equipment",
          "equipmant",
          "equiptment"
        ],
        "answer": "equipment",
        "why": "\"equipment\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "bassis",
          "baseis",
          "basis",
          "basus"
        ],
        "answer": "basis",
        "why": "\"basis\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "coperate",
          "cooparate",
          "cooperait",
          "cooperate"
        ],
        "answer": "cooperate",
        "why": "\"cooperate\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "medium",
          "medum",
          "meduim",
          "mediem"
        ],
        "answer": "medium",
        "why": "\"medium\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "rotatoin",
          "rotation",
          "rotashion",
          "rottation"
        ],
        "answer": "rotation",
        "why": "\"rotation\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "desighned",
          "desinged",
          "designed",
          "desined"
        ],
        "answer": "designed",
        "why": "\"designed\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "diamiter",
          "diamater",
          "dimeter",
          "diameter"
        ],
        "answer": "diameter",
        "why": "\"diameter\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "deflect",
          "deflekt",
          "defelct",
          "difflect"
        ],
        "answer": "deflect",
        "why": "\"deflect\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "reflecitve",
          "reflective",
          "reflectiv",
          "refelctive"
        ],
        "answer": "reflective",
        "why": "\"reflective\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "daidream",
          "daydreme",
          "daydream",
          "daydreem"
        ],
        "answer": "daydream",
        "why": "\"daydream\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "reesons",
          "resons",
          "reasens",
          "reasons"
        ],
        "answer": "reasons",
        "why": "\"reasons\" is the one on her list."
      }
    ],
    "drills": [
      "spell",
      "mconly"
    ]
  },
  {
    "id": "hist-egypt-kush-test",
    "subject": "history",
    "title": "History Chapter 3 Egypt Test",
    "added": "2026-09-15",
    "quiz": "2026-09-22",
    "note": "Test Tuesday 9/22. Mrs. Martinez: matching, true/false with the underlined word corrected, and short written answers.",
    "type": "bundle",
    "words": [
      {
        "word": "Delta",
        "meaning": "The fan-shaped area where the Nile splits and empties into the Mediterranean Sea, named for the Greek letter."
      },
      {
        "word": "Silt",
        "meaning": "The rich, fertile soil the Nile left behind after the yearly flood."
      },
      {
        "word": "Cataract",
        "meaning": "One of six stretches of shallow, rocky rapids along the Nile that slowed river traffic and blocked invaders from the south."
      },
      {
        "word": "Shadoof",
        "meaning": "A long pole with a bucket on one end and a weight on the other, used to lift water from the Nile for irrigation."
      },
      {
        "word": "Nilometer",
        "meaning": "A device used to measure how high the Nile rose; the government used it to set taxes."
      },
      {
        "word": "Hapi",
        "meaning": "The Egyptians' nickname for the Nile, meaning “well fed” or “fat.” They worshiped the Nile as a god by this name."
      },
      {
        "word": "Mizraim",
        "meaning": "A son of Ham and grandson of Noah. In the Bible the land of Egypt is called by his name."
      },
      {
        "word": "Dynasty",
        "meaning": "A line of kings or rulers who all belong to the same family."
      },
      {
        "word": "Menes",
        "meaning": "The ruler who united Upper and Lower Egypt around 3000 BC and began the first dynasty."
      },
      {
        "word": "Pharaoh",
        "meaning": "The title for a ruler of Egypt. Egyptians began to believe that the pharaohs were gods."
      },
      {
        "word": "Pyramid",
        "meaning": "A large tomb built for a pharaoh that showed the power and wealth he had gained during his reign."
      },
      {
        "word": "Great Pyramid",
        "meaning": "The largest pyramid at Giza, built for the pharaoh Khufu during the Fourth Dynasty. It covers thirteen acres."
      },
      {
        "word": "Sarcophagus",
        "meaning": "The outer stone, metal, or wood coffin that held a mummy's inner coffins."
      },
      {
        "word": "Mummy",
        "meaning": "A dead body that has been preserved from decaying."
      },
      {
        "word": "Embalmer",
        "meaning": "The person a family paid to preserve a body after death. He dressed in the jackal-headed costume of Anubis."
      },
      {
        "word": "Natron",
        "meaning": "The salt solution a body was soaked in for seventy days during the embalming process."
      },
      {
        "word": "Canopic jars",
        "meaning": "The four special containers that held the liver, stomach, lungs, and intestines."
      },
      {
        "word": "Anubis",
        "meaning": "The jackal-headed Egyptian god of embalming."
      },
      {
        "word": "Osiris",
        "meaning": "The god of the underworld, who presided over the Hall of Judgment where the dead person's heart was weighed."
      },
      {
        "word": "Polytheistic",
        "meaning": "Believing in and worshiping many gods. The Egyptians had hundreds of them."
      },
      {
        "word": "Amulet",
        "meaning": "An ornament Egyptians believed protected its wearer from evil spirits."
      },
      {
        "word": "Kohl",
        "meaning": "The black cosmetic powder both men and women wore to protect their eyes from the glare of the sun."
      },
      {
        "word": "Hieroglyphics",
        "meaning": "Egyptian picture writing, used from about 3000 BC to AD 1100 — longer than any other form of writing."
      },
      {
        "word": "Rosetta stone",
        "meaning": "The stele found in 1799 that became the key to unlocking the Egyptian language."
      },
      {
        "word": "Stele",
        "meaning": "An upright stone monument with writing engraved on it."
      },
      {
        "word": "Jean-François Champollion",
        "meaning": "The Frenchman who successfully translated Egyptian hieroglyphics in 1822."
      },
      {
        "word": "Papyrus",
        "meaning": "A plant growing along the Nile that was made into a light writing material. Our word “paper” comes from it."
      },
      {
        "word": "Cartouche",
        "meaning": "The oval shape drawn around a pharaoh's name in hieroglyphics. French soldiers named it after their gun cartridges."
      },
      {
        "word": "Shenu",
        "meaning": "The Egyptian word for “encircle” — the original name for the oval around a pharaoh's name."
      },
      {
        "word": "Hyksos",
        "meaning": "The “foreign rulers” who swept into Egypt and ruled for about 150 years. They brought bronze and iron weapons and the horse-drawn chariot."
      },
      {
        "word": "Ahmose",
        "meaning": "The Egyptian prince who eventually drove the Hyksos invaders out of Egypt."
      },
      {
        "word": "Queen Hatshepsut",
        "meaning": "The first woman to be a ruler in Egypt. She ruled with her husband, then for her young nephew, then made herself pharaoh."
      },
      {
        "word": "Thutmose III",
        "meaning": "The greatest Egyptian warrior king. He stretched the empire to the Euphrates River in the northeast."
      },
      {
        "word": "Tutankhamen",
        "meaning": "King Tut. He became pharaoh at about nine years old and died at nineteen. Howard Carter found his tomb in 1922."
      },
      {
        "word": "Rameses II",
        "meaning": "Rameses the Great, one of the last great pharaohs. He defeated the Hittites and later signed a lasting peace treaty with them."
      },
      {
        "word": "Social pyramid",
        "meaning": "The triangle-shaped diagram of Egypt's social classes — farmers and slaves at the bottom, the pharaoh at the top."
      },
      {
        "word": "Vizier",
        "meaning": "The highest-ranking official serving under the pharaoh."
      },
      {
        "word": "Kush",
        "meaning": "The land along the Nile south of Egypt, in what is now Sudan."
      },
      {
        "word": "Meroitic",
        "meaning": "The written language the Kushites developed, named after their city of Meroë."
      },
      {
        "word": "Aswan High Dam",
        "meaning": "The dam completed in 1970 that formed Lake Nasser and ended the Nile's annual flooding."
      }
    ],
    "questions": [
      {
        "kind": "correct",
        "prompt": "The Nile River flows from south to north.",
        "underlined": "south to north",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "It begins in central Africa and runs about four thousand miles north to the Mediterranean."
      },
      {
        "kind": "correct",
        "prompt": "Egypt has been called “the Gift of the Sahara.”",
        "underlined": "Sahara",
        "answer": false,
        "correction": "Nile",
        "options": [
          "Nile",
          "Sahara",
          "Mediterranean",
          "Red Sea"
        ],
        "why": "Without the Nile River, Egypt as we know it would not have existed."
      },
      {
        "kind": "correct",
        "prompt": "There are six cataracts along the Nile.",
        "underlined": "six",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "They are shallow, rocky stretches that slowed river traffic — and slowed invaders too."
      },
      {
        "kind": "correct",
        "prompt": "Upper Egypt was the area in the north, around the delta.",
        "underlined": "north",
        "answer": false,
        "correction": "south",
        "options": [
          "south",
          "north",
          "east",
          "west"
        ],
        "why": "The delta plain in the north was LOWER Egypt. Upper Egypt was upriver, to the south."
      },
      {
        "kind": "correct",
        "prompt": "Menes united Upper and Lower Egypt around 3000 BC.",
        "underlined": "Menes",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "He began the first dynasty — a line of kings from the same family."
      },
      {
        "kind": "correct",
        "prompt": "The Old Kingdom is also known as “the Age of Pyramids.”",
        "underlined": "Pyramids",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Most of the at least eighty pyramids archaeologists have found were built during the Old Kingdom."
      },
      {
        "kind": "correct",
        "prompt": "The Great Pyramid was built for the pharaoh Khufu.",
        "underlined": "Khufu",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "He ruled during the Fourth Dynasty. The pyramid covers thirteen acres."
      },
      {
        "kind": "correct",
        "prompt": "During embalming the body was soaked in natron for thirty days.",
        "underlined": "thirty",
        "answer": false,
        "correction": "seventy",
        "options": [
          "seventy",
          "thirty",
          "seven",
          "one hundred"
        ],
        "why": "Seventy days in the salt solution, then it was washed and wrapped in linen strips."
      },
      {
        "kind": "correct",
        "prompt": "Canopic jars held the heart, stomach, lungs, and intestines.",
        "underlined": "heart",
        "answer": false,
        "correction": "liver",
        "options": [
          "liver",
          "heart",
          "brain",
          "kidneys"
        ],
        "why": "Liver, stomach, lungs, and intestines. The brain was pulled out through the skull and discarded."
      },
      {
        "kind": "correct",
        "prompt": "The Rosetta stone was found in 1799.",
        "underlined": "1799",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "It turned up near the town of Rosetta and was written in hieroglyphics, common Egyptian, and Greek."
      },
      {
        "kind": "correct",
        "prompt": "Champollion successfully translated Egyptian hieroglyphics in 1822.",
        "underlined": "Champollion",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Since Greek was a known language, it worked as the key to the Egyptian symbols."
      },
      {
        "kind": "correct",
        "prompt": "The Hyksos ruled Egypt for about fifty years.",
        "underlined": "fifty",
        "answer": false,
        "correction": "150",
        "options": [
          "150",
          "fifty",
          "five hundred",
          "fifteen"
        ],
        "why": "About 150 years, until an Egyptian prince named Ahmose drove them out."
      },
      {
        "kind": "correct",
        "prompt": "Queen Hatshepsut was the first woman to be a ruler in Egypt.",
        "underlined": "Hatshepsut",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "She ruled with her husband, then for her young nephew, then made herself pharaoh."
      },
      {
        "kind": "correct",
        "prompt": "Howard Carter discovered King Tut's tomb in 1922.",
        "underlined": "1922",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "It took him over eight years to catalogue everything inside."
      },
      {
        "kind": "correct",
        "prompt": "At the bottom of Egypt's social pyramid were the priests.",
        "underlined": "priests",
        "answer": false,
        "correction": "farmers",
        "options": [
          "farmers",
          "priests",
          "viziers",
          "nobles"
        ],
        "why": "Farmers, merchants, servants, and slaves were the bottom — and the largest class. Priests were a level up."
      },
      {
        "kind": "correct",
        "prompt": "The ancient Egyptians were monotheistic.",
        "underlined": "monotheistic",
        "answer": false,
        "correction": "polytheistic",
        "options": [
          "polytheistic",
          "monotheistic",
          "atheistic",
          "Christian"
        ],
        "why": "They had hundreds of gods and refused to believe in the one true God."
      },
      {
        "kind": "correct",
        "prompt": "The Egyptian calendar had three seasons.",
        "underlined": "three",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Flood (Akhet), Planting (Peret), and Harvest (Shemu)."
      },
      {
        "kind": "correct",
        "prompt": "The biblical account of Joseph took place during the New Kingdom.",
        "underlined": "New",
        "answer": false,
        "correction": "Middle",
        "options": [
          "Middle",
          "New",
          "Old",
          "Kushite"
        ],
        "why": "Joseph belongs to the Middle Kingdom. Moses is the one who belongs to the New Kingdom."
      },
      {
        "kind": "correct",
        "prompt": "The kingdom of Kush was located south of Egypt.",
        "underlined": "south",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "It stretched from the first cataract to Khartoum in present-day Sudan."
      },
      {
        "kind": "correct",
        "prompt": "Kush's first capital was Meroë.",
        "underlined": "Meroë",
        "answer": false,
        "correction": "Kerma",
        "options": [
          "Kerma",
          "Meroë",
          "Napata",
          "Thebes"
        ],
        "why": "Kerma came first, around 2500 BC. Kush moved the capital to Meroë much later, around 500 BC."
      },
      {
        "kind": "correct",
        "prompt": "Aksum conquered Kush in AD 330.",
        "underlined": "Aksum",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "The Kushite kingdom had lasted more than one thousand years."
      },
      {
        "kind": "correct",
        "prompt": "Our word “paper” comes from papyrus.",
        "underlined": "papyrus",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "The writing material was made from the pith at the centre of the papyrus plant's stem."
      },
      {
        "kind": "correct",
        "prompt": "The Aswan High Dam was completed in 1970.",
        "underlined": "1970",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "It formed Lake Nasser and ended the Nile's annual flooding."
      },
      {
        "kind": "correct",
        "prompt": "The Hyksos brought the horse-drawn chariot to Egypt.",
        "underlined": "horse-drawn chariot",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Egyptians also learned to use bronze and iron weapons from them."
      },
      {
        "kind": "mc",
        "prompt": "What body of water does the Nile flow into?",
        "options": [
          "The Mediterranean Sea",
          "The Red Sea",
          "The Dead Sea",
          "The Persian Gulf"
        ],
        "answer": "The Mediterranean Sea",
        "why": "It runs about four thousand miles north from central Africa."
      },
      {
        "kind": "mc",
        "prompt": "Which kingdom is known as “the Age of Pyramids”?",
        "options": [
          "The Old Kingdom",
          "The Middle Kingdom",
          "The New Kingdom",
          "The Kushite Kingdom"
        ],
        "answer": "The Old Kingdom",
        "why": "ca. 2700–2200 BC. Most of the eighty-plus pyramids date from it."
      },
      {
        "kind": "mc",
        "prompt": "Who was the highest-ranking official serving under the pharaoh?",
        "options": [
          "The scribe",
          "The embalmer",
          "The vizier",
          "The artisan"
        ],
        "answer": "The vizier",
        "why": "Viziers sat on the social pyramid level with the nobles and generals."
      },
      {
        "kind": "mc",
        "prompt": "What did Egyptians wear to protect themselves from evil spirits?",
        "options": [
          "Kohl",
          "Amulets",
          "Wigs",
          "Linen"
        ],
        "answer": "Amulets",
        "why": "Ornaments of gold and beads. Kohl was the black eye powder — that was for sun glare."
      },
      {
        "kind": "multi",
        "prompt": "Which were Egypt's natural boundaries? Check ALL that apply.",
        "options": [
          "The Sahara Desert",
          "The cataracts",
          "The Mediterranean Sea",
          "The Ural Mountains",
          "The Atlantic Ocean"
        ],
        "answers": [
          "The Sahara Desert",
          "The cataracts",
          "The Mediterranean Sea"
        ],
        "why": "Desert east and west, cataracts to the south, Mediterranean to the north. Three of them — don't stop at one."
      },
      {
        "kind": "multi",
        "prompt": "Which organs were placed in canopic jars? Check ALL that apply.",
        "options": [
          "Liver",
          "Stomach",
          "Lungs",
          "Intestines",
          "Heart",
          "Brain"
        ],
        "answers": [
          "Liver",
          "Stomach",
          "Lungs",
          "Intestines"
        ],
        "why": "Four organs. The heart stayed in the body and the brain was thrown away."
      },
      {
        "kind": "multi",
        "prompt": "Which were the three seasons of the Egyptian calendar? Check ALL that apply.",
        "options": [
          "Flood",
          "Planting",
          "Harvest",
          "Winter",
          "Drought"
        ],
        "answers": [
          "Flood",
          "Planting",
          "Harvest"
        ],
        "why": "Akhet, Peret, and Shemu — all three, all built around the Nile."
      }
    ],
    "extras": [
      {
        "prompt": "Why has Egypt been called “the Gift of the Nile”?",
        "answer": "Without the Nile, Egypt would have been desert. The river gave water, food, fertile silt from the yearly flood, and a highway for travel and trade."
      },
      {
        "prompt": "What are Egypt's natural boundaries?",
        "answer": "The Sahara Desert to the east and west, the cataracts to the south, and the Mediterranean Sea to the north."
      },
      {
        "prompt": "Of what benefit were the cataracts?",
        "answer": "They slowed river traffic, but they also made it hard for invaders to attack Egypt from the south."
      },
      {
        "prompt": "What were some of the tools early Egyptians used for irrigation?",
        "answer": "Irrigation canals, the shadoof (a pole with a bucket on one end and a weight on the other), and the water wheel."
      },
      {
        "prompt": "How many seasons did Egypt have, and what were they?",
        "answer": "Three — Flood (Akhet), Planting (Peret), and Harvest (Shemu)."
      },
      {
        "prompt": "Why did Egyptians make mummies?",
        "answer": "They believed in an afterlife and thought that without a body a person could not exist in the next world, so they preserved the body."
      },
      {
        "prompt": "What was the significance of the way the embalmer dressed?",
        "answer": "He wore the jackal-headed costume of Anubis, the Egyptian god of embalming."
      },
      {
        "prompt": "How did the construction of pyramids differ between the Old Kingdom and the Middle Kingdom?",
        "answer": "Old Kingdom pyramids were large and built of stone. Middle Kingdom pyramids were smaller and less grand, built of mud bricks instead, so not many of them survived."
      },
      {
        "prompt": "Why are there more artifacts in Egypt than in other civilizations?",
        "answer": "Egyptians were very careful to preserve objects for the afterlife, and Egypt's hot, dry climate preserved them well."
      },
      {
        "prompt": "Who was the first female ruler in Egypt?",
        "answer": "Queen Hatshepsut, during the New Kingdom."
      },
      {
        "prompt": "What was the social structure of Egypt shaped like? Name the levels from bottom to top.",
        "answer": "A triangle called a social pyramid. Bottom and largest: farmers, merchants, servants, and slaves. Then priests, soldiers, scribes, and artisans. Then nobles, generals, and viziers. Top and smallest: the pharaoh and the royal family."
      },
      {
        "prompt": "What did Egyptians wear to protect themselves from evil spirits?",
        "answer": "Amulets — ornaments of gold and beads that they believed protected the wearer."
      },
      {
        "prompt": "What was the role of women in the Kushite civilization?",
        "answer": "Women held a variety of roles. Some were queens and priestesses and some were warriors, but women were still the primary caregivers of the children and maintained the households."
      },
      {
        "prompt": "How long did the Kushite kingdom exist?",
        "answer": "More than one thousand years, until Aksum destroyed Meroë and took over the land of Kush in AD 330."
      }
    ],
    "drills": [
      "match",
      "corronly",
      "meaning",
      "extras"
    ],
    "rival": "Kush United",
    "matchLength": 8
  },
  {
    "id": "bible-unit-2",
    "subject": "bible",
    "title": "Bible Unit 2 Test",
    "added": "2026-09-20",
    "quiz": "2026-09-24",
    "note": "Test Thursday 9/24. Mrs. Vowels — five definitions, then the short answers. Say the definitions out loud; she wants both halves of each one.",
    "type": "bundle",
    "words": [
      {
        "word": "Covenant",
        "meaning": "An agreement between two or more people, with certain requirements and promises."
      },
      {
        "word": "Image of God",
        "meaning": "Being created similarly to God — a smaller resemblance of Him."
      },
      {
        "word": "Structure",
        "meaning": "The way God created things to be."
      },
      {
        "word": "Direction",
        "meaning": "The two ways anything with structure can be tugged or pulled — fallen or redemptive."
      },
      {
        "word": "Eternal",
        "meaning": "Forever in both directions, past and future — in all directions. Exists outside of time."
      }
    ],
    "questions": [
      {
        "kind": "mc",
        "prompt": "A covenant is —",
        "options": [
          "An agreement between two or more people, with requirements and promises",
          "A promise God makes that people have no part in",
          "A law written down by Moses",
          "A sacrifice offered at the temple"
        ],
        "answer": "An agreement between two or more people, with requirements and promises",
        "why": "Two sides, and both requirements AND promises. Say both halves."
      },
      {
        "kind": "mc",
        "prompt": "Being made in the image of God means —",
        "options": [
          "Looking physically identical to God",
          "Being created similarly to God, a smaller resemblance of Him",
          "Being sinless from birth",
          "Being able to create something out of nothing"
        ],
        "answer": "Being created similarly to God, a smaller resemblance of Him",
        "why": "Similar to, not the same as — a smaller resemblance."
      },
      {
        "kind": "mc",
        "prompt": "Which word means “the way God created things to be”?",
        "options": [
          "Direction",
          "Covenant",
          "Structure",
          "Eternal"
        ],
        "answer": "Structure",
        "why": "Structure is how it was made. Direction is which way it is being pulled."
      },
      {
        "kind": "mc",
        "prompt": "Which word means the two ways anything with structure can be tugged or pulled?",
        "options": [
          "Structure",
          "Direction",
          "Dominion",
          "Mandate"
        ],
        "answer": "Direction",
        "why": "The two directions are fallen and redemptive."
      },
      {
        "kind": "mc",
        "prompt": "The two directions anything with structure can be pulled are —",
        "options": [
          "Fallen and redemptive",
          "Good and evil",
          "Past and future",
          "Earthly and heavenly"
        ],
        "answer": "Fallen and redemptive",
        "why": "Fallen and redemptive. Past and future belongs to the definition of eternal instead."
      },
      {
        "kind": "mc",
        "prompt": "Eternal means —",
        "options": [
          "Lasting a very long time",
          "Forever in both directions, past and future — existing outside of time",
          "Beginning at Creation and never ending",
          "Never changing"
        ],
        "answer": "Forever in both directions, past and future — existing outside of time",
        "why": "Both directions. Not just no end — no beginning either."
      },
      {
        "kind": "mc",
        "prompt": "What passage of Scripture describes the fall?",
        "options": [
          "Genesis 1",
          "Genesis 2",
          "Genesis 3",
          "Exodus 3"
        ],
        "answer": "Genesis 3",
        "why": "Genesis 3. Genesis 1 and 2 are Creation."
      },
      {
        "kind": "mc",
        "prompt": "What are the three major points of the true big story of the Bible?",
        "options": [
          "Creation, Fall, Redemption",
          "Creation, Covenant, Curse",
          "Law, Fall, Grace",
          "Creation, Flood, Redemption"
        ],
        "answer": "Creation, Fall, Redemption",
        "why": "Creation, Fall, Redemption — in that order."
      },
      {
        "kind": "mc",
        "prompt": "Which blessing-command became more difficult when God cursed the WOMAN after the fall?",
        "options": [
          "Childbirth — be fruitful and multiply",
          "Subduing the earth and having dominion",
          "Keeping the Sabbath",
          "Naming the animals"
        ],
        "answer": "Childbirth — be fruitful and multiply",
        "why": "The woman's curse touched be fruitful and multiply, so childbirth."
      },
      {
        "kind": "mc",
        "prompt": "Which blessing-command became more difficult when God cursed the MAN after the fall?",
        "options": [
          "Childbirth — be fruitful and multiply",
          "Subduing the earth and having dominion",
          "Offering sacrifices",
          "Walking with God in the garden"
        ],
        "answer": "Subduing the earth and having dominion",
        "why": "The ground was cursed, so working it became hard. Man = the ground, woman = childbirth."
      },
      {
        "kind": "mc",
        "prompt": "Was work present before the fall?",
        "options": [
          "Yes — having dominion was given before the fall",
          "No, work began as part of the curse",
          "Only for the animals",
          "The Bible does not say"
        ],
        "answer": "Yes — having dominion was given before the fall",
        "why": "Work came first. The curse only made it harder; it did not invent it."
      },
      {
        "kind": "multi",
        "prompt": "What TWO descriptions does the Bible use for how Scripture came to us? Check ALL that apply.",
        "options": [
          "Inspired by God, or God-breathed",
          "Men carried along by the Holy Spirit",
          "Written down by angels",
          "Dictated word for word to scribes",
          "Copied from older religions"
        ],
        "answers": [
          "Inspired by God, or God-breathed",
          "Men carried along by the Holy Spirit"
        ],
        "why": "Two of them. God-breathed AND carried along by the Holy Spirit — the question asks for both."
      },
      {
        "kind": "multi",
        "prompt": "What are the TWO parts of the Creation Mandate? Check ALL that apply.",
        "options": [
          "Be fruitful and multiply",
          "Subdue the earth and have dominion",
          "Keep the Sabbath holy",
          "Offer the firstfruits",
          "Name the animals"
        ],
        "answers": [
          "Be fruitful and multiply",
          "Subdue the earth and have dominion"
        ],
        "why": "Both halves. Leaving one off is half an answer."
      },
      {
        "kind": "multi",
        "prompt": "Which are the three major points of the true big story of the Bible? Check ALL that apply.",
        "options": [
          "Creation",
          "Fall",
          "Redemption",
          "Flood",
          "Exile"
        ],
        "answers": [
          "Creation",
          "Fall",
          "Redemption"
        ],
        "why": "Three of them — Creation, Fall, Redemption."
      },
      {
        "kind": "tf",
        "prompt": "Work was present before the fall.",
        "answer": true,
        "why": "Yes — having dominion was given before the fall."
      },
      {
        "kind": "tf",
        "prompt": "The fall is described in Genesis 2.",
        "answer": false,
        "why": "Genesis 3. Genesis 2 is still Creation."
      },
      {
        "kind": "tf",
        "prompt": "Eternal means something that has no end but did have a beginning.",
        "answer": false,
        "why": "Eternal runs forever in BOTH directions — no beginning and no end, outside of time."
      },
      {
        "kind": "tf",
        "prompt": "Structure is the way God created things to be, and direction is which way they are being pulled.",
        "answer": true,
        "why": "That is the pair. Structure = how it was made. Direction = fallen or redemptive."
      },
      {
        "kind": "tf",
        "prompt": "A covenant only involves promises, not requirements.",
        "answer": false,
        "why": "It has both — certain requirements AND promises."
      }
    ],
    "extras": [
      {
        "prompt": "Define covenant.",
        "answer": "An agreement between two or more people, with certain requirements and promises."
      },
      {
        "prompt": "Define image of God.",
        "answer": "Being created similarly to God — a smaller resemblance of Him."
      },
      {
        "prompt": "Define structure.",
        "answer": "The way God created things to be."
      },
      {
        "prompt": "Define direction.",
        "answer": "The two directions, or ways, in which anything with structure can be tugged or pulled — fallen and redemptive."
      },
      {
        "prompt": "Define eternal.",
        "answer": "Forever in both directions, past and future — in all directions. It exists outside of time."
      },
      {
        "prompt": "What two descriptions does the Bible use to describe how Scripture came to us?",
        "answer": "Inspired by God — God-breathed — and men carried along by the Holy Spirit. Both parts."
      },
      {
        "prompt": "What are the three major points of the true big story of the Bible?",
        "answer": "Creation, Fall, Redemption."
      },
      {
        "prompt": "What passage in the Scripture describes the fall?",
        "answer": "Genesis 3."
      },
      {
        "prompt": "What are the two parts of the Creation Mandate?",
        "answer": "Be fruitful and multiply; and subdue the earth and have dominion. Both parts."
      },
      {
        "prompt": "Which blessing-command became more difficult when God cursed the WOMAN after the fall?",
        "answer": "Childbirth — be fruitful and multiply."
      },
      {
        "prompt": "Which blessing-command became more difficult when God cursed the MAN after the fall?",
        "answer": "The ground — subduing the earth and having dominion."
      },
      {
        "prompt": "Was work present before the fall?",
        "answer": "Yes — have dominion. Work was there before the fall; the curse only made it harder."
      }
    ],
    "drills": [
      "match",
      "meaning",
      "mconly",
      "extras"
    ],
    "rival": "Unit One Rovers",
    "matchLength": 8
  },
  {
    "id": "bible-john-15-1-5",
    "subject": "bible",
    "title": "John 15:1–5 passage",
    "added": "2026-09-20",
    "quiz": "2026-10-02",
    "note": "Quiz Friday 10/2. Five verses, word for word, ESV. Learn them one at a time — he already knows verse 5 from the weekly quizzes.",
    "type": "verse",
    "reference": "John 15:1–5",
    "version": "ESV",
    "text": "I am the true vine, and my Father is the vinedresser. Every branch in me that does not bear fruit he takes away, and every branch that does bear fruit he prunes, that it may bear more fruit. Already you are clean because of the word that I have spoken to you. Abide in me, and I in you. As the branch cannot bear fruit by itself, unless it abides in the vine, neither can you, unless you abide in me. I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing.",
    "lines": [
      "I am the true vine, and my Father is the vinedresser.",
      "Every branch in me that does not bear fruit he takes away, and every branch that does bear fruit he prunes, that it may bear more fruit.",
      "Already you are clean because of the word that I have spoken to you.",
      "Abide in me, and I in you. As the branch cannot bear fruit by itself, unless it abides in the vine, neither can you, unless you abide in me.",
      "I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing."
    ],
    "assess": "quiz"
  },
  {
    "id": "math-decimals-test",
    "subject": "math",
    "title": "Multiply & Divide Decimals Test",
    "added": "2026-09-27",
    "quiz": "2026-10-02",
    "note": "Test Friday 10/2. Her study guide lists five things — all five are in here. Work it out covers the arithmetic; the study guide questions cover the word problems and the four you missed.",
    "type": "bundle",
    "mathTopics": [
      "decmul",
      "decdiv",
      "decpow",
      "decdivdec"
    ],
    "mathRound": 10,
    "questions": [
      {
        "kind": "mc",
        "prompt": "3.54 × 2.7 — how many decimal places will the answer have?",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": "3",
        "why": "2 places in 3.54 plus 1 in 2.7 = 3. Count them BEFORE you multiply, then you know where the point goes."
      },
      {
        "kind": "mc",
        "prompt": "0.049 × 58 — how many decimal places will the answer have?",
        "options": [
          "1",
          "2",
          "3",
          "5"
        ],
        "answer": "3",
        "why": "3 places in 0.049 plus 0 in 58 = 3. A whole number contributes none."
      },
      {
        "kind": "mc",
        "prompt": "The digits of 0.67 × 61 work out to 4087. Where does the point go?",
        "options": [
          "4.087",
          "40.87",
          "408.7",
          "4087"
        ],
        "answer": "40.87",
        "why": "2 decimal places, so count 2 back from the right: 40.87. Check it against an estimate — 0.67 is about ⅔, and ⅔ of 61 is around 40."
      },
      {
        "kind": "mc",
        "prompt": "The digits of 23.4 × 3.2 work out to 7488. Where does the point go?",
        "options": [
          "7.488",
          "74.88",
          "748.8",
          "7488"
        ],
        "answer": "74.88",
        "why": "1 place plus 1 place = 2. Estimate to check: 23 × 3 is about 70."
      },
      {
        "kind": "mc",
        "prompt": "Which is the best estimate for 7.05 × 1.56?",
        "options": [
          "About 1.1",
          "About 11",
          "About 29",
          "About 110"
        ],
        "answer": "About 11",
        "why": "7 × 1.5 is about 11. Estimating first catches an answer like 29 before you write it down."
      },
      {
        "kind": "mc",
        "prompt": "12.34 ÷ 100 =",
        "options": [
          "1234",
          "1.234",
          "0.1234",
          "0.01234"
        ],
        "answer": "0.1234",
        "why": "Dividing makes it SMALLER — slide the point 2 places left."
      },
      {
        "kind": "mc",
        "prompt": "1.234 × 1,000 =",
        "options": [
          "0.001234",
          "12.34",
          "123.4",
          "1,234"
        ],
        "answer": "1,234",
        "why": "Multiplying makes it BIGGER — hop the point 3 places right."
      },
      {
        "kind": "mc",
        "prompt": "5 ÷ 10 = ?",
        "options": [
          "0.5",
          "50",
          "5.0",
          ".5 with nothing in front"
        ],
        "answer": "0.5",
        "why": "Slide left past the 5 and you have run out of digits, so put a 0 in front: 0.5. Never leave a bare point."
      },
      {
        "kind": "mc",
        "prompt": "3.6 × 100 = ?",
        "options": [
          "3.600",
          "36",
          "360",
          "0.036"
        ],
        "answer": "360",
        "why": "Hop 2 places right. You run out of digits after one hop, so annex a zero: 360."
      },
      {
        "kind": "mc",
        "prompt": "In 60.84 ÷ 12, where does the decimal point go in the quotient?",
        "options": [
          "Straight up above the point in 60.84",
          "At the end of the answer",
          "You move it 2 places right first",
          "There isn't one"
        ],
        "answer": "Straight up above the point in 60.84",
        "why": "Place it straight up first, then divide as normal. 60.84 ÷ 12 = 5.07."
      },
      {
        "kind": "mc",
        "prompt": "When you multiply two decimals, when do you line up the decimal points?",
        "options": [
          "Always, like adding",
          "Never — line the digits up from the right",
          "Only if both have the same number of places",
          "Only when one is a whole number"
        ],
        "answer": "Never — line the digits up from the right",
        "why": "Lining up the points is an ADDING rule. For multiplying, line up from the right, multiply as if there were no points, then count places."
      },
      {
        "kind": "tf",
        "prompt": "Multiplying a number by 10 always makes it bigger.",
        "answer": true,
        "why": "Hop right. Dividing by 10 slides left and makes it smaller."
      },
      {
        "kind": "tf",
        "prompt": "When dividing a decimal by a whole number, you can end up with a remainder.",
        "answer": false,
        "why": "Keep annexing zeros and bring them down — the decimal quotient carries on instead of leaving a remainder."
      },
      {
        "kind": "tf",
        "prompt": "0.023 × 40 = 0.920",
        "answer": true,
        "why": "23 × 4 = 92, and 3 decimal places gives 0.920. You got this one right on the graded sheet."
      },
      {
        "kind": "multi",
        "prompt": "Which of these make a number SMALLER? Check ALL that apply.",
        "options": [
          "÷ 10",
          "× 100",
          "÷ 1,000",
          "× 0.5",
          "× 10"
        ],
        "answers": [
          "÷ 10",
          "÷ 1,000",
          "× 0.5"
        ],
        "why": "Dividing by a power of ten slides left. Multiplying by a decimal less than 1 also shrinks it — that one catches people out."
      },
      {
        "kind": "multi",
        "prompt": "Which steps belong to MULTIPLYING decimals? Check ALL that apply.",
        "options": [
          "Line the digits up from the right",
          "Count the decimal places in both factors",
          "Line the decimal points up under each other",
          "Multiply as if there were no decimal points",
          "Put the point straight up into the answer"
        ],
        "answers": [
          "Line the digits up from the right",
          "Count the decimal places in both factors",
          "Multiply as if there were no decimal points"
        ],
        "why": "Lining up the points and bringing the point straight up are the ADDING and DIVIDING rules. Three steps here, not one."
      },
      {
        "kind": "mc",
        "prompt": "Sunflower seeds cost $3.69 per pound. How much do 2 lb cost?",
        "options": [
          "$1.85",
          "$5.69",
          "$7.38",
          "$7.38 — but with no label"
        ],
        "answer": "$7.38",
        "why": "Cost per pound × number of pounds. 3.69 × 2 = 7.38. Money answers need the dollar sign."
      },
      {
        "kind": "mc",
        "prompt": "Micah paid $7.12 for 8 lb of jellybeans. What is the price per pound?",
        "options": [
          "$56.96",
          "$0.89",
          "$0.65",
          "$8.90"
        ],
        "answer": "$0.89",
        "why": "“Per pound” from a total means DIVIDE. 7.12 ÷ 8 = 0.89. If the answer came out bigger than the total, you multiplied by mistake."
      },
      {
        "kind": "mc",
        "prompt": "Which operation does this need?  “Ribbon costs $1.25 a yard. How much for 3.5 yards?”",
        "options": [
          "Multiply",
          "Divide",
          "Add",
          "Subtract"
        ],
        "answer": "Multiply",
        "why": "A price for ONE thing, and you want MANY — multiply. $4.375, which rounds to $4.38."
      },
      {
        "kind": "mc",
        "prompt": "Which operation does this need?  “A 4.5 lb bag of apples costs $8.10. What does one pound cost?”",
        "options": [
          "Multiply",
          "Divide",
          "Add",
          "Subtract"
        ],
        "answer": "Divide",
        "why": "A total, and you want ONE — divide. 8.10 ÷ 4.5 = $1.80. This one is a decimal ÷ decimal, so move both points first."
      },
      {
        "kind": "mc",
        "prompt": "A runner covers 2.4 miles each day. How far in 7 days?",
        "options": [
          "0.34 miles",
          "9.4 miles",
          "16.8 miles",
          "16.8 — no label needed"
        ],
        "answer": "16.8 miles",
        "why": "2.4 × 7 = 16.8. The word “miles” is part of the answer."
      },
      {
        "kind": "mc",
        "prompt": "A 14.4 ft rope is cut into 1.8 ft pieces. How many pieces?",
        "options": [
          "8 pieces",
          "25.92 pieces",
          "0.125 pieces",
          "12.6 pieces"
        ],
        "answer": "8 pieces",
        "why": "How many small lengths fit into a big one — divide. Move both points: 144 ÷ 18 = 8. A count of pieces is a whole number, which is a good sign you did it right."
      },
      {
        "kind": "mc",
        "prompt": "Mrs. Ray bought 3 shirts at $24.95 each and had a $10.00 coupon. What did she pay?",
        "options": [
          "$74.85",
          "$64.85",
          "$14.95",
          "$44.85"
        ],
        "answer": "$64.85",
        "why": "TWO steps. 24.95 × 3 = 74.85, then subtract the coupon: 74.85 − 10.00 = 64.85. Re-read the question to check you did every step."
      },
      {
        "kind": "mc",
        "prompt": "Your answer to a money problem comes out as 7.4. How should you write it?",
        "options": [
          "7.4",
          "$7.4",
          "$7.40",
          "7.40"
        ],
        "answer": "$7.40",
        "why": "Money gets a dollar sign AND two decimal places. $7.4 is not a way of writing money."
      },
      {
        "kind": "multi",
        "prompt": "Which of these word problems need DIVISION? Check ALL that apply.",
        "options": [
          "Price per pound from a total cost",
          "Cost of 6 items at $2.35 each",
          "How many 0.5 L bottles fill a 4.5 L jug",
          "Total distance for 5 days at 3.2 miles a day",
          "Average score from a total"
        ],
        "answers": [
          "Price per pound from a total cost",
          "How many 0.5 L bottles fill a 4.5 L jug",
          "Average score from a total"
        ],
        "why": "THREE. Going from a total down to ONE, or finding how many small amounts fit in a big one, is division. The other two build a total up, so they multiply."
      },
      {
        "kind": "multi",
        "prompt": "A finished word-problem answer should have which of these? Check ALL that apply.",
        "options": [
          "The number",
          "A label — the unit word",
          "The working shown",
          "A dollar sign if it is money",
          "The question copied out again"
        ],
        "answers": [
          "The number",
          "A label — the unit word",
          "The working shown",
          "A dollar sign if it is money"
        ],
        "why": "FOUR. The label is the one that has cost you the most marks this term."
      },
      {
        "kind": "tf",
        "prompt": "If a word problem asks for a price per item and your answer is bigger than the total, you have made a mistake.",
        "answer": true,
        "why": "One item cannot cost more than all of them. That check catches a multiply-instead-of-divide error straight away."
      },
      {
        "kind": "tf",
        "prompt": "A word-problem answer of “16.8” is complete.",
        "answer": false,
        "why": "16.8 WHAT? Miles, pounds, dollars. The label is part of the answer."
      }
    ],
    "extras": [
      {
        "prompt": "Work out 0.67 × 61. Say the whole-number multiplication out loud first.",
        "answer": "67 × 61 = 4,087. Two decimal places, so 40.87. On the graded sheet you wrote 4.69, which is 67 × 7 — the second partial product was never added in."
      },
      {
        "prompt": "Work out 0.049 × 58.",
        "answer": "49 × 58 = 2,842. Three decimal places, so 2.842. You had 3.242, so the slip was in the carrying, not the point."
      },
      {
        "prompt": "Work out 23.4 × 3.2. Estimate first.",
        "answer": "Estimate: 23 × 3 is about 70. Then 234 × 32 = 7,488, and 1 + 1 = 2 places gives 74.88. You wrote 70.20 — close to the estimate, which is why estimating alone won't catch it. Redo the multiplication."
      },
      {
        "prompt": "Work out 7.05 × 1.56. Estimate first.",
        "answer": "Estimate: 7 × 1.5 is about 11. Then 705 × 156 = 109,980, and 2 + 2 = 4 places gives 10.9980, or 10.998. You wrote 29.780, which the estimate would have caught straight away."
      },
      {
        "prompt": "Say the four steps for multiplying decimals.",
        "answer": "1. Line the numbers up from the RIGHT. 2. Count how many digits are behind the decimal points. 3. Multiply as normal, ignoring the points. 4. Put the point back into the product, counting that many places from the right. No lining up of points — that is for adding."
      },
      {
        "prompt": "Say the three steps for dividing a decimal by a whole number.",
        "answer": "1. Set up the equation. 2. Put the decimal point STRAIGHT UP into the quotient. 3. Divide as normal. Example: 60.84 ÷ 12 = 5.07."
      },
      {
        "prompt": "Divide 50.301 by 3. This one was starred on your worksheet and left blank.",
        "answer": "16.767. Point straight up, then 3 into 5 is 1 remainder 2, 3 into 20 is 6 remainder 2, 3 into 23 is 7 remainder 2, 3 into 20 is 6 remainder 2, 3 into 21 is 7. Check: 16.767 × 3 = 50.301."
      },
      {
        "prompt": "Divide 61.44 by 60.",
        "answer": "1.024. 60 goes into 61 once with 1.44 left, then 60 into 144 is 2 remainder 24, then 60 into 240 is 4. Check: 1.024 × 60 = 61.44."
      },
      {
        "prompt": "Divide 0.059 by 59.",
        "answer": "0.001. Point straight up, 59 will not go into 0, 0 or 5, and goes into 59 once. Check: 0.001 × 59 = 0.059."
      },
      {
        "prompt": "What does 5 ÷ 10 equal, and what do you have to remember to write?",
        "answer": "0.5. Sliding left runs you past all the digits, so put a 0 in FRONT. A bare .5 loses the mark."
      },
      {
        "prompt": "Before you work out ANY word problem, what three things do you write down?",
        "answer": "What am I finding? Which operation and why? Then the answer with its label. The planner takes ten seconds and it is where the marks are."
      },
      {
        "prompt": "How do you tell a multiplying word problem from a dividing one?",
        "answer": "If you know what ONE costs or weighs and you want MANY, multiply. If you know the TOTAL and you want ONE — or you want to know how many small amounts fit in a big one — divide."
      },
      {
        "prompt": "A 4.5 lb bag of apples costs $8.10. What does one pound cost? Show the move-the-point step.",
        "answer": "Divide: 8.10 ÷ 4.5. Move the point one place in 4.5 to make it 45, so move it one place in 8.10 too — 81.0 ÷ 45 = 1.8. Answer: $1.80 per pound. Check: 1.80 × 4.5 = 8.10."
      },
      {
        "prompt": "A 14.4 ft rope is cut into 1.8 ft pieces. How many pieces?",
        "answer": "Divide: 14.4 ÷ 1.8. Move both points one place: 144 ÷ 18 = 8. Answer: 8 pieces. A count comes out whole, which is a good sign."
      },
      {
        "prompt": "Gas costs $3.89 a gallon. William bought 12.7 gallons. How much did he pay?",
        "answer": "Multiply: 3.89 × 12.7. 389 × 127 = 49,403, and 2 + 1 = 3 decimal places gives 49.403. Money rounds to the nearest cent: $49.40."
      },
      {
        "prompt": "Mrs. Ray bought a shirt for her husband and one for each of her 2 sons at $24.95 each, with $10.00 off. What was the cost?",
        "answer": "Three shirts, so 24.95 × 3 = 74.85, then 74.85 − 10.00 = $64.85. Two steps — re-read the question before you stop."
      },
      {
        "prompt": "Why is it worth estimating a word-problem answer before you work it out?",
        "answer": "It catches an answer that is wildly wrong. 7.05 × 1.56 should be about 11 — you wrote 29.78, and the estimate would have caught it on the spot."
      }
    ],
    "drills": [
      "numpad",
      "mconly",
      "extras",
      "multionly"
    ],
    "rival": "Decimal Point FC",
    "matchLength": 8
  },
  {
    "id": "grammar-prepositions",
    "subject": "grammar",
    "title": "Prepositional Phrases Test",
    "added": "2026-09-27",
    "quiz": "2026-10-02",
    "pin": true,
    "note": "Test Friday 10/2 — AG Ch. 3. Find the preposition, then the whole phrase. Mark-ALL is the section to watch.",
    "type": "bundle",
    "questions": [
      {
        "kind": "mc",
        "prompt": "Which word is the preposition?  “The ball rolled under the bench.”",
        "options": [
          "ball",
          "rolled",
          "under",
          "bench"
        ],
        "answer": "under",
        "why": "“under the bench” is the phrase. The preposition starts it; “bench” is the object."
      },
      {
        "kind": "mc",
        "prompt": "Which word is the preposition?  “Knox put his cleats inside the locker.”",
        "options": [
          "put",
          "cleats",
          "inside",
          "locker"
        ],
        "answer": "inside",
        "why": "inside the locker. Ask “inside what?” — the locker."
      },
      {
        "kind": "mc",
        "prompt": "Which word is the preposition?  “We ate lunch before practice.”",
        "options": [
          "ate",
          "lunch",
          "before",
          "practice"
        ],
        "answer": "before",
        "why": "before practice. Prepositions can show time as well as place."
      },
      {
        "kind": "mc",
        "prompt": "Which word is the preposition?  “The dog ran toward the fence.”",
        "options": [
          "dog",
          "ran",
          "toward",
          "fence"
        ],
        "answer": "toward",
        "why": "toward the fence."
      },
      {
        "kind": "mc",
        "prompt": "Which word is the preposition?  “She sat beside her brother.”",
        "options": [
          "sat",
          "beside",
          "her",
          "brother"
        ],
        "answer": "beside",
        "why": "beside her brother. “her” describes the object; it is not the preposition."
      },
      {
        "kind": "mc",
        "prompt": "Which word is the preposition?  “The kite flew above the trees.”",
        "options": [
          "kite",
          "flew",
          "above",
          "trees"
        ],
        "answer": "above",
        "why": "above the trees."
      },
      {
        "kind": "mc",
        "prompt": "Which word is the preposition?  “He finished his work during study hall.”",
        "options": [
          "finished",
          "work",
          "during",
          "hall"
        ],
        "answer": "during",
        "why": "during study hall."
      },
      {
        "kind": "mc",
        "prompt": "Which word is the preposition?  “Everyone came except Jonathan.”",
        "options": [
          "Everyone",
          "came",
          "except",
          "Jonathan"
        ],
        "answer": "except",
        "why": "except Jonathan. “except” is on her list and it catches people out."
      },
      {
        "kind": "mc",
        "prompt": "Which word is the preposition?  “They walked along the river.”",
        "options": [
          "They",
          "walked",
          "along",
          "river"
        ],
        "answer": "along",
        "why": "along the river."
      },
      {
        "kind": "mc",
        "prompt": "Which word is the preposition?  “We drove past the school.”",
        "options": [
          "We",
          "drove",
          "past",
          "school"
        ],
        "answer": "past",
        "why": "past the school. Here “past” is a preposition, not a noun meaning long ago."
      },
      {
        "kind": "mc",
        "prompt": "What is the OBJECT of the preposition?  “The keys are on the kitchen counter.”",
        "options": [
          "keys",
          "on",
          "kitchen",
          "counter"
        ],
        "answer": "counter",
        "why": "on WHAT? The counter. “kitchen” only describes the counter — the object is the last noun in the phrase."
      },
      {
        "kind": "mc",
        "prompt": "What is the OBJECT of the preposition?  “He ran toward the finish line.”",
        "options": [
          "He",
          "toward",
          "finish",
          "line"
        ],
        "answer": "line",
        "why": "toward WHAT? The line."
      },
      {
        "kind": "mc",
        "prompt": "What is the OBJECT of the preposition?  “The gift came from my grandmother.”",
        "options": [
          "gift",
          "came",
          "my",
          "grandmother"
        ],
        "answer": "grandmother",
        "why": "from WHOM? My grandmother. An object can be a person."
      },
      {
        "kind": "mc",
        "prompt": "What is the OBJECT of the preposition?  “The trail goes through the tall pines.”",
        "options": [
          "trail",
          "goes",
          "tall",
          "pines"
        ],
        "answer": "pines",
        "why": "through WHAT? The pines. “tall” is only a describing word inside the phrase."
      },
      {
        "kind": "mc",
        "prompt": "In “The plane flew over,” the word OVER is —",
        "options": [
          "a preposition",
          "an adverb",
          "a noun",
          "a verb"
        ],
        "answer": "an adverb",
        "why": "Nothing follows it, so there is no object. A preposition MUST have an object; with nothing after it, the word is an adverb."
      },
      {
        "kind": "mc",
        "prompt": "In “The plane flew over the lake,” the word OVER is —",
        "options": [
          "a preposition",
          "an adverb",
          "a conjunction",
          "an adjective"
        ],
        "answer": "a preposition",
        "why": "Now it has an object — the lake — so it is a preposition and “over the lake” is the phrase. Same word, different job."
      },
      {
        "kind": "mc",
        "prompt": "Which one of these is a preposition?",
        "options": [
          "slowly",
          "beneath",
          "because",
          "although"
        ],
        "answer": "beneath",
        "why": "beneath is on her list. because and although join clauses — they are conjunctions. slowly is an adverb."
      },
      {
        "kind": "mc",
        "prompt": "Which one of these is a preposition?",
        "options": [
          "however",
          "versus",
          "therefore",
          "instead"
        ],
        "answer": "versus",
        "why": "versus is on her list. The other three are all connecting or transition words, not prepositions."
      },
      {
        "kind": "mc",
        "prompt": "Which one of these is a preposition?",
        "options": [
          "nevertheless",
          "meanwhile",
          "despite",
          "otherwise"
        ],
        "answer": "despite",
        "why": "despite is on her list — despite the rain."
      },
      {
        "kind": "multi",
        "prompt": "Mark ALL the prepositional phrases.  “After the game, we ate pizza at the park.”",
        "options": [
          "After the game",
          "we ate pizza",
          "ate pizza at",
          "at the park"
        ],
        "answers": [
          "After the game",
          "at the park"
        ],
        "why": "TWO of them. A sentence can hold more than one phrase — keep reading to the end."
      },
      {
        "kind": "multi",
        "prompt": "Mark ALL the prepositional phrases.  “The cat under the porch ran across the yard.”",
        "options": [
          "The cat under",
          "under the porch",
          "ran across",
          "across the yard"
        ],
        "answers": [
          "under the porch",
          "across the yard"
        ],
        "why": "TWO. A phrase starts at the preposition and ends at its object — it never swallows the word in front of it."
      },
      {
        "kind": "multi",
        "prompt": "Mark ALL the prepositional phrases.  “During the storm, branches fell onto the roof of the shed.”",
        "options": [
          "During the storm",
          "branches fell",
          "onto the roof",
          "fell onto",
          "of the shed"
        ],
        "answers": [
          "During the storm",
          "onto the roof",
          "of the shed"
        ],
        "why": "THREE. Phrases can sit right next to each other — “of the shed” is its own phrase describing the roof."
      },
      {
        "kind": "multi",
        "prompt": "Mark ALL the prepositional phrases.  “Without a word, she walked through the door and into the hall.”",
        "options": [
          "Without a word",
          "she walked",
          "through the door",
          "and into",
          "into the hall"
        ],
        "answers": [
          "Without a word",
          "through the door",
          "into the hall"
        ],
        "why": "THREE. “and” joins the last two phrases but is not part of either one."
      },
      {
        "kind": "multi",
        "prompt": "Which of these are on the preposition list? Check ALL that apply.",
        "options": [
          "amid",
          "almost",
          "among",
          "always",
          "aboard"
        ],
        "answers": [
          "amid",
          "among",
          "aboard"
        ],
        "why": "THREE. almost and always are adverbs — they look similar but never take an object."
      },
      {
        "kind": "tf",
        "prompt": "Every prepositional phrase ends with a noun or a pronoun.",
        "answer": true,
        "why": "That last noun or pronoun is the object of the preposition."
      },
      {
        "kind": "tf",
        "prompt": "A preposition can stand alone with nothing after it.",
        "answer": false,
        "why": "With nothing after it, it has no object — and then it is working as an adverb, not a preposition."
      },
      {
        "kind": "tf",
        "prompt": "The subject of a sentence is never inside a prepositional phrase.",
        "answer": true,
        "why": "That is why crossing out the phrases first makes the subject and verb easy to find."
      },
      {
        "kind": "tf",
        "prompt": "A prepositional phrase can contain describing words between the preposition and its object.",
        "answer": true,
        "why": "“on the kitchen counter” — the and kitchen both sit inside the phrase."
      }
    ],
    "extras": [
      {
        "prompt": "What two parts must every prepositional phrase have?",
        "answer": "A preposition to start it, and an object — a noun or pronoun — to end it. Describing words can sit in between: on the kitchen counter."
      },
      {
        "prompt": "How do you tell a preposition from an adverb?",
        "answer": "Say the word and then ask “what?” or “whom?” If a noun or pronoun answers, it is a preposition. If nothing answers, it is an adverb. “The plane flew over.” — over what? Nothing. Adverb. “The plane flew over the lake.” — over what? The lake. Preposition."
      },
      {
        "prompt": "Name ten prepositions without looking at the list.",
        "answer": "Any ten from her sheet — for example: aboard, about, above, across, after, against, along, among, around, at. The list runs alphabetically from aboard to without."
      },
      {
        "prompt": "Find EVERY prepositional phrase: “In the morning, the team from Brownsburg practiced on the field behind the school.”",
        "answer": "Four of them: in the morning, from Brownsburg, on the field, behind the school."
      },
      {
        "prompt": "Why does crossing out the prepositional phrases help you find the subject and the verb?",
        "answer": "Because the subject is never inside a prepositional phrase. Cross them out and whatever is left is the skeleton of the sentence. “The team (from Brownsburg) practiced” — team practiced."
      },
      {
        "prompt": "Some words can be prepositions OR something else. Name a few and say how you tell.",
        "answer": "but, as, since, than, for, like, past. If the word takes an object right after it, it is a preposition (“everyone but Jonathan”). If it joins two whole ideas instead, it is a conjunction (“I ran but I was late”)."
      },
      {
        "prompt": "What is the object of the preposition in “She waited outside the crowded gym”?",
        "answer": "gym. “outside the crowded gym” is the phrase; “crowded” only describes the object."
      }
    ],
    "drills": [
      "mconly",
      "multionly",
      "extras",
      "match"
    ],
    "rival": "Adverb Athletic",
    "matchLength": 8
  },
  {
    "id": "ela-spelling-4",
    "subject": "ela",
    "title": "Spelling List 4",
    "added": "2026-09-27",
    "quiz": "2026-10-08",
    "note": "Test Thursday 10/8. Nine of the twenty are i-before-e words — that is what the list is really testing.",
    "type": "bundle",
    "spellWords": [
      "seize",
      "weird",
      "grief",
      "receipt",
      "disbelief",
      "received",
      "believers",
      "sovereign",
      "foreigner",
      "traction",
      "competitive",
      "inquire",
      "couple",
      "sought",
      "though",
      "thoroughly",
      "throughout",
      "announcements",
      "extraordinary",
      "selection"
    ],
    "questions": [
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "seize",
          "sieze",
          "seiz",
          "seaze"
        ],
        "answer": "seize",
        "why": "\"seize\" is the one on her list. Breaks the rule — EI with no C in front. One of the ones you just have to know."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "weard",
          "weird",
          "wierd",
          "werid"
        ],
        "answer": "weird",
        "why": "\"weird\" is the one on her list. Breaks the rule — WE-IRD, EI with no C. 'We are weird' keeps the E before the I."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "greef",
          "griefe",
          "grief",
          "greif"
        ],
        "answer": "grief",
        "why": "\"grief\" is the one on her list. Follows the rule — I before E."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "reciept",
          "receit",
          "recipt",
          "receipt"
        ],
        "answer": "receipt",
        "why": "\"receipt\" is the one on her list. I before E EXCEPT after C — so CEI. And it keeps a silent P."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "disbelief",
          "disbeleif",
          "disbelef",
          "disbeleaf"
        ],
        "answer": "disbelief",
        "why": "\"disbelief\" is the one on her list. Follows the rule — I before E, same as 'belief'."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "receved",
          "received",
          "recieved",
          "receieved"
        ],
        "answer": "received",
        "why": "\"received\" is the one on her list. Except after C — CEI, same as 'receipt'."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "belivers",
          "believors",
          "believers",
          "beleivers"
        ],
        "answer": "believers",
        "why": "\"believers\" is the one on her list. Follows the rule — I before E."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "soveriegn",
          "sovreign",
          "soverign",
          "sovereign"
        ],
        "answer": "sovereign",
        "why": "\"sovereign\" is the one on her list. Breaks the rule — EI, no C. Think SOVER-EIGN."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "foreigner",
          "foriegner",
          "foreginer",
          "forigner"
        ],
        "answer": "foreigner",
        "why": "\"foreigner\" is the one on her list. Breaks the rule — EI, no C. Think FOR-EIGN-ER."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "trackion",
          "traction",
          "tracktion",
          "tractoin"
        ],
        "answer": "traction",
        "why": "\"traction\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "compeditive",
          "competitve",
          "competitive",
          "competative"
        ],
        "answer": "competitive",
        "why": "\"competitive\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "inquier",
          "inqure",
          "inquyre",
          "inquire"
        ],
        "answer": "inquire",
        "why": "\"inquire\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "couple",
          "cuople",
          "cupple",
          "coople"
        ],
        "answer": "couple",
        "why": "\"couple\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "soght",
          "sought",
          "sougt",
          "saught"
        ],
        "answer": "sought",
        "why": "\"sought\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "thouh",
          "thouge",
          "though",
          "thogh"
        ],
        "answer": "though",
        "why": "\"though\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "thouroughly",
          "thorougly",
          "thoroughley",
          "thoroughly"
        ],
        "answer": "thoroughly",
        "why": "\"thoroughly\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "throughout",
          "throuhout",
          "throughtout",
          "thruoghout"
        ],
        "answer": "throughout",
        "why": "\"throughout\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "annoucements",
          "announcements",
          "anouncements",
          "announcments"
        ],
        "answer": "announcements",
        "why": "\"announcements\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "extraordinery",
          "exraordinary",
          "extraordinary",
          "extrordinary"
        ],
        "answer": "extraordinary",
        "why": "\"extraordinary\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "selction",
          "seleciton",
          "selecton",
          "selection"
        ],
        "answer": "selection",
        "why": "\"selection\" is the one on her list."
      },
      {
        "kind": "multi",
        "prompt": "Which of these list words BREAK the “i before e except after c” rule? Check ALL that apply.",
        "options": [
          "seize",
          "grief",
          "weird",
          "believers",
          "sovereign",
          "foreigner"
        ],
        "answers": [
          "seize",
          "weird",
          "sovereign",
          "foreigner"
        ],
        "why": "Four of them. seize, weird, sovereign and foreigner all put E before I with no C in front. grief and believers follow the rule."
      },
      {
        "kind": "multi",
        "prompt": "Which list words follow “except after C” — the C-E-I spelling? Check ALL that apply.",
        "options": [
          "receipt",
          "received",
          "grief",
          "disbelief",
          "seize"
        ],
        "answers": [
          "receipt",
          "received"
        ],
        "why": "Both come after a C, so CEI. grief and disbelief have no C, so I comes first. seize just breaks the rule."
      }
    ],
    "drills": [
      "spell",
      "mconly",
      "multionly"
    ]
  },
  {
    "id": "hist-israel-map",
    "subject": "history",
    "title": "Israel Map Test",
    "added": "2026-10-03",
    "quiz": "2026-10-08",
    "note": "Test Thursday 10/8. Name it on the map uses the actual sheet — same blanks, same word bank. Do that one first.",
    "type": "bundle",
    "words": [
      {
        "word": "Mediterranean Sea",
        "meaning": "The large sea along the entire WEST coast. Everything on the map drains toward it."
      },
      {
        "word": "Jordan River",
        "meaning": "The river running north to south down the middle, from the Sea of Galilee down to the Dead Sea. It separates the two kingdoms from the land east of it."
      },
      {
        "word": "Israel",
        "meaning": "The NORTHERN kingdom after the split. The green area holding Megiddo, Dothan and Shiloh."
      },
      {
        "word": "Judah",
        "meaning": "The SOUTHERN kingdom after the split. The shaded area holding Bethlehem, Hebron and Beersheba."
      },
      {
        "word": "Samaria",
        "meaning": "Capital of the NORTHERN kingdom, Israel. Marked with the capital symbol, west of the Jordan and north of Bethel."
      },
      {
        "word": "Jerusalem",
        "meaning": "Capital of the SOUTHERN kingdom, Judah. Marked with the capital symbol, just north of Bethlehem and west of Jericho."
      },
      {
        "word": "Egypt — ORANGE",
        "meaning": "Modern map. The large country in the south-west, on the far side of the Red Sea and the Sinai."
      },
      {
        "word": "Israel — BLUE",
        "meaning": "Modern map. The small country on the eastern Mediterranean coast, between Lebanon and Egypt."
      },
      {
        "word": "Lebanon — YELLOW",
        "meaning": "Modern map. The small country directly NORTH of Israel, on the coast."
      },
      {
        "word": "Jordan — BROWN",
        "meaning": "Modern map. The country directly EAST of Israel, across the Jordan River."
      },
      {
        "word": "Syria — PURPLE",
        "meaning": "Modern map. North-east of Israel, above Jordan and west of Iraq."
      },
      {
        "word": "Iraq — GREEN",
        "meaning": "Modern map. East of Syria and Jordan, at the top of the Persian Gulf."
      },
      {
        "word": "Saudi Arabia — RED",
        "meaning": "Modern map. The biggest country on the map, filling the whole peninsula south of Jordan and Iraq."
      }
    ],
    "questions": [
      {
        "kind": "mc",
        "prompt": "ANCIENT MAP — which body of water forms the entire western border?",
        "options": [
          "The Dead Sea",
          "The Sea of Galilee",
          "The Mediterranean Sea",
          "The Red Sea"
        ],
        "answer": "The Mediterranean Sea",
        "why": "It runs the full length of the west coast, past Tyre, Joppa, Ashkelon and Gaza."
      },
      {
        "kind": "mc",
        "prompt": "ANCIENT MAP — which river runs from the Sea of Galilee down to the Dead Sea?",
        "options": [
          "The Nile",
          "The Jordan River",
          "The Euphrates",
          "The Tigris"
        ],
        "answer": "The Jordan River",
        "why": "North to south down the middle of the map. The Sea of Galilee feeds it and the Dead Sea is where it ends."
      },
      {
        "kind": "mc",
        "prompt": "ANCIENT MAP — which was the NORTHERN kingdom?",
        "options": [
          "Judah",
          "Israel",
          "Philistia",
          "Phoenicia"
        ],
        "answer": "Israel",
        "why": "Israel is north, Judah is south. Remember it by the capitals: Samaria up top, Jerusalem down below."
      },
      {
        "kind": "mc",
        "prompt": "ANCIENT MAP — which was the SOUTHERN kingdom?",
        "options": [
          "Israel",
          "Samaria",
          "Judah",
          "Moab"
        ],
        "answer": "Judah",
        "why": "Judah holds Bethlehem, Hebron, Beersheba and En-gedi."
      },
      {
        "kind": "mc",
        "prompt": "ANCIENT MAP — what was the capital of the northern kingdom?",
        "options": [
          "Jerusalem",
          "Samaria",
          "Shiloh",
          "Megiddo"
        ],
        "answer": "Samaria",
        "why": "Samaria is the capital of Israel in the north. Both capitals are marked with the same little capital symbol, so go by position."
      },
      {
        "kind": "mc",
        "prompt": "ANCIENT MAP — what was the capital of Judah?",
        "options": [
          "Samaria",
          "Hebron",
          "Bethlehem",
          "Jerusalem"
        ],
        "answer": "Jerusalem",
        "why": "Jerusalem sits just north of Bethlehem and west of Jericho."
      },
      {
        "kind": "mc",
        "prompt": "ANCIENT MAP — Bethlehem, Hebron and Beersheba are all in which kingdom?",
        "options": [
          "Israel",
          "Judah",
          "Philistia",
          "Edom"
        ],
        "answer": "Judah",
        "why": "All three sit in the southern shaded area."
      },
      {
        "kind": "mc",
        "prompt": "ANCIENT MAP — Megiddo, Dothan and Shiloh are all in which kingdom?",
        "options": [
          "Judah",
          "Israel",
          "Moab",
          "Phoenicia"
        ],
        "answer": "Israel",
        "why": "All three sit in the northern green area."
      },
      {
        "kind": "mc",
        "prompt": "ANCIENT MAP — which is further NORTH?",
        "options": [
          "Jerusalem",
          "Samaria",
          "Bethlehem",
          "Hebron"
        ],
        "answer": "Samaria",
        "why": "Samaria is in the northern kingdom. The other three are all in Judah, in the south."
      },
      {
        "kind": "mc",
        "prompt": "MODERN MAP — what colour is Egypt?",
        "options": [
          "Orange",
          "Red",
          "Yellow",
          "Green"
        ],
        "answer": "Orange",
        "why": "Egypt is ORANGE."
      },
      {
        "kind": "mc",
        "prompt": "MODERN MAP — what colour is Israel?",
        "options": [
          "Green",
          "Blue",
          "Purple",
          "Brown"
        ],
        "answer": "Blue",
        "why": "Israel is BLUE."
      },
      {
        "kind": "mc",
        "prompt": "MODERN MAP — what colour is Lebanon?",
        "options": [
          "Brown",
          "Purple",
          "Yellow",
          "Red"
        ],
        "answer": "Yellow",
        "why": "Lebanon is YELLOW. It is the small one directly north of Israel."
      },
      {
        "kind": "mc",
        "prompt": "MODERN MAP — what colour is Jordan?",
        "options": [
          "Brown",
          "Orange",
          "Green",
          "Blue"
        ],
        "answer": "Brown",
        "why": "Jordan is BROWN. Jordan and Egypt are the two easiest to mix up, so pair them in your head: Jordan BROWN, Egypt ORANGE."
      },
      {
        "kind": "mc",
        "prompt": "MODERN MAP — what colour is Syria?",
        "options": [
          "Red",
          "Yellow",
          "Purple",
          "Brown"
        ],
        "answer": "Purple",
        "why": "Syria is PURPLE."
      },
      {
        "kind": "mc",
        "prompt": "MODERN MAP — what colour is Iraq?",
        "options": [
          "Green",
          "Blue",
          "Red",
          "Orange"
        ],
        "answer": "Green",
        "why": "Iraq is GREEN."
      },
      {
        "kind": "mc",
        "prompt": "MODERN MAP — what colour is Saudi Arabia?",
        "options": [
          "Purple",
          "Brown",
          "Yellow",
          "Red"
        ],
        "answer": "Red",
        "why": "Saudi Arabia is RED. It is the biggest country on the map, so the red block is hard to miss."
      },
      {
        "kind": "mc",
        "prompt": "MODERN MAP — which country is directly NORTH of Israel?",
        "options": [
          "Jordan",
          "Lebanon",
          "Syria",
          "Egypt"
        ],
        "answer": "Lebanon",
        "why": "Lebanon sits on the coast right above Israel. Syria is north-east, further inland."
      },
      {
        "kind": "mc",
        "prompt": "MODERN MAP — which country is directly EAST of Israel?",
        "options": [
          "Iraq",
          "Saudi Arabia",
          "Jordan",
          "Syria"
        ],
        "answer": "Jordan",
        "why": "Straight across the Jordan River."
      },
      {
        "kind": "mc",
        "prompt": "MODERN MAP — which is the LARGEST country shown?",
        "options": [
          "Egypt",
          "Iraq",
          "Saudi Arabia",
          "Syria"
        ],
        "answer": "Saudi Arabia",
        "why": "It fills the whole peninsula south of Jordan and Iraq."
      },
      {
        "kind": "mc",
        "prompt": "MODERN MAP — which country is west of Israel, across the Sinai Peninsula?",
        "options": [
          "Libya",
          "Egypt",
          "Jordan",
          "Lebanon"
        ],
        "answer": "Egypt",
        "why": "Egypt is across the Sinai to the south-west."
      },
      {
        "kind": "multi",
        "prompt": "ANCIENT MAP — which of these belong to the NORTHERN kingdom of Israel? Check ALL that apply.",
        "options": [
          "Samaria",
          "Megiddo",
          "Hebron",
          "Shiloh",
          "Beersheba"
        ],
        "answers": [
          "Samaria",
          "Megiddo",
          "Shiloh"
        ],
        "why": "THREE of them. Hebron and Beersheba are both down in Judah."
      },
      {
        "kind": "multi",
        "prompt": "MODERN MAP — which countries BORDER Israel on this map? Check ALL that apply.",
        "options": [
          "Lebanon",
          "Syria",
          "Jordan",
          "Egypt",
          "Iraq"
        ],
        "answers": [
          "Lebanon",
          "Syria",
          "Jordan",
          "Egypt"
        ],
        "why": "FOUR. Iraq does not touch Israel — Jordan and Syria are in between."
      },
      {
        "kind": "multi",
        "prompt": "Which six things do you have to label on the ANCIENT map? Check ALL that apply.",
        "options": [
          "Mediterranean Sea",
          "Jordan River",
          "Jerusalem",
          "Samaria",
          "Judah",
          "Israel",
          "Egypt",
          "Dead Sea"
        ],
        "answers": [
          "Mediterranean Sea",
          "Jordan River",
          "Jerusalem",
          "Samaria",
          "Judah",
          "Israel"
        ],
        "why": "SIX. Egypt belongs to the other map, and the Dead Sea is already printed on the sheet."
      },
      {
        "kind": "tf",
        "prompt": "On the ancient map, Israel is the northern kingdom and Judah is the southern kingdom.",
        "answer": true,
        "why": "North is Israel, south is Judah."
      },
      {
        "kind": "tf",
        "prompt": "Jerusalem was the capital of the northern kingdom.",
        "answer": false,
        "why": "Jerusalem was the capital of JUDAH in the south. Samaria was the northern capital."
      },
      {
        "kind": "tf",
        "prompt": "The Jordan River flows into the Dead Sea.",
        "answer": true,
        "why": "It runs from the Sea of Galilee in the north down into the Dead Sea."
      }
    ],
    "extras": [
      {
        "prompt": "Name the six things you have to label on the ancient Israel map.",
        "answer": "Mediterranean Sea, Jordan River, Jerusalem, Samaria, Judah, Israel."
      },
      {
        "prompt": "Point to where each one goes on the ancient map, out loud.",
        "answer": "Mediterranean Sea along the whole west coast. Jordan River down the middle, from the Sea of Galilee to the Dead Sea. Israel the northern region. Judah the southern region. Samaria the capital up in Israel. Jerusalem the capital down in Judah, just above Bethlehem."
      },
      {
        "prompt": "How do you keep Samaria and Jerusalem straight?",
        "answer": "Samaria is the capital of the northern kingdom and Jerusalem is the capital of the southern kingdom. Both are marked with the same capital symbol on the map, so position is the only way to tell them apart. Samaria is up by Shiloh; Jerusalem is down by Bethlehem."
      },
      {
        "prompt": "Say all seven country colours for the modern map, from memory.",
        "answer": "Egypt orange, Israel blue, Lebanon yellow, Jordan brown, Syria purple, Iraq green, Saudi Arabia red."
      },
      {
        "prompt": "Which two colours are easiest to mix up, and how will you remember?",
        "answer": "Jordan brown and Egypt orange. Pair them deliberately: Jordan is BROWN and sits east of Israel; Egypt is ORANGE and sits south-west across the Sinai."
      },
      {
        "prompt": "Starting at Israel on the modern map, name the neighbours going clockwise.",
        "answer": "Lebanon to the north, Syria to the north-east, Jordan to the east, and Egypt to the south-west. Iraq and Saudi Arabia are further out and do not touch Israel."
      }
    ],
    "drills": [
      "maplabel",
      "meaning",
      "mconly",
      "extras"
    ],
    "rival": "Philistia FC",
    "matchLength": 8,
    "maps": [
      {
        "id": "ancient",
        "title": "Ancient Israel",
        "src": "data:image/jpeg;base64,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",
        "w": 429,
        "h": 689,
        "bank": [
          "Mediterranean Sea",
          "Jordan River",
          "Jerusalem",
          "Samaria",
          "Judah",
          "Israel"
        ],
        "blanks": [
          {
            "x": 29,
            "y": 59,
            "w": 131,
            "h": 33,
            "answer": "Mediterranean Sea",
            "why": "The big water on the WEST, past Tyre, Joppa, Ashkelon and Gaza."
          },
          {
            "x": 217,
            "y": 159,
            "w": 54,
            "h": 22,
            "answer": "Israel",
            "why": "The NORTHERN kingdom — the green area with Megiddo, Dothan and Shiloh."
          },
          {
            "x": 258,
            "y": 186,
            "w": 17,
            "h": 101,
            "answer": "Jordan River",
            "why": "The tall narrow blank follows the river down from the Sea of Galilee to the Dead Sea."
          },
          {
            "x": 151,
            "y": 255,
            "w": 67,
            "h": 21,
            "answer": "Samaria",
            "why": "Capital of the northern kingdom. It has the little capital symbol beside it, up near Shiloh."
          },
          {
            "x": 227,
            "y": 357,
            "w": 95,
            "h": 16,
            "answer": "Jerusalem",
            "why": "Capital of Judah. Also marked with the capital symbol, just above Bethlehem and west of Jericho."
          },
          {
            "x": 95,
            "y": 511,
            "w": 64,
            "h": 25,
            "answer": "Judah",
            "why": "The SOUTHERN kingdom — the shaded area with Hebron, Beersheba and En-gedi."
          }
        ]
      },
      {
        "id": "modern",
        "title": "The Middle East today",
        "src": "data:image/jpeg;base64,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",
        "w": 474,
        "h": 412,
        "bank": [
          "Egypt",
          "Israel",
          "Lebanon",
          "Jordan",
          "Syria",
          "Iraq",
          "Saudi Arabia"
        ],
        "blanks": [
          {
            "x": 85,
            "y": 158,
            "pin": true,
            "answer": "Egypt",
            "fill": "#F0932B",
            "labelW": 52,
            "prompt": "Which country is this pin on?",
            "why": "Colour it ORANGE.",
            "labelDx": 12
          },
          {
            "x": 173,
            "y": 106,
            "pin": true,
            "answer": "Israel",
            "fill": "#4A90D9",
            "labelW": 46,
            "prompt": "Which country is this pin on?",
            "why": "Colour it BLUE.",
            "labelDx": -57,
            "labelDy": 14
          },
          {
            "x": 180,
            "y": 70,
            "pin": true,
            "answer": "Lebanon",
            "fill": "#F2D230",
            "labelW": 62,
            "prompt": "Which country is this pin on?",
            "why": "Colour it YELLOW. The small one right above Israel on the coast.",
            "labelDx": -73,
            "labelDy": -10
          },
          {
            "x": 203,
            "y": 115,
            "pin": true,
            "answer": "Jordan",
            "fill": "#8A5A2B",
            "labelW": 54,
            "prompt": "Which country is this pin on?",
            "why": "Colour it BROWN. Straight east of Israel.",
            "labelDx": 12,
            "labelDy": 16
          },
          {
            "x": 219,
            "y": 56,
            "pin": true,
            "answer": "Syria",
            "fill": "#8E5BB5",
            "labelW": 46,
            "prompt": "Which country is this pin on?",
            "why": "Colour it PURPLE. North-east, above Jordan.",
            "labelDx": 12,
            "labelDy": -12
          },
          {
            "x": 285,
            "y": 90,
            "pin": true,
            "answer": "Iraq",
            "fill": "#3FA45B",
            "labelW": 38,
            "prompt": "Which country is this pin on?",
            "why": "Colour it GREEN. East of Syria, at the top of the Gulf.",
            "labelDx": 12
          },
          {
            "x": 285,
            "y": 232,
            "pin": true,
            "answer": "Saudi Arabia",
            "fill": "#D64033",
            "labelW": 92,
            "prompt": "Which country is this pin on?",
            "why": "Colour it RED. The biggest country on the map.",
            "labelDx": 12
          }
        ],
        "pinR": 8
      }
    ]
  },
  {
    "id": "hist-israel-vocab",
    "subject": "history",
    "title": "Ancient Israel Vocab — Part 2",
    "added": "2026-10-03",
    "quiz": "2026-10-13",
    "note": "Test Tuesday 10/13. Part 2, and nobody told us which of the thirty terms were on Part 1 — so all thirty are in here. Match Day first, then true-or-fix-the-word.",
    "type": "bundle",
    "words": [
      {
        "word": "Abraham",
        "meaning": "Patriarch called by God; father of the Hebrew nation."
      },
      {
        "word": "Isaac",
        "meaning": "Son of Abraham and Sarah; father of Jacob."
      },
      {
        "word": "Jacob / Israel",
        "meaning": "Son of Isaac whose name was changed to Israel; father of the 12 tribes of Israel."
      },
      {
        "word": "Moses",
        "meaning": "Leader who delivered the Israelites from Egypt and received the law at Mt. Sinai."
      },
      {
        "word": "Joseph",
        "meaning": "Son of Jacob sold into slavery in Egypt, who later rose to power and saved his family during a famine."
      },
      {
        "word": "Joshua",
        "meaning": "Leader who succeeded Moses and led the Israelites into the Promised Land."
      },
      {
        "word": "Samuel",
        "meaning": "The last judge and a prophet of Israel who anointed the first two kings."
      },
      {
        "word": "David",
        "meaning": "Israel's second and greatest king, known for establishing Jerusalem as the capital."
      },
      {
        "word": "Solomon",
        "meaning": "King of Israel known for his wisdom and for building the first Temple."
      },
      {
        "word": "Jeroboam",
        "meaning": "First king of the northern kingdom of Israel after the kingdom split."
      },
      {
        "word": "Nebuchadnezzar",
        "meaning": "Babylonian king who conquered Judah and exiled the Jewish people."
      },
      {
        "word": "Esther",
        "meaning": "Jewish queen of Persia who saved her people from a plot to destroy them."
      },
      {
        "word": "Antiochus IV",
        "meaning": "Seleucid ruler who desecrated the Jewish Temple and sparked the Maccabean Revolt."
      },
      {
        "word": "Abrahamic Covenant",
        "meaning": "God's promise that Abraham's descendants would become a great nation and bless all families of the earth."
      },
      {
        "word": "Israel (term)",
        "meaning": "The nation God made from Jacob's descendants; also the name of the Northern Kingdom after the split."
      },
      {
        "word": "Mosaic Covenant",
        "meaning": "Conditional laws given at Mt. Sinai with blessings for obedience and curses for disobedience."
      },
      {
        "word": "Monotheism",
        "meaning": "The belief in one true God (Yahweh)."
      },
      {
        "word": "Passover",
        "meaning": "A celebration honoring the Lord's deliverance of the Israelites from slavery in Egypt."
      },
      {
        "word": "Exodus",
        "meaning": "The Israelites' departure from Egypt."
      },
      {
        "word": "Tabernacle",
        "meaning": "The portable place of worship used in the wilderness, symbolizing God's presence with the people."
      },
      {
        "word": "Yahweh",
        "meaning": "The Hebrew name for the one true God."
      },
      {
        "word": "Atonement",
        "meaning": "The restoration of the broken relationship between God and people."
      },
      {
        "word": "Judas Maccabeus",
        "meaning": "Leader of the Jewish revolt against the Seleucids in the 2nd century BC."
      },
      {
        "word": "Hanukkah",
        "meaning": "The 8-day celebration marking the Maccabean rededication of the Temple."
      },
      {
        "word": "Diaspora",
        "meaning": "The intentional scattering of the Israelites into foreign nations."
      },
      {
        "word": "New Covenant",
        "meaning": "Agreement in which God promised to give His Holy Spirit and transform the hearts of His people."
      },
      {
        "word": "Assimilate",
        "meaning": "To absorb into a culture."
      },
      {
        "word": "Samaritans",
        "meaning": "People in the northern kingdom of Israel; descendants of conquered peoples who intermarried with Israelites."
      },
      {
        "word": "Septuagint",
        "meaning": "The historical Greek translation of the Old Testament Scriptures."
      },
      {
        "word": "Synagogue / Rabbi",
        "meaning": "A local house of prayer and scripture reading, and the Jewish teacher leading it."
      }
    ],
    "questions": [
      {
        "kind": "correct",
        "prompt": "Abraham was the father of the Hebrew nation.",
        "underlined": "Abraham",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "The patriarch God called. The line runs Abraham, Isaac, Jacob."
      },
      {
        "kind": "correct",
        "prompt": "Isaac was the son of Jacob and Sarah.",
        "underlined": "Jacob",
        "answer": false,
        "correction": "Abraham",
        "options": [
          "Abraham",
          "Jacob",
          "Joseph",
          "Moses"
        ],
        "why": "Isaac is the son of ABRAHAM and Sarah, and the father of Jacob. Keep the order: Abraham, Isaac, Jacob."
      },
      {
        "kind": "correct",
        "prompt": "Jacob's name was changed to Israel.",
        "underlined": "Israel",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "And his descendants became the 12 tribes of Israel."
      },
      {
        "kind": "correct",
        "prompt": "Moses received the law at Mt. Ararat.",
        "underlined": "Ararat",
        "answer": false,
        "correction": "Sinai",
        "options": [
          "Sinai",
          "Ararat",
          "Carmel",
          "Nebo"
        ],
        "why": "Mt. SINAI. Ararat is where the ark came to rest, which is a different story entirely."
      },
      {
        "kind": "correct",
        "prompt": "Joseph was sold into slavery in Babylon.",
        "underlined": "Babylon",
        "answer": false,
        "correction": "Egypt",
        "options": [
          "Egypt",
          "Babylon",
          "Persia",
          "Assyria"
        ],
        "why": "EGYPT. He rose to power there and saved his family during the famine."
      },
      {
        "kind": "correct",
        "prompt": "Joshua succeeded Moses and led the Israelites into the Promised Land.",
        "underlined": "Joshua",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Moses led them OUT of Egypt; Joshua led them IN to the Promised Land."
      },
      {
        "kind": "correct",
        "prompt": "Samuel was the first judge of Israel.",
        "underlined": "first",
        "answer": false,
        "correction": "last",
        "options": [
          "last",
          "first",
          "greatest",
          "youngest"
        ],
        "why": "The LAST judge, and a prophet. He anointed the first two kings, Saul and David."
      },
      {
        "kind": "correct",
        "prompt": "David established Jerusalem as the capital.",
        "underlined": "Jerusalem",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Israel's second and greatest king."
      },
      {
        "kind": "correct",
        "prompt": "Solomon built the first Temple.",
        "underlined": "Solomon",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Known for his wisdom and for the Temple."
      },
      {
        "kind": "correct",
        "prompt": "Jeroboam was the first king of the southern kingdom.",
        "underlined": "southern",
        "answer": false,
        "correction": "northern",
        "options": [
          "northern",
          "southern",
          "eastern",
          "united"
        ],
        "why": "NORTHERN. Jeroboam took the north, which kept the name Israel."
      },
      {
        "kind": "correct",
        "prompt": "Nebuchadnezzar was the Assyrian king who conquered Judah.",
        "underlined": "Assyrian",
        "answer": false,
        "correction": "Babylonian",
        "options": [
          "Babylonian",
          "Assyrian",
          "Persian",
          "Seleucid"
        ],
        "why": "BABYLONIAN. He conquered Judah and carried the people into exile."
      },
      {
        "kind": "correct",
        "prompt": "Esther was the Jewish queen of Egypt.",
        "underlined": "Egypt",
        "answer": false,
        "correction": "Persia",
        "options": [
          "Persia",
          "Egypt",
          "Babylon",
          "Greece"
        ],
        "why": "PERSIA. She saved her people from a plot to destroy them."
      },
      {
        "kind": "correct",
        "prompt": "Antiochus IV desecrated the Temple and sparked the Maccabean Revolt.",
        "underlined": "Antiochus IV",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "The Seleucid ruler. Judas Maccabeus led the revolt that followed."
      },
      {
        "kind": "correct",
        "prompt": "Monotheism is the belief in many gods.",
        "underlined": "many",
        "answer": false,
        "correction": "one",
        "options": [
          "one",
          "many",
          "no",
          "three"
        ],
        "why": "ONE true God, Yahweh. Poly means many; mono means one."
      },
      {
        "kind": "correct",
        "prompt": "The Tabernacle was a permanent place of worship.",
        "underlined": "permanent",
        "answer": false,
        "correction": "portable",
        "options": [
          "portable",
          "permanent",
          "stone",
          "hidden"
        ],
        "why": "PORTABLE. They carried it through the wilderness. The permanent one was Solomon's Temple."
      },
      {
        "kind": "correct",
        "prompt": "The Mosaic Covenant was unconditional.",
        "underlined": "unconditional",
        "answer": false,
        "correction": "conditional",
        "options": [
          "conditional",
          "unconditional",
          "temporary",
          "secret"
        ],
        "why": "CONDITIONAL, with blessings for obedience and curses for disobedience. The Abrahamic Covenant is the promise one."
      },
      {
        "kind": "correct",
        "prompt": "The Diaspora was the accidental scattering of the Israelites.",
        "underlined": "accidental",
        "answer": false,
        "correction": "intentional",
        "options": [
          "intentional",
          "accidental",
          "peaceful",
          "brief"
        ],
        "why": "INTENTIONAL scattering into foreign nations. That word is the whole definition."
      },
      {
        "kind": "correct",
        "prompt": "Passover honors the deliverance of the Israelites from slavery in Egypt.",
        "underlined": "Passover",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Deliverance from slavery. The Exodus is the departure itself."
      },
      {
        "kind": "correct",
        "prompt": "Hanukkah is an 8-day celebration marking the rededication of the Temple.",
        "underlined": "8-day",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Eight days, after the Maccabean rededication."
      },
      {
        "kind": "correct",
        "prompt": "The Septuagint is the Greek translation of the Old Testament.",
        "underlined": "Greek",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Greek translation of the Old Testament Scriptures."
      },
      {
        "kind": "correct",
        "prompt": "To assimilate means to absorb into a culture.",
        "underlined": "absorb",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Which is exactly what the Diaspora made happen."
      },
      {
        "kind": "correct",
        "prompt": "Atonement is the restoration of the broken relationship between God and people.",
        "underlined": "restoration",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Restoring what was broken."
      },
      {
        "kind": "multi",
        "prompt": "Which of these are COVENANTS? Check ALL that apply.",
        "options": [
          "Abrahamic Covenant",
          "Mosaic Covenant",
          "New Covenant",
          "Exodus",
          "Diaspora"
        ],
        "answers": [
          "Abrahamic Covenant",
          "Mosaic Covenant",
          "New Covenant"
        ],
        "why": "THREE. Abrahamic is the promise, Mosaic is the conditional law, New is the one about the Holy Spirit and changed hearts."
      },
      {
        "kind": "multi",
        "prompt": "Which of these are KINGS? Check ALL that apply.",
        "options": [
          "David",
          "Solomon",
          "Jeroboam",
          "Nebuchadnezzar",
          "Samuel",
          "Joshua"
        ],
        "answers": [
          "David",
          "Solomon",
          "Jeroboam",
          "Nebuchadnezzar"
        ],
        "why": "FOUR. Samuel was a judge and prophet; Joshua was a leader, not a king."
      },
      {
        "kind": "multi",
        "prompt": "Which terms belong to the MACCABEAN story? Check ALL that apply.",
        "options": [
          "Antiochus IV",
          "Judas Maccabeus",
          "Hanukkah",
          "Passover",
          "Esther"
        ],
        "answers": [
          "Antiochus IV",
          "Judas Maccabeus",
          "Hanukkah"
        ],
        "why": "THREE. Antiochus desecrated the Temple, Judas led the revolt, Hanukkah marks the rededication."
      },
      {
        "kind": "mc",
        "prompt": "Which word means the Israelites' DEPARTURE from Egypt?",
        "options": [
          "Passover",
          "Exodus",
          "Diaspora",
          "Atonement"
        ],
        "answer": "Exodus",
        "why": "Exodus is the leaving. Passover is the celebration of the deliverance. Easy pair to swap."
      },
      {
        "kind": "mc",
        "prompt": "Who were the Samaritans?",
        "options": [
          "Priests of the Temple",
          "Conquered peoples who intermarried with Israelites in the north",
          "Greek translators of the Scriptures",
          "Babylonian officials"
        ],
        "answer": "Conquered peoples who intermarried with Israelites in the north",
        "why": "People of the northern kingdom, descended from conquered peoples who intermarried with Israelites."
      },
      {
        "kind": "mc",
        "prompt": "What is a synagogue?",
        "options": [
          "The portable place of worship in the wilderness",
          "The first Temple in Jerusalem",
          "A local house of prayer and scripture reading",
          "A Greek translation of Scripture"
        ],
        "answer": "A local house of prayer and scripture reading",
        "why": "And the rabbi is the Jewish teacher who leads it. The portable one is the Tabernacle."
      },
      {
        "kind": "mc",
        "prompt": "Which covenant promised the Holy Spirit and transformed hearts?",
        "options": [
          "Abrahamic Covenant",
          "Mosaic Covenant",
          "New Covenant",
          "Davidic Covenant"
        ],
        "answer": "New Covenant",
        "why": "The New Covenant. Abrahamic is descendants and blessing; Mosaic is the law at Sinai."
      }
    ],
    "extras": [
      {
        "prompt": "Trace the family line from Abraham to the 12 tribes.",
        "answer": "Abraham, then his son Isaac, then Isaac's son Jacob. Jacob's name was changed to Israel, and his descendants became the 12 tribes of Israel."
      },
      {
        "prompt": "Name the three covenants and say what each one promised.",
        "answer": "Abrahamic: Abraham's descendants would become a great nation and bless all families of the earth. Mosaic: conditional laws at Mt. Sinai, blessings for obedience and curses for disobedience. New: God would give His Holy Spirit and transform the hearts of His people."
      },
      {
        "prompt": "What is the difference between Israel the person and Israel the kingdom?",
        "answer": "Israel the person is Jacob, renamed by God. Israel the kingdom is the nation made from his descendants, and after the split it is the name of the NORTHERN kingdom."
      },
      {
        "prompt": "Who led the Israelites out of Egypt, and who led them into the Promised Land?",
        "answer": "Moses led them out of Egypt and received the law at Mt. Sinai. Joshua succeeded him and led them into the Promised Land."
      },
      {
        "prompt": "What happened when the kingdom split?",
        "answer": "It broke into two. The northern kingdom kept the name Israel, with Jeroboam as its first king and Samaria as its capital. The southern kingdom was Judah, with Jerusalem as its capital."
      },
      {
        "prompt": "Who were the Samaritans and where did they come from?",
        "answer": "People of the northern kingdom of Israel, descended from conquered peoples who intermarried with Israelites after the north fell."
      },
      {
        "prompt": "Tell the Hanukkah story using three of the vocabulary terms.",
        "answer": "Antiochus IV, the Seleucid ruler, desecrated the Jewish Temple. Judas Maccabeus led the revolt against the Seleucids. Hanukkah is the 8-day celebration marking the rededication of the Temple."
      },
      {
        "prompt": "What is the Diaspora, and which word in the definition matters most?",
        "answer": "The scattering of the Israelites into foreign nations. The word that matters is INTENTIONAL — it was done on purpose, not by accident."
      },
      {
        "prompt": "Put these in order: Moses, David, Abraham, Judas Maccabeus, Joshua, Solomon.",
        "answer": "Abraham, Moses, Joshua, David, Solomon, Judas Maccabeus. Patriarch, then the Exodus, then the Promised Land, then the two great kings, then the Maccabean revolt much later."
      },
      {
        "prompt": "Which two terms are about Scripture itself, and what does each mean?",
        "answer": "Septuagint, the historical Greek translation of the Old Testament Scriptures. And synagogue, the local house of prayer and scripture reading, led by a rabbi."
      }
    ],
    "drills": [
      "match",
      "meaning",
      "corronly",
      "extras"
    ],
    "rival": "Babylon United",
    "matchLength": 8
  },
  {
    "id": "bible-john-15-6",
    "subject": "bible",
    "title": "John 15:6",
    "added": "2026-10-03",
    "quiz": "2026-10-09",
    "note": "Quiz Friday 10/9. Word for word, ESV. Picks up straight after 15:5, which he already knows.",
    "type": "verse",
    "reference": "John 15:6",
    "version": "ESV",
    "text": "If anyone does not abide in me, he is thrown away like a branch and withers; and the branches are gathered, thrown into the fire, and burned.",
    "assess": "quiz"
  },
  {
    "id": "sci-plant-cell",
    "subject": "science",
    "title": "Plant Cell Labelling Quiz",
    "added": "2026-10-06",
    "quiz": "2026-10-07",
    "note": "Quiz Wednesday 10/7. Labels taken from her answer key. Name it on the map uses his own sheet.",
    "type": "bundle",
    "maps": [
      {
        "id": "plantcell",
        "title": "Plant Cell",
        "src": "data:image/jpeg;base64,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",
        "w": 620,
        "h": 694,
        "bank": [
          "cell wall",
          "mitochondrion",
          "vacuole",
          "chloroplast",
          "cell membrane",
          "ribosomes",
          "endoplasmic reticulum",
          "nucleolus",
          "nucleus",
          "cytoplasm"
        ],
        "blanks": [
          {
            "answer": "cell wall",
            "x": 2,
            "y": 74,
            "w": 66,
            "h": 16,
            "why": "The thick dark green OUTER layer. Only plant cells have one. It provides support and keeps the cell rigid and firm.",
            "prompt": "Which label goes here? This line stops on the thick dark outer layer."
          },
          {
            "answer": "mitochondrion",
            "x": 2,
            "y": 153,
            "w": 80,
            "h": 16,
            "why": "The red bean-shaped one. It breaks down the cell’s food and releases energy."
          },
          {
            "answer": "vacuole",
            "x": 2,
            "y": 320,
            "w": 55,
            "h": 16,
            "why": "The huge pale blue space. Plant cells usually have one central vacuole, sometimes more than half the cell’s volume."
          },
          {
            "answer": "chloroplast",
            "x": 2,
            "y": 432,
            "w": 66,
            "h": 16,
            "why": "The striped green oval. It holds chlorophyll, which absorbs sunlight for photosynthesis. Animal cells do not have these."
          },
          {
            "answer": "cell membrane",
            "x": 128,
            "y": 44,
            "w": 100,
            "h": 16,
            "why": "The thin pale layer just INSIDE the cell wall. It controls what gets in and out.",
            "prompt": "Which label goes here? This line stops on the thin pale layer just inside the wall."
          },
          {
            "answer": "ribosomes",
            "x": 239,
            "y": 25,
            "w": 58,
            "h": 16,
            "why": "The tiny scattered dots. They make the proteins the cell needs by reading the code in the DNA."
          },
          {
            "answer": "endoplasmic reticulum",
            "x": 282,
            "y": 46,
            "w": 118,
            "h": 16,
            "why": "The folded blue ribbon network beside the nucleus. The cell’s transportation system."
          },
          {
            "answer": "nucleolus",
            "x": 405,
            "y": 63,
            "w": 66,
            "h": 16,
            "why": "The small dark purple circle in the MIDDLE of the nucleus.",
            "prompt": "Which label goes here? This line points into the dark middle of the nucleus."
          },
          {
            "answer": "nucleus",
            "x": 534,
            "y": 110,
            "w": 58,
            "h": 16,
            "why": "The big pink sphere, the control centre. This line points into the PINK part.",
            "prompt": "Which label goes here? This line points into the pink body, not the dark middle."
          },
          {
            "answer": "cytoplasm",
            "x": 316,
            "y": 669,
            "w": 64,
            "h": 16,
            "why": "The jelly filling the cell, where the organelles sit. This line comes up from the bottom into open green.",
            "prompt": "Which label goes here? This line comes up from the bottom of the page."
          }
        ]
      }
    ],
    "words": [
      {
        "word": "cell wall",
        "meaning": "The thick, rigid outer layer. Only plant cells have one. It supports the cell and keeps it firm."
      },
      {
        "word": "cell membrane",
        "meaning": "The thin layer just inside the cell wall that controls what enters and leaves."
      },
      {
        "word": "cytoplasm",
        "meaning": "The jelly-like filling of the cell, where the organelles sit."
      },
      {
        "word": "nucleus",
        "meaning": "The control centre of the cell. The large sphere."
      },
      {
        "word": "nucleolus",
        "meaning": "The small dark body inside the nucleus."
      },
      {
        "word": "vacuole",
        "meaning": "The large fluid-filled space. Plant cells usually have one central vacuole; it can hold more than half the cell’s volume, and when it shrinks the plant droops."
      },
      {
        "word": "chloroplast",
        "meaning": "Holds chlorophyll, a green pigment that absorbs energy from sunlight for photosynthesis. Animal cells do not have them."
      },
      {
        "word": "mitochondrion",
        "meaning": "Breaks down the cell’s food and releases energy."
      },
      {
        "word": "ribosomes",
        "meaning": "Small organelles along the ER. They make the proteins the cell needs by reading the code in the DNA."
      },
      {
        "word": "endoplasmic reticulum",
        "meaning": "The cell’s transportation system — passageways that let material move around the cell. Say EN-duh-PLAZ-mik rih-TIK-yuh-lum."
      }
    ],
    "drills": [
      "maplabel",
      "meaning"
    ],
    "assess": "quiz"
  },
  {
    "id": "bible-unit-3-test",
    "subject": "bible",
    "title": "Bible Unit 3 Test",
    "added": "2026-10-10",
    "quiz": "2026-10-15",
    "note": "Test Thursday 10/15. Twelve definitions plus the short answers. Watch the two pairs that swap: general vs special revelation, and transcendence vs immanence.",
    "type": "bundle",
    "words": [
      {
        "word": "Trinity",
        "meaning": "Three in one."
      },
      {
        "word": "truth",
        "meaning": "What matches reality as interpreted by God — how God sees it."
      },
      {
        "word": "goodness",
        "meaning": "That which is like God."
      },
      {
        "word": "beauty",
        "meaning": "Discovery and display of God's creational order."
      },
      {
        "word": "love",
        "meaning": "Liking, affection; my heart going out to something."
      },
      {
        "word": "God's glory",
        "meaning": "His amazing reputation and fame; the glowing magnificence that surrounds Him."
      },
      {
        "word": "general revelation",
        "meaning": "God reveals Himself to all men through creation."
      },
      {
        "word": "special revelation",
        "meaning": "God reveals Himself through the Scriptures and through Jesus."
      },
      {
        "word": "biblical theism",
        "meaning": "Belief in God that agrees with the Bible."
      },
      {
        "word": "transcendence",
        "meaning": "God is above all and superior to everything."
      },
      {
        "word": "immanence",
        "meaning": "God is actively involved in His creation, and in our lives."
      },
      {
        "word": "infinite",
        "meaning": "God has no beginning and no end; eternal in both directions, past and future."
      }
    ],
    "questions": [
      {
        "kind": "correct",
        "prompt": "The Trinity means three in one.",
        "underlined": "three in one",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Three in one."
      },
      {
        "kind": "correct",
        "prompt": "Truth is what matches reality as interpreted by people.",
        "underlined": "people",
        "answer": false,
        "correction": "God",
        "options": [
          "God",
          "people",
          "science",
          "the church"
        ],
        "why": "As interpreted by GOD — how God sees it. That is the whole point of the definition."
      },
      {
        "kind": "correct",
        "prompt": "Beauty is the discovery and display of God's creational order.",
        "underlined": "creational order",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Discovery AND display. Both halves."
      },
      {
        "kind": "correct",
        "prompt": "General revelation is God revealing Himself through the Scriptures.",
        "underlined": "Scriptures",
        "answer": false,
        "correction": "creation",
        "options": [
          "creation",
          "Scriptures",
          "Jesus",
          "prophets"
        ],
        "why": "GENERAL revelation is through CREATION, to all men. Through the Scriptures and Jesus is SPECIAL revelation. This is the pair most likely to get swapped."
      },
      {
        "kind": "correct",
        "prompt": "Special revelation is God revealing Himself through the Scriptures and through Jesus.",
        "underlined": "Scriptures and through Jesus",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Special revelation: the Scriptures and Jesus. General revelation: creation."
      },
      {
        "kind": "correct",
        "prompt": "Transcendence means God is actively involved in His creation.",
        "underlined": "actively involved in His creation",
        "answer": false,
        "correction": "above all and superior to everything",
        "options": [
          "above all and superior to everything",
          "actively involved in His creation",
          "three in one",
          "without beginning or end"
        ],
        "why": "TRANSCENDENCE is God above all and superior to everything. Being actively involved in His creation is IMMANENCE. The other pair that gets swapped."
      },
      {
        "kind": "correct",
        "prompt": "Immanence means God is actively involved in His creation and in our lives.",
        "underlined": "actively involved",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Immanence: God is in it, with us. Transcendence: God is above it."
      },
      {
        "kind": "correct",
        "prompt": "Biblical theism is belief in God that agrees with the Bible.",
        "underlined": "agrees with the Bible",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Belief in God that agrees with the Bible."
      },
      {
        "kind": "correct",
        "prompt": "Infinite means God has no beginning and no end.",
        "underlined": "no beginning and no end",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Eternal in BOTH directions, past and future. Not just no end."
      },
      {
        "kind": "correct",
        "prompt": "God's glory is His amazing reputation and fame.",
        "underlined": "reputation and fame",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "His reputation and fame, and the glowing magnificence that surrounds Him."
      },
      {
        "kind": "mc",
        "prompt": "Which word means “God is above all and superior to everything”?",
        "options": [
          "immanence",
          "transcendence",
          "infinite",
          "biblical theism"
        ],
        "answer": "transcendence",
        "why": "TRANS means across or beyond — God is beyond it all. Immanence is the opposite: God involved IN it."
      },
      {
        "kind": "mc",
        "prompt": "Which word means “God is actively involved in His creation”?",
        "options": [
          "transcendence",
          "Trinity",
          "immanence",
          "general revelation"
        ],
        "answer": "immanence",
        "why": "Immanence. Think of the word “remain” — God remains with His creation."
      },
      {
        "kind": "mc",
        "prompt": "God revealing Himself to all men THROUGH CREATION is —",
        "options": [
          "special revelation",
          "general revelation",
          "biblical theism",
          "God's glory"
        ],
        "answer": "general revelation",
        "why": "General, because everyone in general can see creation."
      },
      {
        "kind": "mc",
        "prompt": "God revealing Himself through the SCRIPTURES AND JESUS is —",
        "options": [
          "general revelation",
          "special revelation",
          "immanence",
          "truth"
        ],
        "answer": "special revelation",
        "why": "Special, because it is given specially, not just to everyone through nature."
      },
      {
        "kind": "mc",
        "prompt": "Why can't we be the standard for truth?",
        "options": [
          "Because we are limited, finite and sinful",
          "Because we have not read enough",
          "Because truth keeps changing",
          "Because only teachers can be"
        ],
        "answer": "Because we are limited, finite and sinful",
        "why": "God is the standard for truth because He IS the truth. We are limited, finite and sinful."
      },
      {
        "kind": "mc",
        "prompt": "What is the ultimate end or goal for your life?",
        "options": [
          "To be happy",
          "To glorify God",
          "To be successful",
          "To do good works"
        ],
        "answer": "To glorify God",
        "why": "To glorify God."
      },
      {
        "kind": "multi",
        "prompt": "List the attributes of God studied in this unit. Check ALL that apply.",
        "options": [
          "omnipotent",
          "omniscient",
          "omnipresent",
          "eternal",
          "unchanging",
          "self-existent",
          "invisible",
          "impatient"
        ],
        "answers": [
          "omnipotent",
          "omniscient",
          "omnipresent",
          "eternal",
          "unchanging",
          "self-existent"
        ],
        "why": "SIX of them: omnipotent (all powerful), omniscient (all knowing), omnipresent (present everywhere), eternal, unchanging, self-existent. Six is a lot to remember — count them as you write."
      },
      {
        "kind": "multi",
        "prompt": "Which THREE attributes start with “omni”? Check ALL that apply.",
        "options": [
          "omnipotent",
          "omniscient",
          "omnipresent",
          "eternal",
          "self-existent"
        ],
        "answers": [
          "omnipotent",
          "omniscient",
          "omnipresent"
        ],
        "why": "Omni means all. Potent = all POWERFUL. Scient = all KNOWING. Present = present EVERYWHERE."
      },
      {
        "kind": "mc",
        "prompt": "Omnipotent means —",
        "options": [
          "all knowing",
          "all powerful",
          "present everywhere",
          "never changing"
        ],
        "answer": "all powerful",
        "why": "Potent means power. All powerful."
      },
      {
        "kind": "mc",
        "prompt": "Omniscient means —",
        "options": [
          "all powerful",
          "present everywhere",
          "all knowing",
          "self-existent"
        ],
        "answer": "all knowing",
        "why": "Science comes from the same root — knowing. All knowing. Spell it omniSCIent."
      },
      {
        "kind": "mc",
        "prompt": "Omnipresent means —",
        "options": [
          "all powerful",
          "all knowing",
          "present everywhere",
          "eternal"
        ],
        "answer": "present everywhere",
        "why": "Present everywhere, all at once."
      }
    ],
    "extras": [
      {
        "prompt": "Define Trinity.",
        "answer": "Three in one."
      },
      {
        "prompt": "Define truth.",
        "answer": "What matches reality as interpreted by God — how God sees it."
      },
      {
        "prompt": "Define goodness.",
        "answer": "That which is like God."
      },
      {
        "prompt": "Define beauty.",
        "answer": "Discovery and display of God's creational order."
      },
      {
        "prompt": "Define love.",
        "answer": "Liking, affection; my heart going out to something."
      },
      {
        "prompt": "Define God's glory.",
        "answer": "His amazing reputation and fame; the glowing magnificence that surrounds Him."
      },
      {
        "prompt": "Define general revelation.",
        "answer": "God reveals Himself to all men through creation."
      },
      {
        "prompt": "Define special revelation.",
        "answer": "God reveals Himself through the Scriptures and through Jesus."
      },
      {
        "prompt": "Define biblical theism.",
        "answer": "Belief in God that agrees with the Bible."
      },
      {
        "prompt": "Define transcendence.",
        "answer": "God is above all and superior to everything."
      },
      {
        "prompt": "Define immanence.",
        "answer": "God is actively involved in His creation, and in our lives."
      },
      {
        "prompt": "Define infinite.",
        "answer": "God has no beginning and no end; eternal in both directions, past and future."
      },
      {
        "prompt": "Why can't we be the standard for truth?",
        "answer": "God is the standard for truth, because He IS the truth. We cannot be, because we are limited, finite and sinful."
      },
      {
        "prompt": "List the attributes of God studied in this unit.",
        "answer": "Omnipotent (all powerful), omniscient (all knowing), omnipresent (present everywhere), eternal, unchanging, and self-existent. Six of them."
      },
      {
        "prompt": "What is the ultimate end or goal for your life?",
        "answer": "To glorify God."
      },
      {
        "prompt": "What is the difference between general and special revelation?",
        "answer": "General revelation is God showing Himself to ALL men through CREATION. Special revelation is God showing Himself through the SCRIPTURES and through JESUS."
      },
      {
        "prompt": "What is the difference between transcendence and immanence?",
        "answer": "Transcendence: God is ABOVE all and superior to everything. Immanence: God is actively INVOLVED in His creation and in our lives. One puts Him above it, the other puts Him in it."
      },
      {
        "prompt": "Spell these three the way the test will want them: all powerful, all knowing, present everywhere.",
        "answer": "omnipotent, omniscient, omnipresent. The tricky one is omniSCIent — s, c, i, e, n, t."
      }
    ],
    "drills": [
      "match",
      "meaning",
      "corronly",
      "extras"
    ],
    "rival": "Unit Two Rovers",
    "matchLength": 8
  },
  {
    "id": "bible-john-15-7",
    "subject": "bible",
    "title": "John 15:7",
    "assess": "quiz",
    "added": "2026-10-10",
    "quiz": "2026-10-16",
    "note": "Quiz Friday 10/16. Word for word, ESV. Carries straight on from 15:6.",
    "type": "verse",
    "reference": "John 15:7",
    "version": "ESV",
    "text": "If you abide in me, and my words abide in you, ask whatever you wish, and it will be done for you."
  },
  {
    "id": "ela-greek-latin-roots",
    "subject": "ela",
    "title": "Greek and Latin Roots",
    "added": "2026-10-25",
    "quiz": "2026-10-28",
    "pin": true,
    "note": "Test Wednesday 10/28. Her study guide says it plainly: know each root’s meaning AND one example word. Root, meaning, word asks for both.",
    "type": "bundle",
    "roots": [
      {
        "root": "Uni",
        "meaning": "one",
        "example": "unicorn",
        "accept": [
          "unicorn",
          "unicycle",
          "uniform",
          "unique",
          "unite",
          "unison",
          "universe"
        ]
      },
      {
        "root": "In",
        "meaning": "into, inside of",
        "example": "interject",
        "accept": [
          "interject",
          "inject",
          "inside",
          "inhale",
          "income",
          "insert",
          "indoor",
          "invade"
        ]
      },
      {
        "root": "Micro",
        "meaning": "small",
        "example": "micrograph",
        "accept": [
          "micrograph",
          "microscope",
          "microwave",
          "microphone",
          "microchip",
          "microbe",
          "microscopic"
        ]
      },
      {
        "root": "De",
        "meaning": "down, off",
        "example": "descend",
        "accept": [
          "descend",
          "deflate",
          "depart",
          "decrease",
          "demote",
          "deduct",
          "decline",
          "depress"
        ]
      },
      {
        "root": "Bi",
        "meaning": "two, twice",
        "example": "bicycle",
        "accept": [
          "bicycle",
          "binoculars",
          "biweekly",
          "bilingual",
          "biplane",
          "bisect",
          "biceps"
        ]
      },
      {
        "root": "Pre",
        "meaning": "before, prior to, in front of",
        "example": "prepay",
        "accept": [
          "prepay",
          "preview",
          "predict",
          "prefix",
          "prepare",
          "preheat",
          "precaution",
          "prehistoric"
        ]
      },
      {
        "root": "Tele",
        "meaning": "far, far off, at a distance",
        "example": "telephone",
        "accept": [
          "telephone",
          "television",
          "telescope",
          "telegraph",
          "telecast",
          "telepathy",
          "telephoto"
        ]
      },
      {
        "root": "Mis",
        "meaning": "wrong, incorrect",
        "example": "misread",
        "accept": [
          "misread",
          "mistake",
          "misspell",
          "misbehave",
          "misplace",
          "mislead",
          "misjudge",
          "misfortune"
        ]
      },
      {
        "root": "Sub",
        "meaning": "below, under",
        "example": "submarine",
        "accept": [
          "submarine",
          "subway",
          "submerge",
          "subtract",
          "subzero",
          "substandard",
          "subsoil",
          "subtitle"
        ]
      },
      {
        "root": "Bio",
        "meaning": "life",
        "example": "biography",
        "accept": [
          "biography",
          "biology",
          "biosphere",
          "antibiotic",
          "biodegradable",
          "symbiotic",
          "bionic"
        ]
      },
      {
        "root": "Graph",
        "meaning": "write",
        "example": "autograph",
        "accept": [
          "autograph",
          "paragraph",
          "photograph",
          "graphite",
          "biography",
          "telegraph",
          "calligraphy",
          "geography"
        ]
      },
      {
        "root": "Rupt",
        "meaning": "break, burst",
        "example": "erupt",
        "accept": [
          "erupt",
          "interrupt",
          "rupture",
          "disrupt",
          "abrupt",
          "bankrupt",
          "corrupt",
          "eruption"
        ]
      },
      {
        "root": "Tract",
        "meaning": "to pull, drag, draw",
        "example": "tractor",
        "accept": [
          "tractor",
          "attract",
          "subtract",
          "extract",
          "distract",
          "contract",
          "traction",
          "retract"
        ]
      },
      {
        "root": "Tri",
        "meaning": "three",
        "example": "tricycle",
        "accept": [
          "tricycle",
          "triangle",
          "trio",
          "tripod",
          "triple",
          "trident",
          "trilogy",
          "triplets"
        ]
      },
      {
        "root": "Quad",
        "meaning": "four",
        "example": "quadrilateral",
        "accept": [
          "quadrilateral",
          "quad",
          "quadruple",
          "quadrant",
          "quadruplets",
          "quadriceps",
          "quadrangle"
        ]
      },
      {
        "root": "Bene",
        "meaning": "good, well",
        "example": "benevolent",
        "accept": [
          "benevolent",
          "benefit",
          "beneficial",
          "benefactor",
          "benediction",
          "beneficiary"
        ]
      },
      {
        "root": "Astr",
        "meaning": "outer space, star",
        "example": "astronaut",
        "accept": [
          "astronaut",
          "astronomy",
          "astrology",
          "astronomer",
          "astral"
        ]
      },
      {
        "root": "Aud",
        "meaning": "hear, listen",
        "example": "audio",
        "accept": [
          "audio",
          "audience",
          "auditorium",
          "audible",
          "audition",
          "auditory",
          "audiobook"
        ]
      },
      {
        "root": "Dict",
        "meaning": "say, speak",
        "example": "predict",
        "accept": [
          "predict",
          "dictionary",
          "dictate",
          "contradict",
          "verdict",
          "diction",
          "dictator",
          "benediction"
        ]
      },
      {
        "root": "Geo",
        "meaning": "earth, ground",
        "example": "geography",
        "accept": [
          "geography",
          "geology",
          "geometry",
          "geothermal",
          "geode",
          "geologist",
          "geopolitics"
        ]
      }
    ],
    "rootRound": 8,
    "words": [
      {
        "word": "Uni",
        "meaning": "one (for example: unicorn)"
      },
      {
        "word": "In",
        "meaning": "into, inside of (for example: interject)"
      },
      {
        "word": "Micro",
        "meaning": "small (for example: micrograph)"
      },
      {
        "word": "De",
        "meaning": "down, off (for example: descend)"
      },
      {
        "word": "Bi",
        "meaning": "two, twice (for example: bicycle)"
      },
      {
        "word": "Pre",
        "meaning": "before, prior to, in front of (for example: prepay)"
      },
      {
        "word": "Tele",
        "meaning": "far, far off, at a distance (for example: telephone)"
      },
      {
        "word": "Mis",
        "meaning": "wrong, incorrect (for example: misread)"
      },
      {
        "word": "Sub",
        "meaning": "below, under (for example: submarine)"
      },
      {
        "word": "Bio",
        "meaning": "life (for example: biography)"
      },
      {
        "word": "Graph",
        "meaning": "write (for example: autograph)"
      },
      {
        "word": "Rupt",
        "meaning": "break, burst (for example: erupt)"
      },
      {
        "word": "Tract",
        "meaning": "to pull, drag, draw (for example: tractor)"
      },
      {
        "word": "Tri",
        "meaning": "three (for example: tricycle)"
      },
      {
        "word": "Quad",
        "meaning": "four (for example: quadrilateral)"
      },
      {
        "word": "Bene",
        "meaning": "good, well (for example: benevolent)"
      },
      {
        "word": "Astr",
        "meaning": "outer space, star (for example: astronaut)"
      },
      {
        "word": "Aud",
        "meaning": "hear, listen (for example: audio)"
      },
      {
        "word": "Dict",
        "meaning": "say, speak (for example: predict)"
      },
      {
        "word": "Geo",
        "meaning": "earth, ground (for example: geography)"
      }
    ],
    "drills": [
      "rootword",
      "match",
      "meaning"
    ],
    "rival": "Prefix Rangers",
    "matchLength": 8
  },
  {
    "id": "bible-john-15-8",
    "subject": "bible",
    "title": "John 15:8",
    "assess": "quiz",
    "added": "2026-10-25",
    "quiz": "2026-10-30",
    "note": "Quiz Friday 10/30. Word for word, ESV. Carries on from 15:7.",
    "type": "verse",
    "reference": "John 15:8",
    "version": "ESV",
    "text": "By this my Father is glorified, that you bear much fruit and so prove to be my disciples."
  },
  {
    "id": "sci-ch4-5-test",
    "subject": "science",
    "title": "Science Test: Chapters 4–5",
    "added": "2026-10-25",
    "quiz": "2026-11-02",
    "pin": true,
    "note": "Knox missed the Wed 10/28 test (appointment). Make-up test is Monday 11/2, so this stays up through Monday. Built from the Words to Know and Key Ideas on p. 136 — all 27 terms are here. Watch the group words (pride, pod, pack) and the cold- vs warm-blooded split.",
    "type": "bundle",
    "words": [
      {
        "word": "invertebrate",
        "meaning": "An animal with NO backbone. Most phyla of the animal kingdom are invertebrates."
      },
      {
        "word": "vertebrate",
        "meaning": "An animal WITH a backbone. Vertebrates are usually larger, because the backbone supports their greater weight."
      },
      {
        "word": "nematocyst",
        "meaning": "Tiny stinging organelles a jellyfish and its relatives use to catch prey."
      },
      {
        "word": "mollusk",
        "meaning": "An invertebrate with a soft body and a mantle, usually with a shell — clams, snails, octopuses, squid."
      },
      {
        "word": "spicule",
        "meaning": "The tiny hard needle that supports a sponge’s body."
      },
      {
        "word": "radial symmetry",
        "meaning": "Body parts arranged around a centre like spokes on a wheel, so it can be cut into matching halves many ways. A jellyfish or a starfish."
      },
      {
        "word": "bilateral symmetry",
        "meaning": "Matching left and right halves, so it can be cut into matching halves only ONE way. You have this."
      },
      {
        "word": "filter feeder",
        "meaning": "An animal that strains its food out of the water. The whale shark and the basking shark filter food through their gills."
      },
      {
        "word": "parasite",
        "meaning": "An organism that lives on or in another living thing and harms it while taking its food."
      },
      {
        "word": "free-living",
        "meaning": "An organism that lives on its own instead of on or inside a host. The opposite of a parasite."
      },
      {
        "word": "setae",
        "meaning": "The tiny bristles an earthworm uses to grip the soil and pull itself along."
      },
      {
        "word": "arthropod",
        "meaning": "The name means JOINTED FOOT. An invertebrate with an exoskeleton, jointed legs and a segmented body. Crustaceans, arachnids and insects are all arthropods."
      },
      {
        "word": "exoskeleton",
        "meaning": "A hard skeleton on the OUTSIDE of the body."
      },
      {
        "word": "molt",
        "meaning": "To shed the old exoskeleton so the animal can grow a bigger one."
      },
      {
        "word": "crustacean",
        "meaning": "An arthropod with five pairs of jointed legs and two pairs of antennae — crabs, lobsters, shrimp."
      },
      {
        "word": "arachnid",
        "meaning": "An arthropod with EIGHT legs and two body sections — spiders, ticks, scorpions."
      },
      {
        "word": "insect",
        "meaning": "An arthropod with THREE body sections, SIX legs, and usually wings."
      },
      {
        "word": "metamorphosis",
        "meaning": "The change in form an animal goes through as it develops. Complete metamorphosis has four stages: egg, larva, pupa, adult."
      },
      {
        "word": "cold-blooded",
        "meaning": "The animal’s body temperature changes with its surroundings. Fish, amphibians and reptiles are cold-blooded."
      },
      {
        "word": "warm-blooded",
        "meaning": "The animal’s body temperature stays basically the same no matter where it is. Birds and mammals are warm-blooded."
      },
      {
        "word": "cartilage",
        "meaning": "A bonelike substance that is softer and more bendable than bone. Your nose and ears are made of it, and so is a shark’s whole skeleton."
      },
      {
        "word": "amphibian",
        "meaning": "The class of cold-blooded vertebrates that live part of life in water and part on land, such as frogs and salamanders."
      },
      {
        "word": "nocturnal",
        "meaning": "Active at night. Bats are usually nocturnal."
      },
      {
        "word": "echolocation",
        "meaning": "How a bat knows where it is flying: it makes high-frequency clicks, the sound bounces off objects, and the bat judges distance by how long it takes to return. In humans we call it sonar."
      },
      {
        "word": "pride",
        "meaning": "A group of lions. Most cats are solitary, but lions live in prides."
      },
      {
        "word": "pod",
        "meaning": "A group of whales or dolphins."
      },
      {
        "word": "blubber",
        "meaning": "The thick layer of fat under the skin that insulates arctic animals such as walruses against the cold."
      }
    ],
    "questions": [
      {
        "kind": "mc",
        "prompt": "What is the difference between an invertebrate and a vertebrate?",
        "options": [
          "A vertebrate has a backbone; an invertebrate does not",
          "An invertebrate has a backbone; a vertebrate does not",
          "A vertebrate is always bigger",
          "An invertebrate lives only in water"
        ],
        "answer": "A vertebrate has a backbone; an invertebrate does not",
        "why": "VERTEBRAte = backbone (vertebrae). IN- means not. Most phyla of the animal kingdom are invertebrates."
      },
      {
        "kind": "multi",
        "prompt": "Name the FIVE classes of vertebrates. Check ALL that apply.",
        "options": [
          "fish",
          "amphibians",
          "reptiles",
          "birds",
          "mammals",
          "insects",
          "mollusks",
          "arachnids"
        ],
        "answers": [
          "fish",
          "amphibians",
          "reptiles",
          "birds",
          "mammals"
        ],
        "why": "Five: fish, amphibians, reptiles, birds, mammals. Insects, mollusks and arachnids have no backbone, so they are invertebrates."
      },
      {
        "kind": "multi",
        "prompt": "Which classes of vertebrates are COLD-BLOODED? Check ALL that apply.",
        "options": [
          "fish",
          "amphibians",
          "reptiles",
          "birds",
          "mammals"
        ],
        "answers": [
          "fish",
          "amphibians",
          "reptiles"
        ],
        "why": "Fish, amphibians and reptiles are cold-blooded. Birds and mammals are the warm-blooded two. Learn it as a split of five into three and two."
      },
      {
        "kind": "multi",
        "prompt": "Which classes of vertebrates are WARM-BLOODED? Check ALL that apply.",
        "options": [
          "birds",
          "mammals",
          "fish",
          "reptiles",
          "amphibians"
        ],
        "answers": [
          "birds",
          "mammals"
        ],
        "why": "Only birds and mammals. Warm-blooded means the body temperature stays basically the same wherever the animal is."
      },
      {
        "kind": "multi",
        "prompt": "Which THREE groups are arthropods? Check ALL that apply.",
        "options": [
          "crustaceans",
          "arachnids",
          "insects",
          "mollusks",
          "amphibians"
        ],
        "answers": [
          "crustaceans",
          "arachnids",
          "insects"
        ],
        "why": "All arthropods have an exoskeleton, jointed legs and a segmented body. Mollusks are soft-bodied, and amphibians are vertebrates."
      },
      {
        "kind": "mc",
        "prompt": "How many legs does an arachnid have?",
        "options": [
          "six",
          "eight",
          "ten",
          "four"
        ],
        "answer": "eight",
        "why": "Eight legs, two body sections — spiders, ticks, scorpions. An INSECT is the one with six."
      },
      {
        "kind": "mc",
        "prompt": "How many body sections and legs does an insect have?",
        "options": [
          "two sections, eight legs",
          "three sections, six legs",
          "one section, six legs",
          "three sections, eight legs"
        ],
        "answer": "three sections, six legs",
        "why": "Three body sections, six legs, usually wings. The arachnid is two sections, eight legs."
      },
      {
        "kind": "multi",
        "prompt": "What are the FOUR stages of COMPLETE metamorphosis, in order? Check ALL that apply.",
        "options": [
          "egg",
          "larva",
          "pupa",
          "adult",
          "nymph"
        ],
        "answers": [
          "egg",
          "larva",
          "pupa",
          "adult"
        ],
        "why": "Egg, larva, pupa, adult. The grain beetle does this: the larva is the mealworm, then the pupa, then the adult beetle. NYMPH belongs to incomplete metamorphosis."
      },
      {
        "kind": "mc",
        "prompt": "What are the stages of INCOMPLETE metamorphosis?",
        "options": [
          "egg, larva, pupa, adult",
          "egg, nymph, adult",
          "larva, pupa, adult",
          "egg, tadpole, adult"
        ],
        "answer": "egg, nymph, adult",
        "why": "Three stages, and no pupa. The nymph looks like a small adult. Complete metamorphosis is the four-stage one with a pupa."
      },
      {
        "kind": "mc",
        "prompt": "In the grain beetle’s life cycle, what is the mealworm?",
        "options": [
          "the egg",
          "the larva",
          "the pupa",
          "the adult"
        ],
        "answer": "the larva",
        "why": "The LARVA of a grain beetle is called a mealworm. After the pupal stage the adult beetle appears."
      },
      {
        "kind": "correct",
        "prompt": "Cartilage is a bonelike substance that is harder and stiffer than bone.",
        "underlined": "harder and stiffer",
        "answer": false,
        "correction": "softer and more bendable",
        "options": [
          "softer and more bendable",
          "harder and stiffer",
          "exactly the same as",
          "made of shell"
        ],
        "why": "Softer and MORE bendable. Your nose and ears are cartilage. Sharks, rays and skates have skeletons made completely of it."
      },
      {
        "kind": "correct",
        "prompt": "All fish breathe through gills and are cold-blooded.",
        "underlined": "gills",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Every fish: gills, and cold-blooded."
      },
      {
        "kind": "correct",
        "prompt": "Birds are cold-blooded, so their body temperature changes with their surroundings.",
        "underlined": "cold-blooded",
        "answer": false,
        "correction": "warm-blooded",
        "options": [
          "warm-blooded",
          "cold-blooded",
          "nocturnal",
          "free-living"
        ],
        "why": "Birds are WARM-blooded; their temperature stays basically the same. Reptiles, fish and amphibians are the cold-blooded ones."
      },
      {
        "kind": "correct",
        "prompt": "An animal that is active at night is called nocturnal.",
        "underlined": "nocturnal",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Nocturnal. Bats are usually nocturnal."
      },
      {
        "kind": "correct",
        "prompt": "Bats find their way in the dark using a technique called metamorphosis.",
        "underlined": "metamorphosis",
        "answer": false,
        "correction": "echolocation",
        "options": [
          "echolocation",
          "metamorphosis",
          "hibernation",
          "camouflage"
        ],
        "why": "Echolocation. The clicks bounce off objects and the bat judges distance by how long the sound takes to come back. In humans we call it sonar."
      },
      {
        "kind": "correct",
        "prompt": "Lions live in groups called pods.",
        "underlined": "pods",
        "answer": false,
        "correction": "prides",
        "options": [
          "prides",
          "pods",
          "packs",
          "herds"
        ],
        "why": "Lions live in PRIDES. A POD is whales or dolphins. Dogs run in packs. Three group words, do not mix them."
      },
      {
        "kind": "correct",
        "prompt": "An exoskeleton is a hard skeleton on the outside of the body.",
        "underlined": "outside",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "EXO means outside. To grow, the animal has to molt — shed it and make a bigger one."
      },
      {
        "kind": "correct",
        "prompt": "A parasite lives on its own and does not harm any other organism.",
        "underlined": "lives on its own and does not harm",
        "answer": false,
        "correction": "lives on or in another organism and harms it",
        "options": [
          "lives on or in another organism and harms it",
          "lives on its own and does not harm",
          "eats only plants",
          "strains food from water"
        ],
        "why": "That describes a FREE-LIVING organism. A parasite lives on or in a host and harms it. They are the opposite pair."
      },
      {
        "kind": "mc",
        "prompt": "A jellyfish can be divided into matching halves many different ways. What is that called?",
        "options": [
          "bilateral symmetry",
          "radial symmetry",
          "an exoskeleton",
          "metamorphosis"
        ],
        "answer": "radial symmetry",
        "why": "RADIAL, like the spokes of a wheel radiating from a centre. BILATERAL is two matching sides only, like you."
      },
      {
        "kind": "mc",
        "prompt": "Whale sharks and basking sharks strain their food out of the water through their gills. What are they called?",
        "options": [
          "parasites",
          "filter feeders",
          "insectivores",
          "carnivores"
        ],
        "answer": "filter feeders",
        "why": "Filter feeders. Most sharks are shy of people and eat only small fish and plankton."
      },
      {
        "kind": "mc",
        "prompt": "An animal that eats ONLY plants is a —",
        "options": [
          "carnivore",
          "herbivore",
          "omnivore",
          "insectivore"
        ],
        "answer": "herbivore",
        "why": "HERB = plant. A carnivore eats meat, an omnivore eats both, an insectivore eats insects."
      },
      {
        "kind": "mc",
        "prompt": "Moles and shrews eat insects as their main food. What are they called?",
        "options": [
          "herbivores",
          "carnivores",
          "insectivores",
          "omnivores"
        ],
        "answer": "insectivores",
        "why": "Insectivores. They are similar to rodents but their teeth form differently."
      },
      {
        "kind": "multi",
        "prompt": "Which of these are true of ALL mammals? Check ALL that apply.",
        "options": [
          "feed their young with milk",
          "warm-blooded",
          "breathe using lungs",
          "have a four-chambered heart",
          "have three ear bones",
          "all bear live young",
          "have gills"
        ],
        "answers": [
          "feed their young with milk",
          "warm-blooded",
          "breathe using lungs",
          "have a four-chambered heart",
          "have three ear bones"
        ],
        "why": "Careful with “all bear live young” — MOST do, but monotremes lay eggs. Every mammal, even the egg-layers, feeds its young with milk."
      },
      {
        "kind": "mc",
        "prompt": "Which two animals are monotremes — the mammals that lay eggs?",
        "options": [
          "kangaroo and koala",
          "platypus and echidna",
          "capybara and mole",
          "seal and walrus"
        ],
        "answer": "platypus and echidna",
        "why": "The platypus and the echidna both lay eggs. Marsupials like kangaroos and koalas carry babies in a pouch instead."
      },
      {
        "kind": "mc",
        "prompt": "Kangaroos, koalas and wallabies carry their developing babies in pouches. What group is that?",
        "options": [
          "monotremes",
          "marsupials",
          "rodents",
          "pinnipeds"
        ],
        "answer": "marsupials",
        "why": "Marsupials. Most of them live in Australia."
      },
      {
        "kind": "mc",
        "prompt": "Seals, walruses and sea lions belong to which group of carnivores?",
        "options": [
          "pinnipeds",
          "marsupials",
          "monotremes",
          "arachnids"
        ],
        "answer": "pinnipeds",
        "why": "Pinnipeds. Their main food is fish, though they will eat mollusks, crustaceans and even careless penguins."
      },
      {
        "kind": "correct",
        "prompt": "Blubber is a thick layer of fat that insulates arctic animals against the cold.",
        "underlined": "fat",
        "answer": true,
        "correction": null,
        "options": [],
        "why": "Under a walrus’s thick skin is a layer of blubber. It is what the Blubber Mitts activity tested."
      },
      {
        "kind": "mc",
        "prompt": "An organism is —",
        "options": [
          "a complete living thing",
          "any object that moves",
          "only an animal",
          "a single cell"
        ],
        "answer": "a complete living thing",
        "why": "You are an organism. So is the mold growing on old bread."
      },
      {
        "kind": "multi",
        "prompt": "Which of these are characteristics of living things? Check ALL that apply.",
        "options": [
          "grow and develop",
          "reproduce",
          "respond to their environment",
          "never change shape"
        ],
        "answers": [
          "grow and develop",
          "reproduce",
          "respond to their environment"
        ],
        "why": "Grow and develop, reproduce, and respond to their environment. Nonliving things do not respond to their surroundings."
      },
      {
        "kind": "mc",
        "prompt": "Bacteria-like organisms at deep-sea vents turn chemicals into food. What is that process called?",
        "options": [
          "photosynthesis",
          "chemosynthesis",
          "metamorphosis",
          "echolocation"
        ],
        "answer": "chemosynthesis",
        "why": "CHEMO = chemicals. Plants use photosynthesis, which needs sunlight; there is no sunlight at a deep-sea vent."
      }
    ],
    "extras": [
      {
        "prompt": "Name the five classes of vertebrates, and say which are cold-blooded and which are warm-blooded.",
        "answer": "Fish, amphibians, reptiles, birds and mammals. Cold-blooded: fish, amphibians, reptiles. Warm-blooded: birds and mammals."
      },
      {
        "prompt": "What is the difference between an invertebrate and a vertebrate? Give an example of each.",
        "answer": "A vertebrate has a backbone, an invertebrate does not. Vertebrate: a fish, a frog, a bird. Invertebrate: a jellyfish, a clam, a spider, an insect."
      },
      {
        "prompt": "Name the four stages of complete metamorphosis, in order, and give an animal that goes through it.",
        "answer": "Egg, larva, pupa, adult. The grain beetle does this — and its larva is the mealworm."
      },
      {
        "prompt": "How is incomplete metamorphosis different from complete metamorphosis?",
        "answer": "Incomplete has only three stages — egg, nymph, adult — and no pupa. The nymph already looks like a small version of the adult."
      },
      {
        "prompt": "Name the three groups of arthropods and say what makes each one different.",
        "answer": "Crustaceans: two body sections and gills, like crabs and lobsters. Arachnids: two body sections and EIGHT legs, like spiders. Insects: THREE body sections, SIX legs, usually wings."
      },
      {
        "prompt": "Explain the difference between a herbivore, a carnivore, an omnivore and an insectivore.",
        "answer": "Herbivore eats only plants. Carnivore eats meat. Omnivore eats both plants and meat. Insectivore eats insects as its main food, like a mole or a shrew."
      },
      {
        "prompt": "What is echolocation, and which animal uses it?",
        "answer": "Bats use it. The bat makes high-frequency clicks, the sound bounces off an object, and the bat judges how far away the object is by how long the sound takes to return. In humans we call the artificial form sonar."
      },
      {
        "prompt": "Explain the difference between radial symmetry and bilateral symmetry, with an example of each.",
        "answer": "Radial symmetry: body parts arranged around a centre like spokes, so it can be split into matching halves many ways — a jellyfish or starfish. Bilateral symmetry: matching left and right halves only — you, a dog, a fish."
      },
      {
        "prompt": "Name the three mammal group words and what animals belong to each: monotremes, marsupials, pinnipeds.",
        "answer": "Monotremes lay eggs — the platypus and the echidna. Marsupials carry babies in a pouch — kangaroos, koalas, wallabies. Pinnipeds are carnivores of the sea — seals, walruses, sea lions."
      },
      {
        "prompt": "Give the group word for lions, for whales or dolphins, and for dogs.",
        "answer": "Lions live in a PRIDE. Whales and dolphins travel in a POD. Dogs run in a PACK."
      },
      {
        "prompt": "Why is man not an animal? (Check this one against your notes — it is a Key Idea on p. 136 and the answer comes from class.)",
        "answer": "Man is created in the image of God (Genesis 1:26–27) and is given dominion over the animals. That is the distinction the book draws. Your class notes will have the exact wording she wants."
      }
    ],
    "drills": [
      "match",
      "meaning",
      "mixed",
      "extras"
    ],
    "rival": "Vertebrate Vikings",
    "matchLength": 8
  },
  {
    "id": "sci-ch4-5-blooket",
    "subject": "science",
    "title": "Science Ch. 4–5: Her Blooket Review",
    "added": "2026-10-28",
    "quiz": "2026-11-02",
    "pin": true,
    "note": "Mrs. Servizzi's own Blooket review, all 31 questions from her answer key, in her wording. Start here, then do the Chapters 4–5 set.",
    "type": "bundle",
    "questions": [
      {
        "kind": "mc",
        "prompt": "What is a group of cells working together called?",
        "options": [
          "system",
          "lungs",
          "tissue",
          "heart"
        ],
        "answer": "tissue",
        "why": "A group of cells working together is a TISSUE. Tissues work together to make organs like the heart or lungs."
      },
      {
        "kind": "mc",
        "prompt": "What is the cell theory?",
        "options": [
          "All living things are made of cells",
          "All cells are living",
          "Cells are small organisms that power the body",
          "Cells are the smallest living thing"
        ],
        "answer": "All living things are made of cells",
        "why": "The cell theory starts with this: ALL living things are made of cells.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "What has radial symmetry?",
        "options": [
          "annelids",
          "echinoderm",
          "arthropod",
          "arachnid"
        ],
        "answer": "echinoderm",
        "why": "Echinoderms, like the starfish, have parts arranged around a centre like spokes on a wheel. The others have matching left and right halves."
      },
      {
        "kind": "mc",
        "prompt": "What means jointed foot?",
        "options": [
          "arachnid",
          "arthropod",
          "centipede",
          "millipede"
        ],
        "answer": "arthropod",
        "why": "ARTHRO = joint, POD = foot. Arthropod means jointed foot."
      },
      {
        "kind": "mc",
        "prompt": "What uses lenses to magnify objects 100s and 1000s of times?",
        "options": [
          "zoom",
          "scope",
          "binoculars",
          "microscope"
        ],
        "answer": "microscope",
        "why": "A microscope uses lenses to make tiny things like cells look hundreds or thousands of times bigger."
      },
      {
        "kind": "mc",
        "prompt": "What takes in sunlight to make food for the cell?",
        "options": [
          "Chloroplasts",
          "Cellulose",
          "Cells",
          "Chlorophyll"
        ],
        "answer": "Chlorophyll",
        "why": "Her key says CHLOROPHYLL, the green pigment that absorbs the sunlight. Careful: chloroplasts are the green ovals that HOLD the chlorophyll. On her test, pick chlorophyll."
      },
      {
        "kind": "mc",
        "prompt": "What holds the plant cell together?",
        "options": [
          "cell membrane",
          "cell wall",
          "vacuole",
          "tissue"
        ],
        "answer": "cell wall",
        "why": "The cell wall is the stiff outer layer that holds a plant cell together. Animal cells do not have one."
      },
      {
        "kind": "mc",
        "prompt": "What holds the water in the cell?",
        "options": [
          "cell membrane",
          "vacuole",
          "cell wall",
          "tissue"
        ],
        "answer": "vacuole",
        "why": "The vacuole stores water. In a plant cell it is the big one in the middle."
      },
      {
        "kind": "mc",
        "prompt": "This type of blood CANNOT maintain the temperature.",
        "options": [
          "warm",
          "cold"
        ],
        "answer": "cold",
        "why": "Cold-blooded animals' temperature changes with their surroundings. Fish, amphibians and reptiles."
      },
      {
        "kind": "mc",
        "prompt": "What has a soft body and mantle?",
        "options": [
          "sponge",
          "annelids",
          "mollusk",
          "crustacean"
        ],
        "answer": "mollusk",
        "why": "Mollusks have a soft body and a mantle. Clams, snails, octopuses, squid."
      },
      {
        "kind": "mc",
        "prompt": "What has a soft body in segments?",
        "options": [
          "crustacean",
          "sponge",
          "mollusk",
          "annelids"
        ],
        "answer": "annelids",
        "why": "Annelids are segmented worms, like the earthworm. Soft body, in segments."
      },
      {
        "kind": "mc",
        "prompt": "What has five pairs of jointed legs and two pairs of antennae?",
        "options": [
          "crustacean",
          "sponge",
          "mollusk",
          "annelids"
        ],
        "answer": "crustacean",
        "why": "Crustaceans: five pairs of jointed legs, two pairs of antennae. Crabs, lobsters, shrimp."
      },
      {
        "kind": "mc",
        "prompt": "What pumps water throughout the body?",
        "options": [
          "sponge",
          "crustacean",
          "mollusk",
          "annelids"
        ],
        "answer": "sponge",
        "why": "A sponge pumps water through its body to get food and oxygen out of it."
      },
      {
        "kind": "mc",
        "prompt": "What is the powerhouse of the cell?",
        "options": [
          "cell wall",
          "mitochondria",
          "meiosis",
          "cell membrane"
        ],
        "answer": "mitochondria",
        "why": "The mitochondria release energy for the cell. That is why it is called the powerhouse."
      },
      {
        "kind": "mc",
        "prompt": "What is the jelly-like substance within the cell?",
        "options": [
          "meiosis",
          "mitochondria",
          "cytoplasm",
          "cell wall"
        ],
        "answer": "cytoplasm",
        "why": "Cytoplasm is the jelly-like stuff that fills the cell."
      },
      {
        "kind": "mc",
        "prompt": "What process forms 4 new cells?",
        "options": [
          "mitochondria",
          "cell wall",
          "cell membrane",
          "meiosis"
        ],
        "answer": "meiosis",
        "why": "MEIOSIS makes FOUR. Mitosis makes two. Trick: meiosis is the longer word, so it makes more cells."
      },
      {
        "kind": "mc",
        "prompt": "This type of blood CAN maintain the temperature.",
        "options": [
          "warm",
          "cold"
        ],
        "answer": "warm",
        "why": "Warm-blooded animals keep the same body temperature wherever they are. Birds and mammals."
      },
      {
        "kind": "mc",
        "prompt": "What process forms 2 new cells?",
        "options": [
          "mitochondria",
          "cell membrane",
          "mitosis",
          "meiosis"
        ],
        "answer": "mitosis",
        "why": "MITOSIS makes TWO. Meiosis makes four."
      },
      {
        "kind": "tf",
        "prompt": "The scientific name of an organism uses its phylum and species.",
        "answer": false,
        "why": "FALSE. The scientific name uses its GENUS and species."
      },
      {
        "kind": "tf",
        "prompt": "An organism is a complete living thing.",
        "answer": true,
        "why": "TRUE. An organism is a complete living thing."
      },
      {
        "kind": "tf",
        "prompt": "Invertebrates are animals that have backbones.",
        "answer": false,
        "why": "FALSE. Invertebrates have NO backbone. Vertebrates have one."
      },
      {
        "kind": "tf",
        "prompt": "The scientific names from largest to smallest are kingdom, class, order, phylum, family, and species.",
        "answer": false,
        "why": "FALSE. The order is kingdom, phylum, class, order, family, genus, species. Phylum comes right after kingdom."
      },
      {
        "kind": "tf",
        "prompt": "Putting organisms with similar characteristics into groups is called classification.",
        "answer": true,
        "why": "TRUE. That is classification."
      },
      {
        "kind": "tf",
        "prompt": "Monkeys and elephants use echolocation to find food.",
        "answer": false,
        "why": "FALSE. BATS use echolocation."
      },
      {
        "kind": "tf",
        "prompt": "Yogurt and your intestines contain useful bacteria.",
        "answer": true,
        "why": "TRUE. Not all bacteria are harmful. Some are useful."
      },
      {
        "kind": "tf",
        "prompt": "Plants are unicellular organisms that can make their own food.",
        "answer": false,
        "why": "FALSE. Plants DO make their own food, but they are MULTICELLULAR (many cells), not unicellular."
      },
      {
        "kind": "tf",
        "prompt": "Vertebrates can grow larger than invertebrates because they are warm-blooded.",
        "answer": false,
        "why": "FALSE. Vertebrates can grow larger because the BACKBONE supports their greater weight. Many vertebrates are cold-blooded."
      },
      {
        "kind": "tf",
        "prompt": "Organisms classified as Eubacteria, Archaebacteria, or Protista are multicellular.",
        "answer": false,
        "why": "FALSE. They are UNICELLULAR, made of just one cell."
      },
      {
        "kind": "tf",
        "prompt": "Nematocysts are tiny stinging organelles.",
        "answer": true,
        "why": "TRUE. Jellyfish use them to sting and catch prey."
      },
      {
        "kind": "tf",
        "prompt": "The stages of incomplete metamorphosis are egg, nymph, and adult.",
        "answer": true,
        "why": "TRUE. Egg, nymph, adult. No pupa."
      },
      {
        "kind": "tf",
        "prompt": "Animals that eat organisms that float through the water are called filter-feeders.",
        "answer": true,
        "why": "TRUE. Like the whale shark and the basking shark."
      }
    ],
    "drills": [
      "mconly",
      "tfonly",
      "match"
    ],
    "rival": "Blooket Bandits",
    "matchLength": 10
  },
  {
    "id": "bible-john-15-9",
    "subject": "bible",
    "title": "John 15:9",
    "assess": "quiz",
    "added": "2026-11-01",
    "quiz": "2026-11-06",
    "note": "Quiz Friday 11/6. Word for word, ESV. Carries on from 15:8.",
    "type": "verse",
    "reference": "John 15:9",
    "version": "ESV",
    "text": "As the Father has loved me, so have I loved you. Abide in my love."
  },
  {
    "id": "hist-india-map",
    "subject": "history",
    "title": "India Map",
    "assess": "quiz",
    "added": "2026-11-01",
    "quiz": "2026-11-12",
    "note": "Map quiz Thursday 11/12. Mrs. Martinez's own map with the names taken off. Start with Write it on the map: he types each name, and close spelling still counts.",
    "type": "bundle",
    "maps": [
      {
        "id": "india",
        "title": "South Asia: India and its neighbors",
        "src": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCALNAtoDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD6oY4FQ2t0tyGKgjBxzUzDIqG2tVttwTdgnPJoAnooooAKKKKACiiigAooooAQkAc1yura/d6lqFzouhfLPAq/ab1lzFb7s8ejPgZxzjIyMEV0t5cR2lrNcSsFjiQuzHoABnNcp8L7O5TwpDd6iv8AxML6SSe5b++xYqD/AN8qtAF3w74JstFY3VxLLqepN9+/uwGlYegxwi/7KgCtDXdA0/XrBrTULZZ4yDjnDKezKw5VhwQwIIIGK1MCg9KAOM8G3ep2Or6j4a1S9a+kskjuLeZ8bzbuXVA+By2Y3yfpXY7gT3rhfFmn+I9K1uXXfDejW+s3N7bR2U8MtyIPLWNnZHDHrgyNkd+ORiop/wDhIdIvtAttQ1gXc+oXPkzwRQBE2iJ3JHJKgFRySeoHegD0AUtNjGFAHYU6gAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACg0VU1WG7uLCWKxuVtbhgAkzIH2c9cHg8UAc/wDEq6Q+EtQ01ZdtxqkZ0+32nDeZL8gI+hbP4V0GlW5tdPt4GGGjRVP1ArC0nwHaWWppq15eXmp36A7ZbqTciHGCyIPlU+4ANdQBgYoAKKKDQAjDjOa5C3P9o/Ea5ZmbGm2QiRQfl/elGJI9fk4+prrz92uUtgtv8RblY+DdWO+T3KMgH6MaAOrUYFLQKKACiikLYoAWkyOxrH8Q+KtP8N2r3F67HA+WGEeZLJ7Kg+ZvwFYthdeLPE8ZnQwaDZuWCBo/MusZ4bDfIM+hXIoA66S6hh/1ksaf7zAUQ3UNwMwzRyDOMowP8q5aH4caY87XN9cX19O4G+Sa4Ygn/d+6v4Cuc1DHgz4iWf2HT9WaxlsJF8m1heSGWUsuCxAKoQARk9c+1AHqJIHcU3eBjkc1yX23xnqssf2fTdP0aAMQ7Xcnnu69ioQgKf8AezVPXfDCJps194l8UX5SBGYzRyi1VFx0OzaD7E80AdyjhxkHNOrlvh5BqieH7eXU7iWQyDzII5QPMiiOCqOe7AcE11NABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUZoAKOtFFABXI+K7e50nxBpniiCNpbW3iltL5VHMUL7W83A5bDRoD6BiTwDjrqKAKcep2stmt2kqtCw3BgeornJfir4UF4dPg1JLq/H/AC6QqTIfYA4H61K/wx8HCV3GgWADuZCgiG0E8kgdBzzUmseJ/DXhS2aS4nt4zFgeTAhkk56DYgJH5UAVY/EvibU5s6b4YEFt0Muo3PlSRn3jUHI/4EKiu/C/ifXVVdU8SfZYg4YppERgyoOdrF2fIPQ4xxSW3jLWtXWT+y/Cd7GF+5JfPFGjj1AVy2Pqop32Xx/qdv8A6RfabokpPSyT7UMe/mKtAGvpfhHRtGYy2VlFFIx3PJjLOfUk1sIyRgKXHHqea5SLwJLdQqur6/rF3Io6xXDW6E/7iHFWE+HmhIMPDcTe8k7MT+dAHSmaPH31/OjeD0INeZeIrr4ZeFr02OpyNFeBQ/kxQyytg9PuKcfjWDr8unav4WbUvCWralokqNG4Y3M1sJFO47WGOpCnGemOcZoA9sLAda4j4qzfY9Fh1ZkWa30qUXl3Ax4aBCGc47sFUkDua5/wjB4o17SLPVdI8RTXenXBIkt9SQGWJ1+V9snJIyDjnFdPL8M9J1AxT6obi9uwP3srykCbByA69GA6YNAG54b1i013Q7HU7FxJbXUCSxP3KsAR9DWmHBOMj6ZriI/Amp6Ne3T6FrD2tndsZHtDGCiSE5LL6A5PHTpWVqdg3wwe012TUtRvbWS8EOoS3ErOEjlYqrY7KhZT7BTQB6fRVawvYb+3jnt5VlikUOrr0ZT0IqzQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUZoqB0ma4VlkxGOq+tAE9FA4FFABRRQaAAnFIOaBkn2paACiiigAoPSiigDlPiHJq50PydIiumeSaNbh7dSZEtywEhTHJfbnGOc1D4Kt/CkyS3WlW8S3kb+VO9xGwukbGdrmT94PoTXYFQRiuQ8WeFoxI/iTT53stUsoS6yINySKoLbXXuOo4weetAHWrGmdwUZ6Z70/ArI8Ia6PE/hjS9bWEwLf2yXAjJyUDDOM1r0ANZlQEsQAOpNcP4n+LPhrRLa6httTttS1WIlE06ymWS5eTOCoQZORznjjHNdZrM/2bTLmbdt2Rsc5xjiuT+GemaJ/wAIvpV/Zr5zm2VxczsGkJcbm3cDnLHPFAF7wd4etRbtrN1Y7dQ1PFzcNcoplViAAuccABRwMDOe5roL3R9O1OBoL6xtruFusc8YdT+B4qxEqooVelSUAQWWn2mnW6W1lbQ20EYwkUKBFUegA4FT0UUAFUtV0yHVrG4sriNJIbiNo3V1DAgjHQgj86u0UAebr4sl+G8kekazpl5DocChYNY2iROudrrGuIwAQASAK76w1K01S1jvLK5iubaVd0csTBlYeoIqW4torqJopkEiMOVYZBrjIfCV54I07U28JOrJJJ9qi064+ZA2DuRGyCu4kdc4xQB3GRRWB4M8SSeKNEhv57UWlzl4ri33bjDKjFXX3wR17jFb46UAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABSEbvbmlooAKKKKACiiigAooooAKo67G02i30SkBnt5FB9ypq47hBkgnHoK57xH440PQbV/tN9bvdlC0Vgsqm4nP91I87mP0FAFH4STZ+H+iWrY82ztltZcdN8Y2t+orsa5H4b6bd2mhm5vITbvf3U98ICCDCsrlwhz3AOK66gCO4t47qFoZl3RsMFfWubi+HOgWs7S2lq9qGZ2Mdu5jQllKklRxnBNdRRQB5foV1/wgXja+0fULi8XSLtUawnuGeVfNZsGPec7enQ4ABFenq2RmsvX/D1r4h0+WxutyxSg5KcEHsfqK4u51LXdI+LGn6QNWmu9Ou9Mmna2eBAqyI6DdvAzkhumaAPSaKajblBPWnUAFFFFABSEA8HmlooA8+CQ+EviRd3k22207WbVMNjbGLlC28t2BK7eT16V3Vte292m+3nilXOMowYZ/CotV0m11myksruJZIZBgg8V5J4o8Lw+FfFWnw+DYZotVeP7Q8U2oFIJYVbBBV85OWH3cHpzQB7P2pMgVymv/Ebw54YEa6hqMSswP+rcELg7STzwASB9a5mH4ga94xvdOsdA0u50y2uZGlm1KeMun2ZWYZjYjbvbbxnPBBoA9Kub63tEElxNFCh43SOFGfTmoxqds8JnhmimiBwXicMB+IrCk+H2lXsLx37XN3vmNwWeZh85ABOAQMcdKxNQ+B3hy8uRNBcarZhozFLHDeyBJUPUEE4GfUc0Addp3irRNXuZbaw1ayu5oW2yRwzK7IfcDp3/ACrV3VzUfgSwsLa3h0g/2W0BiBlgiQvKiEHa5YEsCMgk88nmsXxNpnjDSrqTXbLxBJd2tuQy6WLeMKyc5y+3cTz2PagD0Cisjw74k0/xLptvqFhOkkc6bwqsCyeqsB0YHII7EYrXoAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAo70UUAFFFFABRRRQAUUUUAFFFB6UAcn8RvPudJt9MgnMH9pXcNpJIvURu4Dge5UkZ7VraV4Z0fS0X7JpttCRyCqDI/Osbx/FPM+hLbPtf8Ata1Y8ZyiyKz/APjoNdZHwooAcqhegxS0UUAFFFFABWP4i8PWGvW+26jKyxHfFPHxJEw7qex5puteLdJ8PtEmpahaWjzPsiWaZUMhxnjJFYt1qc/jgappWjXslpbRYgbU4HGfMyCRFg84HBPGNwxQBJ4P1m7e+vdEup0uzYsiJcCTc7KYww8zj7+Dz69eM12ArE8OeFdP8NxTpZxyF55PMlnmkaWWZsYy7sSScYHJ6AVt0AFFFFABRRRQAVk+IPCuj+KII4dW0+3vEjbcolXO0+1a1FAFKLRdOhh8lbK3CYxt2DFTx2kEQURxKgUYAAwBU1FABjFFFFABTZAu07sY96dVTVJjBYXEgIDLGxUn1wcUAcb4W0X7D8QfEV1Z26w6fOqb9pG2SbC5YAd/vA++a72ud8B26jwxp148aJdXltHc3LIgTfK67mJA75Y10VABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUdeKTOelLQAUUUUAFFFFABRRRQAE4rj1+JukzxyPZWesX6RyyQmS006eaMujFWAZVIOGDD6iuvauL8BpD4evdX8Mkqn2a6e6gBPMkc58wt+EjSL/wABoARfiTtYmbw34hWMn5SunTsfyCZpbv4kRyWxTTPD/iK5vZDshgl02e3V29DI6YQe5rsxhhRsoA5Dw9oWs3+pxeIPEcjw3MaFbfTomUw22e5I5d8EjOcYxgA812OMUAYooAKKKKACg0UUAeb+JtBttV+IumvfaRa6lp9xC1vLJcAMsDqGYbQejHIHHrXcaNomnaFafZdNtIrWHcX2IOMnqf0FYvj24XStLh1jbCFsLqO4mkkBPlwhh5rDnrszXTQTRzRh423Ke4oAkxiiiigAooooAKKKKACiiigAooooAKKKTcM4oAyNd8VaP4clt49Vv4LM3JIi81gu7GM9fTNcXPe6p8Uv7W0/StQj0/Q7af7K93AN007qQx2NnCj7vJU5ycVseIbHTtQ8e6Mt9FG8yW832Us5yCQd4Cgf3QOSa6jSNJs9FsIrGxgSC3hG1I06KKAH6bZrp9hb2iszLDGsYLYycDHarNFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABR3xSHPaloAAMUUUUAFFFFABRRRQAUUUZFAAa4fxc0MHjDwrPHOFuTPLGI1I3TIU5z3IXJP4Vu+LNe/4R/RpryNRNP8qQxDkyOzBRx1IGcnHYGqug+ExaXjarqs/wBv1aVQGnKhUiAz8sajgDk+pPcmgDpFxjilpAu0YpaACiiigAooooAKKKKAOK+Mkcsvw08RRwxvJI9jMqoiklsrjgDrXQ+Gg66JaCQMGC8hhgis/wCIVy1p4O1e5RmVobWVwVIDDCnoSCB+INamgXP2zSLW4O7MiBjuIJ/HAH8qANCiiigAooooAKKKKACiiigAooooAragk8lnMlu4jmaNhG5GQrYODj615P4L0PX/ABXpV3a6l4svBBDfzQXccJEczSxsyko6/MiMw3AemB0r0rxZq82heHr/AFKCJZZLaB5FQg4Yge1cj8KdKup7EeLbi4i87XkjvJIIYyiRBkBAAJJz6nPOaANPwx4BuNC1GW+utcv9UleNII2uMZiiRmYDjqcsck9RiuyFIuMdqWgAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAoNFFAABiiiigAooooAKKKKACiiigCrqeoQaVp9zfXLhILaJpZGIzhVGSfyrl7DxJ4n123iutN8P21rbS5+e/uikijJGQiKwPTOCwqf4kyPH4eCr92a7toX56q8yKQfUYJ4710tooFtGFAACgAD6UAcra+DLu/wBdi1jxLe22oy2mWsoYbcxRWzHq2C7bnxxnjgniuvUAcClooAKKKKACiiigAooxRQAUUUUAZniLQ4PEWj3elXRbyLuJ4ZAvcMMVxWhxeO/BemWeijS7TxDaWkYj+3/azDcS9eTEVK8eu+vSDSFcigDB0vxbYXVlNLczRWk1qSlzFK4BicD5h7/Udat6H4j0zxJbPdaVdpdQo5QsoIww6gggEdaztV+H/hvWdS/tLUNJtri54yzjIfHTcvRvxFcn4G1rRNA8V+KdOvrq00q+vNVj8izmdYjKv2WBR5SnG4ZB6d6APUaKZG4cBgcgjINPoAKKKKACiiigAoopC2O1AEV3ax3lvJbzIrxSoUdSOGUjBFcZZeAb3wvG8XhbWXtITJvS1vo/PghXGBHGqsmxfbmusudWsrKaCC6u4IJbhikKSOFaRhjIUHqee1S3tt9stJYPMeLzFK70OGXI6g9jQBzfgbxLqOvNq1vqUFsJNNvDai4tifKnwisWAPIwW2kc4IPJrrK818G6ja+BvEKfD+6DvPdPPfWM5ZS86OzyOXx/EGL9umO9elDmgAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKQk1gap4ys9HvGtr221CNdqlJlti8chOflUrk5GOcgCgCl4/23i6NpYciS61S2YKP4hFIsrD/vlDXWIAq4UYArjdJh1fxD4lbWL63NnploNunwSL+9kYj5pXH8PVlA5yOfauzAwKACiiigAoooJxQAUAYoooAKKKKACiiigAooooARhkVmXfhzSLydLmfTLOa5QhkneIGRCOhDHkfnSa74k0/wAPQGfUJxDHjg9SxzgADqSTjgVzukax4t8Sm+nis49Jsw6fYzcLmZ1HLF07Z6DntmgDE8U+IfEXwvhW7kEWo+HRNHCHb5JrRWYIoPJ80bmUDgEd8549RX7orh9W+Gp8RTsNZ1u/vbF5VmaxcjySVYMox6AgH8K7kDAoAKKKKACiiigArlfiTDq8nhO9l0W+ks7u2C3IaPbukVDuaMFuBuAIz2zXVVg+NtEu/EnhfVNHs7r7LNe20kCy4ztLKRmgDzt/D+nr4Z0/xreXeoX9/FJBcebfuZTFtbbtVYvLUYyecc4Gc4ro/FHiPW9U1ey0HwlIgaRhLeX5TeltDsJGOcFidnHoT9as+Gbm2Cy+CtUitVltrVUMGSRcxEYLcgDnnIGcZrZ8MeCPDvg2KSLw/pNtpscrb5FgXG8+9AGR4V8Az6brE/iDXtSTV9YkRYI5xbiNYIlzgICWIJ3Nk55z2rtBQBxRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFJsGcjrS0UAIFA570tFFABRRRQAHigetGM9aKACiiigAooooAKKKKACiigmgDzzx7p6y+OfBt3Pay3FqlxPHIwPyQMYXCsw75YgD0JzXfwoqoMfSvOvGWtQW/xJ0HTtSnt7SxNuZYp5ztDzsWQIpyBu6cc9a9FgG2MLknHc96AJKKKKACiiigAooooAKRhS0N0oA80S7j1X4xTfbbi1tU0iz8q0QyKsty82N/yk5IGxcYHc16WOleY+INLGoePRc63cPbadpaLfWoiAVZmUHcJGPXHGAMda6jwT470vx1ZzXeml1ET7SkmAxU8q+Ou1lIYHuCKAOmooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKQetLjmigAooooAKKKKACiiigAooooARjgVyPizxnLpurWXh3R7T7drd8plSN3MccUSkBpHfBwASOMEnPStDx1q97oXhPVNS06NZbu2tpJIY26M4XgfnWN8NdJsrjS4PEpvP7W1K/TL37SbwV/upj5VX/dAz3oAXVPAVz4re3PiLUjcW0e0tawbo4pWVg6sw6HBA7dq7SGIQxqgxhQAMelPAA7UUAFFFFABRRRQAUUUUAFBFFFAGP4j8Lad4otYrXUYFmijlWZQeoZehrn9Q8OSeH/Fv/CW2ZUWSWH2S4s4lAJwykSZzjCqp+XHTpXcUyWFJo2jdFdWBBVhkEHqDQBjw+M/Dkog2a5pu6fAjRrlAzE8Y2k5znjHXNbKOHGRyPWuUvPhd4QnjuGj8N6WlxKrBZVgVWjY/wASkfdOecjBzz1rLsPGdv4MMei+J7u7hkjxHFdzxFopl7MZFGwE5+6SDx0oA9BoqO3nS5iWWNtyMMqw7j1qSgAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKMc0UAFFFFABRRRQAUUUUAFFFFABWT4l8SWHhfS5NR1G4jhhQquXPUsQoH1JIFaprhri7XxZ4zfRZrOGex0gLNMzD/V3OQyAH/dZWoAjs/FniLxbewxab4ba00dmHn3upDazL38uL+IEYwcjvxXUeF9JfRNGt7GR4XaIYJhh8pPwXJwPxrTjiRRlVAz6Cn4oAKKKKACiiigAooooAKKKKACiiigAooooAKzdc0Kx13TprK9tkmikU8FQSD6j3rSooA4PwnP4k8LH+yfEK2z6TaxLFZ6gr5kdVHAkXgAgd+5HTmu2tbqK7hSeGRJInGVZTkEVV1WSwa0mjvjD5AU+aJT8oXHevJ9J8U3Hhwpf6FY61L4QilbzpbpQ8KR92g+bzAgPQbfWgD2jIorg7vxxq2ral9i8H2Vlfx28Ykup7qR0Rd2NqoVBy33sjtjnrV2Lxne2E0UGv6JdWIkdIxeKUa23swVVzu3ZJIA+XHNAHX0UyOTcKfQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUhPFJI6ohZuAOTXDaz8WNEtNROk6Wl1rOo5CNBYqGERPQyMT8q+4zx2oA2fFviu28KafLd3gZRt2w4G4yyHOFVRkk1V+HGhX2kaALjWHWTWNRc3l84UDEjAfIAOMKMKP92maX4Z1HVdUg17xMsC3kMLRR2VvKZIIg2CTllBLcDniutjjEaBR0AwKAHUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFR3EqwxM7sFVRkn2qSuZ8deMNN8J6arXvmyS3ZMFvbxR73mYjoFyM4HJ56UAYfhWPUvGN9qOqarJBNo3nvFYwom3cqsULsRy2dp4PHNd4lpDHAsCxoIlXaECgAD0xWZ4Psk07w3YWccYiWGFU2BdoUjqMZOOfetmgCC3sre0BW3hihUnJEahQT+FVtb0e31rT5rO4zsfBDDGUYHKsPcEAj6VoUEZoA4dPEup+E9Ri07Xba6vLGXaI9VhgLBST92RUB244+fCrj3Brcs/Gnh69t0uINa0ySN+jJdxsD+RrYkhVxjAx3HrWVL4T0d1fGnWys/3mCgH3oA1o5VkRXUhlYZBByCKeCDXn0vw31iWwGlr4s1Gy06F2NuNPxFOiFiQjSNuDKAcAbRwBU+ieIb3w5q6eF9fm+0Armx1A5DXAH8En+2B3HBz0FAHdUUisGHFLQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABSFgAc8VHPcRwRtJI2xV5JPQCuD1i48QeM71rPw7cR6dY2rKz6lMrMZzz8kaAjK8csSMelAHoCsGGRyKXNeaWHjzxJ4eR9N8QeDdcv7yA4+1aJbiW1mXsw3uGU46rzj1NO8XfGC10Xw5Be6fZSzapdSQww2Fz+7dGlLKhkAzgbkPQ9jQB6HPcLCm5ug561y2ifEfTNa8Q3GhiG6tbqJXkjFxC8YnRJNhdNygEZ9OtVPCvgG9tnbUvEer3Gq6lM6zgE4htm2sNsS8kDDHqTWF8V20Mi3tJNOgOoSRSRJqFwCI7KLDMzkjk4xkL3OOR1oA9WU5pa4f4TeI9M1nwrBb6dqE+oCxdrV7iVNhdhg5AyeMMMc9MV3AoAKKK53WPG2maNeLZSi4munPywQqGcjOM4yOKAOiorP0TW7HXtNg1GwnE1vOodG+ozz+daGaACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKM0Vz+teK4rBmtLKH7fqJQtFaxyAFzzwSeF6dTQB0GRRXCaf4s8R2Wt2tp4l0u1tYNR3LamCQMyOCPlf5jnhuo9D7V27TLGMuwUHpk0ASUEgdTTFlVvusD9DWJ4o1xtO0e7NkBc6gIz5FtH8zu/QAKOT1oAoeNvFaaY1po1rbx6hfalKsLWokwyQscPIcZIAXdz6gCtjQPDmmeHLBLDS7OG1tkYsqRoFAJOSePc1meEPBcWhx/bdQlOoazOM3F7L8zZPJVM/dTPQD8c11AGKAADFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAN0Nee69qJ1b4maNpNgGkfTIpby9lQ8RxNhFjPux5x/sGvQiMiuR1Xwg9nqd94g8Py/Z9YuoVil80loZQGyNyjnI+YDBH3jnPGADrFwB6U6vJ0+J/iDTPEV1d69oV5ZeE4o0h+2SWkiSJOxUcg8lNxIyB3BzivU7W5ju4I54XV45FDKynIIPSgCWiiigAooooACRWfrOj2WtWUlrfWkF1C+MpKgYZHTg1oYFIRxxQBwOmeIbzwMbXRfEkdw1nt2watjzIwM4VJSOVbGfmOQcfeyQK6e58X6BZRLLc61psKMAVZ7hFDZ6Yyav3thb6hA0F3BHPC4w0cihlP4GsmPwN4cC7ZNGsplzkLNH5oH0DZx+FAFvS/E2j608ken6nZ3Tx/fWKUMV+o7VqA1wup+H7nw94jg1vw7oUE6PbtbXFrbCOAsSwKuScA4wRz61cbxlq9lHJNqnhDU7S3jOTJDIlyceuyMlv0oA66iqmmahFqdlDeQnMUyh0+hq2KACiiigAooooAKKKKACiiigAooooAKKKKACiiigAoooJoAMj1pC49RXNeMNbubL7HpmlzRJq2ouy2wlRmjAXBdmxyAAQM+rCsufwb4suriZ18dalaxtIWSKCG3IRc8KN8THgYHJPSgBvi5P8AhMdUXwwjyfYFMct++CEZQxPlZ6Nu2kEAnAIyOa7OysoLK3SCCGKGNBhUiUKo+gFZvhjwynh6xaF7u4v7iWRpprm5Kl5HPU8AADAAAAArbFACFF9BVK/0aw1IRC6s7afypUmTzYlfa6nKsMjgjJwe1XqKAAAAAVlaxoGkaq8FxqVhbXTWknnQtLGG8tgCMjI68mtWuV+JE+tW3hW9bQRKb5tqJ5MJlcAsAxC4OSFz2oAyfBs6WvjzxPp9lbNLYytBeNdLyizshR4/qFijOBz83OOM+gDpXjHhO/8AFllYLbeGvD95cxJiS5vNZjNvJdSsTuwrFOmMZxjoO1djH471e1tJH1bwbrMNxGcNFap9pBHqpjyD9OtAHZySCNSzEAAZJPauA+GEP2658Uas8huYNQ1aWS0mY7t1vsTaFJ5C53YXpyfWqUvxBufG9zfeGNF0m+s7oW+bp7+Jrd7eN8ruCNhicZwQDzXoelabb6XYw2ttEkMUagBEUKOnpQBzT+G9U8P6pdah4bW2lhvXMs9jO5jTzCctIrAH5j3GAD68CprbxbqMGrW9lrOhz6bDcMI47pponjMh4VDtYsCTwMgZOB1rq8CsPxdb2T6bHcX8sUMFpdW9z5ksgRVZJVK5J46gfWgDcooVgyhlIIIyCOhooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKCaD0rjPGnjWbTb+28OaJELjxBfxs1ukinyYVBwXkYdByfXODQBueIPEmn+HNPkvb6UrGg+6il2YnoABzknisH4e6JdFL7xBrFuIdS1WXzvKPPkQgBY0Hp8qhiP7zGrPhjwdcWtvFP4hvTq2qLnfMwxFyQflQYAxjg4zya6tVxQBy/jLQNQ1WfSr7TPINzp9z5oSYfKynGeexyBVDUNE8Y67am0m1SLSkaaNvOtV3SIgzvVSe56A9q7jA9BRgelAHCw/DW7gbzI/G/iouOB5t2HX8torU8OeBrHQy00s11qN60hla7vJN8hOAOPQcDiumwKKAAcCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACgjNFFAFXUNNtdStntruGOeBxho5F3Kw+lcL4mm1D4ZaJJrNndG40i2l8y5tJEz5EOAP3ZBzgYzj3NeiVW1HT7XVLOSzvLeK5t5RtkilGVcehHcUAVtI17TdZhWSxvra5O0MRDKrlc+uDxWkK4CP4caF4El/tvwtpaWEsKkTwWxKJcISCdyj7zDHHfmr1j8V/B11btK2uW1syOUkhud0U0ZB/ijYBgPcjFAHY0VXs7+21C3S4tZknhkGVkjOQw9qsUAFFFFABSbfSlooAaAc8jimSqrIykZBGCMZ4qWkKgnOOfWgDyWHxTq+haTL4T0qzmk8QRXrxo00TeV9nklZzMrdGEaOPlJGSpFdd4N13UXnvdD12WOXVLEqTMkflrPE2dj7eQCQOQCcZrqTCu/fgbgMD2rD1nwrFqmox38Fzc2F7EjRrPA33lOMhl6NjAxnpz60ATav4rsdJk8grcXl2cYtbRPMkPGemQBxzyRRoHiqy1+S4gijnt7q1YJNbXKbJYyQCMjJ4wRyKPD/he10D7TKjyT3d2wkubmZizzMBgZJ6ADgDoBwKraz4W8/UG1jS7h7HVTGIjOgBEqgkhXU8EZJ+maAOjzRnmuREHj2MbVuNFl/wBpy4P6LUVzF8RbaMSWcvh+7lJ5juWkRAPYqmc/WgDs80Zrg0+IGq6fqQ07WPDt4sxTerWmx1YA8kZbOOnbvRo3ijxnrd/Ow8ORafp8Uyqj3cgEk0ZV8sFUnBDBODjhj6UAd4DQTgVgeD/EcviPSzcXNnJZXcMrQ3Fu/WN1JBGehHoQaseIPEmneH7N7i/u0gO0+WmcvIfRVHLHpwAetACaz4r0nQWVL+8SJ2G4IAXbHrhQTWZpHxP8K67qUOmWGptJdzqzRxvbyR7goycFlA4ANV/A+gXredr/AIhiSTV747xuA3W0J5SHj+7kgnvV7xN4QOt3mn6jZXZsNQ08yeTMsavw6bWBBBGCKAOi8wbMiuck8e6Yb6eztIb7UHtm2Tvaw70hb0JJGeh6ZqpYeCtWaOVNW8U6ndB3JBgYW2xeMAeXjHeug0fQbDQbQWmn26QQgliF7seSx9SSSSaAItK8T6VrIItLtDIG2mJ/kkB9Np5rWzXn3xPsNJ0e3tvFL2pivoNQsUe6gU+c0ZuYwy/LyRtLDHvXRaZ4y0XVtPN/a3qeUDtYSAo6N/dZGwynpwQDzQBvE8Vz2peM9Os5Z7SJZry+hXc9nbpulxzyAcDt61zl58WotI1C3h1XRdUtbKaYwrqBizCTgnOAd4HHdeSQBUfhlb7U/Hcmvx+H7vR7Ke38qae7aPdd8kxlFViVHPIIB56UAT6XonifXPEmk+INZ+yWkNnDMUtYWLsGk28FzjOAo7etegihVA6CloAKKKKACiiigAprxrIpVhkHg06igBkcSRIERQqjoBTZZI4EZ5GVEAyWY4AqWvPfi7fSRwaFpDTyxWms6mllc+USrtH5cjkBhyMlFoAqanPN/wALX0S58O25uYp7Z4dYnjQGNYAHaIh88tvJzjPGK9NHQVn6Polhodktlp9usECYwgrQoAK5/wAf+Fk8a+DdX0B22m9tyiNnGHHzIf8AvoCugooA4T4Q+Mz4n8NLYahmHXNJ/wBEv7d+GV143Y9DjIru6878d/D3Un1hPGXgu4Sy8RwLtlifiHUIx/A/v6GrvgH4o2PjCabSL63k0fxHZjF1pdz8rr/tJ/eX3HqKAO3ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAPSuH+zRad8SbnVZ3KR31lDbL5sJ2hkaQjbIeAT5mMdTiu4IyKpajo9jqts9tfWsNxC5y0ciggn1oAtRTRyLlHVh0yDmn15yfhpeeGbr+0fCuvajBh976fczM9tIvdVQY2k+vNdpoGsLrmnpdrEYslkZSQdrKSCPzBoA0qKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAEZQwIIzmsqfwvpNzJcTT6fayTXClHkaFdxB6845rWooA8+1NPEvg3UFl0LSTrWlyvl7UOsT2uQB8h7rwWIwTknkVo+EvHdzr97c6bqOkyaVqNqqyS27vv2o2dp3AYOdprsCAa5bxP8O9H8U3dvfXaSxXluCI54G2Pg9ie4oA6dZAyg+ozg8GkWaNiQHUlTgjPSuN1LwVrMUFs2i+J76Ga1yVS6kZ45cnOHwfwHHFVIfCHiG+in1C+1dLTWxIxiks2Yw+XgYR1IXd3/OgD0CivOxrnjrWtWlstNsoNJt7Qskt1eoH89g2BsVScKRzknI9K3hrniHTvLS80P8AtOPb80+nygPnp9yTaPx3d+nqAdNRVDSNd07XY55NOuROLeUwyjaylHABIIYA9CPzq/QAUUUUAFGKKKACkNLQ3SgDz/WEe4+KGgmPJMFpdGZAc7UbYFYj0JBH4V3NwqrC8gHIXPXFcf4P1Sx17xh4nnit8XOmTrprysoBKhRJtBzyMuT2612VwwS3dicAKSTjOKAOP+GgEHg+PUbqYGW8eS7mdmBCb2Lbc+ij5foKd4PgtfFFxeeJ7uzilE0wjsRNFloYoyy5G7oS5c5GMjb6Vyngbw5feLY5LvX9QN3pCzuljZqdsNxByQ0seSGPXBJBxjIB4r1m1to7WJYYY0jjRQqqgwAB2AoAlwPQUUUUAFFFFAEN3ZWt/CYLu2huYiQTHKgdSQcjg+hANecanfeB9N8Uy3l1BNDqELsGuJIZktk2nB3NgR+wJr02sHxtc22neFtUvLiDzo4oHZkCglhjtnrQBsPbW9zGqyxRyLwQGAI+tSCJAANowOgrH8KzS3Gi2U8t2t3JJBGzSL0ztGe571tUAFFFFABRRRQAUUUE0AFUNY1qx0OxlvtRvLazt4hlpriQRoPTLHik1nV4tGsJryVS4iUt5a/efHYZ71xWmaNq3jzWbbxB4gt47XRYQXsdImUPIXwQJpSCVBwThRnqOQeKAJr74geILqOCbwt4VfXrZ2ZXuPtC26DhSCpf76nd1XjismfxrqOoXkOi+M9ATwtdT/vdOvHuY542mUjCBsFQxBPBOSN2K9Qgto7eMRxqqqOgUYFRX+m2mpwtBe28VxC4w0cqhlP4UAc58PPF914qtdRj1C3ggvtNumtZhA25G4DKwOT1BHGeK62qel6PYaLAbfTrSC0hJ3eXCgUZ9cCrlABRRRQAVx/xB+Gum+ObeK5WR9N12z+ew1a2+Wa3cdMn+JD3U8EE12FFAHnnw8+IWoXmpTeDvGNulh4oslzlT+61CMf8tYj79x2r0OuN+JPw+j8a6fDcWc5sNd09vO0+/j4aJx2J7qe4qD4Z/EGTxTFc6LrcAsPE+l4jvrQ8b/SVPVGoA7miiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAMnxPqy6Fot3qLKW8iMsoHUt0AH1OB+NZfw00i70XwtBDfLGtzcSTXcipnCGWRpNvI6jdj8Kv8Ai+zN7olyixySyIhkjiQj94y8hecjBIxWF4T+KXh3WdO3T39tZXduRDc2krgPbygAMp5oA7iiobe6iuoUmgkWWKQbldTkEVNQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRiiigBNooIpaKAOBtPDeseDNW1S80mRdQs9Xvxe3FvKBGbUbdrmMjl2YBMA8cH152dB8faLrttcyR3Elq9n/AMfUV7G0EkHruVwCB6HoccHFdIUB7Vzms/D3w9r2oJf32nh7hBjfHK8fmezhSA4/3gaAJdB8baL4kvLq00y68+S1Cs5CMEZT0ZGIw491JFb+RXJeKfCU0unGfw08Wl6xbxFLaaMBEx/cYYwVPuOO2KybK/8AidFerc3elaPc2LIE+xRT7bhGA++ZCdhB9AM0Aeh5orlp/EWq6TA15q+lNFZpFveSBxIY23AbSoPIxk7ulXI/GuhS+Hj4gjvo20wKWNwD8vBwR9c8fWgDdoNZmg+IdP8AElj9t02UzQ7ipOMEMACQR68ircl5BFPHA7gSyglE7tjrigDz/wAPWLeCPiFrEVwwa08UT/bbd/7k6qqNGf8AgKgj1yfSvRXG+PHqK4K712x1vVLnVBBNNa+GHdZP3ZVmuCFPy9mG0j8c1N4B+JcPjG3R5LKe1ZohKsnDQuM/wuOM9MigCja6RJ4F8W3N/DZW8WgXEbSTfZfkFtKF3NIycKFIVs7cnJFa5+LHhJjtj1IyNt3bUhcnHrjHT3rfvNV0tLgWF1NAZZl/1L4JcH279aavh/STh006yDY4YQKOPTp0oAn0vVrHWbSO80+7gureRQ6SwuGVgRkciszxH4ysvDzx2xgur2+lG6KztIzJK4zjOBwFz/EcAdzVI/DXRkvvtVrJfWKsVL21rOY4XK5x8oHHU/dxWxpXhnTdGx9jtwGBch5GMjjcxYjcxJxk9M4oA5q3+LWkqJU1HTNc066hfZJBJp80mD7NGrKw9wSK0JPiLpKwwyx22szedsKImmXBY7lLDI2ccDv9OtdG9nBI254YmPqUBNPW3jXGI0GOBgDigDiZvivYF/8AQ9E8R3kceTcyJpc6fZwMjJV1DOcjogY98Yp134l1HxPZSp4e0YXdvIChbUo5LdD/AHgVZd3Qj+HFdoIVXJCqN3XjrSpCkYwiKq+gGKAOU+GPgqTwH4ZTSZZ0lcyvOwjzsQsc7Vz/AAjoOnFddRjFFABRRRQAUUUUAFcz4y8Wt4aitEtrC41G9u5vKhtYCqs+MZOXIUAZHU966YniuG8VwiTxz4akeQRsi3Kxh5VCvkxZGMZLcDFAEWhaV4j8R6uuqeJrW1s7GD57bTjslkEnaRnXIDKMgbWP3jXeoMKOtJHjaMYxjtTqACiiigAooooAKKKKACiiigArz74neALzV5LfxV4VkWz8WaUN9vJ0W7j/AIoJPUMOmehr0GigDlvh349s/H2hi8ija1voG8m9spOJLaYfeVh/Kupryz4ieGNS8Ja7/wALH8IQGS6jULrGnJwL+AdWA/56KO/eu/8ADHiXTfF+h2utaTOJrS5Tcp7qe6sOxB4IoA1KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAIB7VzetfD7wvrd0l5qOh2dxOnRymDnr2610lI4yKAOM+F8NpY+H20+1ku82szRyRXW0PCwA+QhWIGOOM967SvOPCUA8LePfEelmC5WPVpf7WikKsY5HYlHAbGMgJHxn+KvRlOaAFooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAAgHqKTavoKWigBrxI6lWQMp4II61zjfD3w5/a51VdKgW4ZxIxGdpcADdtzjPA7dq6WigDlbD4fabp2o3d1bzXaQ3Ur3DWglIiWZ8bnA9eKrJ8KtAaSSW/F9qrspRWv7lpfKQ/wAKc8V2dB6UAcomnaJ8PdFSz0uxdY5ZNkcEZDPLIegG8jJ47ntXPn4YXdv4QvbLT7lItWu7k3YuH5SNyxb5V6DqRgetM8c68uneN9LbVLDULjS9PtzeI1tZSTL55YruJRTgooBHf5jXf6Pq9lrmnwX1jOs9vMgdHAxkHocHkUAeZx/DXxFqGuW+oaxcW8jQ2ixM8bkbmQho+3ZlUk9wCO9dZpnj7SkEthqd9HZ39s3kyJcAx7mwCCpPBBBHQ9c11xAIxWRrPhHQvEMezV9JstQA5H2mBZMH23A0Acv4R+IGr67rD22paTHZ2VxmXTrqKQOtxHkY3ejEMCMAjrXoA6V5v49SHwpe+B4tJs4ba1/taOydY0CrHAYJeAR90ZVK9HHSgBaKKKACiiigAooooAKKKKACiiigAOK888XQ3Wt/ETw/pdqsaxWEf9o3Ej5BI8wBVX1+42fwrv53VI3LOFUKSSTjA9a4Xwj/AGp4j8SXniTUrQ2dvEDZ6fGsiuJYc7jMWUn7xOMH+770Ad4gIUZ9KdRRQAUUUUAFFFFABRRRQAUUUUAFFFFAAQGBBGQeCK8c12Cf4H+J38S2EbN4M1WZRqtqvSwlYgC4QdlJPzCvY6yvFWhQ+J/DWqaJOqmO/tZLc7hwNykA/hnNAGnHIk0ayRsHRwGVgcgg96dXn/wG1ubXPhXoclyWNzaxGyl3fe3RMYzn3+WvQKACiiigANYOt+LbXQL+G2vbW9EMq7jeJAWgh5H+sfovXvW8aingjnieOVVdHBVgehBoAWCdLiNZI2V0YBlZTkEHuKkrzTQNfT4fS3mjeIHki09bs/2bdBHkUxNg7GwCVIYt14wRz6ejQTpcxrJGwZGGQwOQRQBLRRRmgAoozTXcL16etADs0m7NVX1C2GD5qnnHynNeUaDf/E17qO60+bTdX06+U3Ae4fyPs2MfuuFYsSG64/h5oA9izQK4GPxb40FwUuvBF4saMPnt7q3k3+uNzrWl4e8eWuq315pt3bS6Ze2jqjW128YkbIyCNjMpB+vagDrDSZHtXLX/AIuuW1tdH0bT1vboQfaJWkmCJEpIABIycnnt2rl/iLc+JNJsbTUZNZSwRr23hdYI96pG8yKxY8dAx5weBQB1HxBhtv7GF7PfW9k1m/nRTTttQOAcA8jI9sjpV7wXrF3r/hnT9Tv7J7C7uYVkltnUqYmI5XnniuD+Juo23iG006y0a9a51KwkXUVt44d6XKoCNpYkIMk9zXoXhWS/l0Gyk1O1S0vXiVpoFfeI2IyRnvzQBrUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFGaAGPGrDBAI+lcRr2ka/oOpDVfBtlp9w9w2y+srlzGJFAO10fOEK8jG3nd7V0mueKdJ8OG1Gp3QgN3J5UI2s29vTgHH1NY11d+Nr3VrlNO0zTbfS0QG3up7rLzscdEVTgdepB6cUAZ3hv4hXs+tXmj+JrfTtKvrcqEgjuxIZVZVIYcDu2K75G3KDjGRXnPiLwf4r8T6ppcd9Boy2Ftd291Lcx3DmbMTq+FTywMErj73SvRUXaoAGMUAcL8YdsHhmLUWGfsFzHcD652/wDs1dzHMjj5WBHtUGoaZa6ray2l7bRXNvMuySKVQyuvoQeCOK5a6+GGl2+nC28PtLoLxyGeM2J2R78Yy0alVcexoA7PcKNwrhAvxRto/JSDw1fbeBcTXkkLv7lFhYD8Catafo/jS7TzNY1WxtpBMJBFaRCVNmxgU3MFPUqc4/hoA7HcPUUbhiuAuPA3jCTz/K8cyxlyxT/QEITOcfx84qHRvh/40guoxrXj2W/sADvggs1t3b/torZFAHou8eopQcmuC8U+E7m0hfUrHxPf6THaQKD5jNNH8owCVLAZ9T1NXfhh4pvPF3hiHUL1UEoZozIoIWYBiN4BAIzjpigDsKKBRQAUHpRRQB5p8U7vUZNY8OaN5txaaPqF2I725hi3ZGDtjLdEDHAyf72K9FtbeO2hWGJQqIAqgdgK5L4gx2urHTNEmvxaS3F5DMimJm80RyK+0EcL93qSK7JRgUALRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRWX4o8S6d4Q0G91vVJlitbOJpXJPLYHCj1J6AUAcD8ByIIvGenJxHYeJb2FQOgG/PH516lXnfwL0S+07wbJquqxGHUdfu5tWuIyMFDK24A++3FeiUAFFFFABQaKKAIp4I7iJo5Y0kVgVZWGQR6GuDbd8ONaeaSR4/DF2nc5j02UH8wjggD+FfLHTdz6DUN1Z297E0N1BHPE3DJIoZW+oPBoAyY/Gvhqa1F1Hr2mNbldwlFyhQj1znFYy/EFtUna10HSL+/k3bRcGMx2vPRvNOFYY5+Uk1u/8Ib4d2hRo1iEHRBEAv5dK0razt7OMRW8EcMa8BUXaB+AoA5htc8WWLot14XF6rctJY3aYj+okKk/gDXC+JPEt/4r8WLpL2mu6fpmnw/aLuFVeH7WzfdTzVIKqMgkg9q9m2j0rO1jTBfWVxFCEjmljKCTbz0prfUmd7Ox5hoPgKLxBd+bJZ3en2kCkQzQaldK+eOD843j3ya9K8OeHbXw3pFrpdqpaG2UKrOSzE4xkkkkn3zUXhG5S40eIBstF+7cY6MO1bYobuyaaajqJtHoKw9T8EeH9X1WLVrvSLKbUIQBHctEDIuCSMHrxk1vUUjQyNI8LaVol3d3djZpDPeENNJklnx0BJPQdh0q9f6fbalaSWd3bxXEEq7XjlUMrD0IPWrPFFAFDTtD03SLVbWw0+0tYFORHBCqLn1wB1q8q7eAMUtFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUhpaKAPN9disvG/jG68LXiy+VBpnmOQMbd8jKCrfeVht6qa7/AEuwh0rTLSwt95htYEgj3uWbaqgDJJJJwOpOa5/xV4MGrv8A2hpd0+lawqbEvYurLnOxx/EvJOKfdeLZNDt7WO/0bWLhvLxNcW0KSRqQBljhs4PJ6UAdNRVLR9asde0+LUNOnE9tLna474OD+tXaACiiigAooooAKKRnVepArmda+Imi6JqTaXILu5vVjEhhtoS7bT09B2oAf4+htbzwxd2t0VMcrRqV3IN37xTj5yB26GtuytYbWBI4YUiRVACqAAB6VwNp4Iv/ABZdrqviDV9TNut297aacWEaxKSTGsgGclVODg9R3r0SJSiAHqBQA8UUGsyTxBYRan/ZslzGtzgEIW5PGen0oA06ZM4jjZjnAGTSq4YZBBFZXibURp+mSEeU0s37mJJJNgdm4Azj60Ac94IabXtY1zxBPva1luPs1lG5yI0i+RmA6fMyls9ea7gDFZnhvRoNB0a1063iESQoAVBz82OTnvzmtOgAooooAKKKKACiiigAooooAKKKKACiisfxZ4t0jwTodxrWt3S21pAPq0jdkQfxMewoAta3rmn+HNLuNU1S6jtbS3QvJI5wAK8r8P6Fe/GjV08VeJ4Z4PDFtIG0jSZPlFzg8TyjuPRTT9C8J638WtRg8UePIHstEibzdM8Ok8Y/hluP7zdwvQV68iLGioiqqKAFVRgAegoAUAKAAMAcAUUUUAFFFFABRRRQAUUUUAFFFFABSEUtFAHJ6zb3+hXseqaVB9ohkYJdWqkDcP769sj9c1t6Xrthq6k2lwrlcbkIKuv1U8joevpV50V8BgDjnmuU1Xw5pd1dSXthfSaZqTctNaOAx/31OVYdfvAjmgj4djrQwPSkLgdSBXFLpfjTTZGnsdftdUgZRtjv7dc/8BMe39aW4sfHlygEmr6PbluhtrVt6fi7MP0oLOmn13TraWWOW9t0MIDShpBmMHpkZyM+9Sabq1pqqyNaSiVY22swUgZwDwT169q8f1DwLbeJ/GEtlDLdh4tp1TUDO4+1NuBWLaCF7McYwPbNewaZp0GmW4gtkCRDoo6Cqko20M4SbvdFyiiipNAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACqWpahZ6dbNLe3UFrFnbvldUGcHjJ78VdrgvivpN9qem6S1loC6+LPU0uJrF3jVZY/KlU538EAuDigC38K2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UUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFcp8RvBDeN9Ht4ba8+w6lYXMd7ZXRXcIpUOQSPQ8j8a6uigDlPAXgUeDhqt1cXn2/UtWu3u7q5KbcknhQOeAMCuroooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACg9KKDQByPiC2ktfGGg6rE2xHL2tyxPBQqxQfXeRXWI2RkVleItPN9p7iMhLiIrLDITja6sGH54x9DS6DrUOrW5KDbLG2yRM52tTs7XJurmtmigUUigooooAKKKKACjNNY4qne6vYacoe8vbe3U95ZAv8zTSuJtLVmR8RLZbzwjqMLlgHTHynBPNW/B1r9i8M6VB3jtY1P1CisjxX4m0W60C6ig1SymkYAKiTKSxyMDANdDoKNFpNojqysIkyG6g4ptyS5XsKMoy2NCiiipKCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKDRQaAMnxPD5+iXq/NxCx+UkE457Vxng1zoviUaUmfKnt1dcnJ43nJJ5Jya9DnTfGwwDkY5rznwnpOrza/bXOoCIPYebb3DBjuYklkx7YcDn0rSM7QcTlqwftIzij0sUtIKWszqCiiigAooNJk0AQ3cxgiZwu7A6A449a880HQovEHjXXr7U7KO+sg6rZvMN8e3Ymdqnj72/kd81teNbq+vb6w8O6fJHG9+Wa4dlJKW6r8xGD3YqP+BGul06wj0+ygtYgBHCgRcDHAGKcZOOxnOnzNXKMXhHw/EwaPRdORgcgrbICD+ArYAxS4oxQ23uVGKWwUUUUigooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigBG+lcXczX2meO7FAh+y6okgkPG1WjXjnOcnd+ldrWN4n0+S905pbZd15bAzWwzwZF5UH2JAoA2BS1m6BrMGuaZBewMGEiDcB1Ru6n0IPatKgAozRSHpQAySZYxuf5R6msjWPF2kaNam4uryNVwSADlmx1AA+orD1ATeMtUvtGhunh0+zeIXDxuVaRsK5QMOcdM49SKn074aaHazvNc2/wBsYsSn2h2cJ06AnA6VrFQSvIxqOd7ROb8MeKrHxb8QodQ0oXqqLSRZvtMTIApK4C56kkLXqgqpBptpbMGhtoo2AxlFA4rxPxV+03d+HNQdE8A6tLp0c7wfbZX8tHKsVJHy8DI70qsoyd4qyLpxaWrPd6K8msfjhrl/bRTwfDLX5UlGUaGeN0b6MKm/4Sv4u6+27SPBmlaHb9C2r3LPKPcKmBWZZ6nRXlvlfG+3/eLc+Ers9fJeJ0H0yDVzw38TdYj8SW3hbxvoCaNqd4G+yXFvJ5ltdEDJVSeQcdjQB6NRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABSEUtFAHJarp954ZabVdEgNyZpF860LYXbk5ZepB5rotO1K21O1E9rKsiZKkg9GBwQfcGrTKGGDXN3GhX+mait5oUsUULyF7i0fO2Vj1cH+90/KgDpc8Vn63qcek6TeXzkEW8Ly7em4gE4/Gse88VahEjLFol28udqkr8gOcZPfH0pqeH7rXZXl124863cKUtIGIgXHc5wWP1oE/Ii+HGnSrpD6zcyM9xrL/bmUrt8pXA2J+C7QT6iuvxUdvbx2sKQwoEjjUKqjoAOgqSgYVXvNPs9QtZLS7tobi3kBDxSIGVs+xqxRQB4x4j0S5+Bl2nijw5NM/hV5lTU9IZiywKzY82H0xnkV7LDNHcRJNE4eORQysOhBGQaxfHWjx6/4N1nS5V3LdWcsZH1U1jfBXV31z4VeGL2Vt8hskiY9yYyY+ff5aAO1ry34xceLfhsR1/4SCMZ/wCANXqVeXfGND/wlPw2fHA8RRj/AMcagD1GiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAoxRRQAm2gKAMAAClooAKKKKACiiigBHQSIyNyGBBrzD4BMbXRvE2iDiHSPEV7bQL/diJV1H/j5r1CvK/A0o8PfGrxzoEzCNNVjtdYs0PG4bDHKR6/MooA9Ury/4zyeX4g+GxxnPieFfzRxXqFeVfGK8tLvxP8PdOgnjm1CPxHbz+QjBnWNc72IHQAGgD1WiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK5Lxz8NNJ8dSWl5PPeafqljn7Nf2UmyWMHqpPdfY11tFAHlq/BTVJspffEnxPcQHrGhSMkf7wFdH4Q+FPhfwVcm90+0muNQYbWvryUzTkf7x6fhXX0UAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAf/Z",
        "w": 730,
        "h": 717,
        "pinR": 10,
        "bank": [
          "Afghanistan",
          "Pakistan",
          "India",
          "China",
          "Nepal",
          "Bhutan",
          "Bangladesh",
          "Myanmar",
          "Sri Lanka"
        ],
        "blanks": [
          {
            "x": 45,
            "y": 95,
            "pin": true,
            "answer": "Afghanistan",
            "fill": "#F5C542",
            "labelW": 100,
            "prompt": "Which country is this pin on?",
            "why": "The country in the far NORTH-WEST corner, above Pakistan."
          },
          {
            "x": 122,
            "y": 183,
            "pin": true,
            "answer": "Pakistan",
            "fill": "#C77DBF",
            "labelW": 78,
            "prompt": "Which country is this pin on?",
            "why": "West of India, between Afghanistan and the Arabian Sea."
          },
          {
            "x": 255,
            "y": 340,
            "pin": true,
            "answer": "India",
            "fill": "#D62828",
            "labelW": 50,
            "prompt": "Which country is this pin on?",
            "why": "The big triangle in the middle that points south into the ocean."
          },
          {
            "x": 465,
            "y": 115,
            "pin": true,
            "answer": "China",
            "fill": "#F4A6B8",
            "labelW": 56,
            "prompt": "Which country is this pin on?",
            "why": "The huge country across the whole TOP, north of the mountains."
          },
          {
            "x": 370,
            "y": 250,
            "pin": true,
            "answer": "Nepal",
            "fill": "#8BC34A",
            "labelW": 54,
            "prompt": "Which country is this pin on?",
            "why": "The long, thin country along India's northern edge. The bigger of the two mountain countries, to the WEST."
          },
          {
            "x": 497,
            "y": 263,
            "pin": true,
            "answer": "Bhutan",
            "fill": "#5B8DD6",
            "labelW": 60,
            "prompt": "Which country is this pin on?",
            "why": "The SMALL mountain country to the EAST of Nepal, squeezed between India and China.",
            "labelDx": -30,
            "labelDy": -24
          },
          {
            "x": 487,
            "y": 345,
            "pin": true,
            "answer": "Bangladesh",
            "fill": "#E8459B",
            "labelW": 96,
            "prompt": "Which country is this pin on?",
            "why": "Nearly wrapped by India, at the top of the Bay of Bengal, just west of Myanmar.",
            "labelDx": -48,
            "labelDy": 30
          },
          {
            "x": 640,
            "y": 420,
            "pin": true,
            "answer": "Myanmar",
            "fill": "#E07B24",
            "labelW": 78,
            "prompt": "Which country is this pin on?",
            "why": "The big country farthest EAST on the map.",
            "labelDx": -40,
            "labelDy": 28
          },
          {
            "x": 291,
            "y": 693,
            "pin": true,
            "answer": "Sri Lanka",
            "fill": "#4B3A8C",
            "labelW": 80,
            "prompt": "Which country is this pin on?",
            "why": "The island just off the southern tip of India."
          }
        ]
      }
    ],
    "extras": [
      {
        "prompt": "Without looking, name every country on the map, west to east.",
        "answer": "Afghanistan and Pakistan in the west. India in the middle. China across the top. Then Nepal, Bhutan, Bangladesh and Myanmar running east. Sri Lanka is the island off India's southern tip."
      },
      {
        "prompt": "Two small countries sit between India and China in the mountains. Which is which?",
        "answer": "Nepal is the long, thin one to the WEST. Bhutan is the small one to the EAST."
      },
      {
        "prompt": "Bangladesh and Myanmar are side by side in the east. How do you tell them apart?",
        "answer": "Bangladesh is the smaller one, almost wrapped by India. Myanmar is the big one farthest east."
      }
    ],
    "drills": [
      "maptype",
      "maplabel",
      "extras"
    ]
  },
  {
    "id": "ela-spelling-5",
    "subject": "ela",
    "title": "Spelling List 5",
    "added": "2026-11-01",
    "quiz": "2026-11-12",
    "note": "Twenty words, test Thursday 11/12. Build it from letters, then spot the right spelling.",
    "type": "bundle",
    "spellWords": [
      "decoy",
      "neutral",
      "moisture",
      "euphoric",
      "awkward",
      "awesome",
      "beautifully",
      "exhausted",
      "precaution",
      "renewable",
      "newsworthy",
      "unauthorized",
      "indescribable",
      "anchored",
      "ascending",
      "bouldering",
      "formations",
      "error",
      "errant",
      "describing"
    ],
    "questions": [
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "decoy",
          "decoi",
          "decoye",
          "dekoy"
        ],
        "answer": "decoy",
        "why": "\"decoy\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "neutrel",
          "nutral",
          "nuetral",
          "neutral"
        ],
        "answer": "neutral",
        "why": "\"neutral\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "moistere",
          "moischure",
          "moistur",
          "moisture"
        ],
        "answer": "moisture",
        "why": "\"moisture\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "euphorric",
          "euphoric",
          "uphoric",
          "euforic"
        ],
        "answer": "euphoric",
        "why": "\"euphoric\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "akward",
          "awkward",
          "awkwerd",
          "awkwad"
        ],
        "answer": "awkward",
        "why": "\"awkward\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "awesume",
          "awesom",
          "awesome",
          "awsome"
        ],
        "answer": "awesome",
        "why": "\"awesome\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "beutifully",
          "beautifully",
          "beautifuly",
          "beautifly"
        ],
        "answer": "beautifully",
        "why": "\"beautifully\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "exausted",
          "exhasted",
          "exhausted",
          "exhuasted"
        ],
        "answer": "exhausted",
        "why": "\"exhausted\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "precaution",
          "precaushun",
          "precation",
          "precausion"
        ],
        "answer": "precaution",
        "why": "\"precaution\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "renewabel",
          "renuable",
          "renewable",
          "renewible"
        ],
        "answer": "renewable",
        "why": "\"renewable\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "newsworthey",
          "newsworthie",
          "newzworthy",
          "newsworthy"
        ],
        "answer": "newsworthy",
        "why": "\"newsworthy\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "unautherized",
          "unauthorrized",
          "unauthorized",
          "unathorized"
        ],
        "answer": "unauthorized",
        "why": "\"unauthorized\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "indescribible",
          "indescribeable",
          "indescribable",
          "indiscribable"
        ],
        "answer": "indescribable",
        "why": "\"indescribable\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "anckored",
          "anchored",
          "anchord",
          "ancored"
        ],
        "answer": "anchored",
        "why": "\"anchored\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "acending",
          "ascending",
          "assending",
          "ascendding"
        ],
        "answer": "ascending",
        "why": "\"ascending\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "boulderring",
          "bouldering",
          "boldering",
          "bouldring"
        ],
        "answer": "bouldering",
        "why": "\"bouldering\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "formatons",
          "formations",
          "fourmations",
          "formasions"
        ],
        "answer": "formations",
        "why": "\"formations\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "errorr",
          "error",
          "eror",
          "errer"
        ],
        "answer": "error",
        "why": "\"error\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "errint",
          "errent",
          "errant",
          "erant"
        ],
        "answer": "errant",
        "why": "\"errant\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "describing",
          "descrbing",
          "discribing",
          "describeing"
        ],
        "answer": "describing",
        "why": "\"describing\" is the one on her list."
      }
    ],
    "drills": [
      "spell",
      "mconly"
    ]
  },
  {
    "id": "sci-ch6-test",
    "subject": "science",
    "title": "Science Test: Chapter 6, Plant Classification",
    "added": "2026-11-01",
    "quiz": "2026-11-06",
    "pin": true,
    "note": "Test Friday 11/6. Built from pp. 137–158: the 18 Words to Know and the Key Ideas on p. 158, in the book's wording.",
    "type": "bundle",
    "words": [
      {
        "word": "vascular plant",
        "meaning": "A plant with tubelike structures that transport water from the roots to the stems and leaves. Ferns, conifers and flowering plants."
      },
      {
        "word": "nonvascular plant",
        "meaning": "A plant that does NOT have tubelike structures to carry water. Mosses and liverworts. Most do not grow very big or tall."
      },
      {
        "word": "rhizoids",
        "meaning": "Thin, rootlike structures that mosses and liverworts have instead of true roots."
      },
      {
        "word": "rhizomes",
        "meaning": "Underground stems. Horsetails and ferns grow from rhizomes."
      },
      {
        "word": "frond",
        "meaning": "The leafy branch of a fern."
      },
      {
        "word": "fiddlehead",
        "meaning": "The coiled-up frond of a young fern. Named because it looks like the top of a violin."
      },
      {
        "word": "annual",
        "meaning": "An angiosperm that lives for only ONE growing season. It grows, flowers, makes seeds and dies all in the same season. Marigolds, tomatoes, sunflowers."
      },
      {
        "word": "biennial",
        "meaning": "An angiosperm that needs TWO growing seasons. Leaves the first year, rests in winter, then flowers, makes seeds and dies the second year. Parsley, carrots, cabbage, onions, foxgloves."
      },
      {
        "word": "perennial",
        "meaning": "An angiosperm that can live for THREE or more years, making new seeds year after year. Trees, bushes like oaks and roses, spearmint, carnations."
      },
      {
        "word": "cotyledon",
        "meaning": "The tiny seed leaf of a plant embryo, with stored food in it. Monocots have one; dicots have two."
      },
      {
        "word": "xylem",
        "meaning": "Tubes that carry water and minerals from the roots to the top of the plant."
      },
      {
        "word": "phloem",
        "meaning": "Tubes that carry sugars and food throughout the plant."
      },
      {
        "word": "cambium",
        "meaning": "A layer of cells tucked between the xylem and phloem. It divides to make more xylem and phloem, so the tree grows wider each year."
      },
      {
        "word": "herbaceous",
        "meaning": "Describes stems that are soft and green, like the stems of most flowers and vegetables."
      },
      {
        "word": "primary root",
        "meaning": "The first root that comes out of a seed."
      },
      {
        "word": "taproot",
        "meaning": "In most dicots, the primary root keeps growing into one big root that goes straight down, with smaller roots branching off. A dandelion has one."
      },
      {
        "word": "fibrous root",
        "meaning": "Many thin roots spreading out in all directions, because the primary root stops growing. Most monocots, like grass, have them."
      },
      {
        "word": "aerial root",
        "meaning": "A root that never touches the soil. It soaks up moisture from the air. Orchids and Spanish moss."
      }
    ],
    "questions": [
      {
        "kind": "multi",
        "prompt": "Which are NONVASCULAR plants? Check ALL that apply.",
        "options": [
          "mosses",
          "liverworts",
          "ferns",
          "horsetails",
          "club mosses",
          "conifers"
        ],
        "answers": [
          "mosses",
          "liverworts"
        ],
        "why": "Only mosses and liverworts. Careful: club mosses are VASCULAR, even with 'moss' in the name."
      },
      {
        "kind": "multi",
        "prompt": "Which are SEEDLESS vascular plants? Check ALL that apply.",
        "options": [
          "horsetails",
          "club mosses",
          "ferns",
          "cycads",
          "mosses",
          "conifers"
        ],
        "answers": [
          "horsetails",
          "club mosses",
          "ferns"
        ],
        "why": "Horsetails, club mosses and ferns. Cycads and conifers have seeds. Mosses are nonvascular."
      },
      {
        "kind": "multi",
        "prompt": "What are the four groups of gymnosperms? Check ALL that apply.",
        "options": [
          "cycads",
          "ginkgoes",
          "gnetophytes",
          "conifers",
          "ferns",
          "monocots",
          "horsetails"
        ],
        "answers": [
          "cycads",
          "ginkgoes",
          "gnetophytes",
          "conifers"
        ],
        "why": "Cycads, ginkgoes, gnetophytes and conifers. Conifers are the biggest group."
      },
      {
        "kind": "multi",
        "prompt": "Which describe MONOCOTS? Check ALL that apply.",
        "options": [
          "one cotyledon",
          "petals in groups of three or six",
          "parallel veins",
          "fibrous roots",
          "scattered vascular bundles",
          "two cotyledons",
          "taproot",
          "branching veins"
        ],
        "answers": [
          "one cotyledon",
          "petals in groups of three or six",
          "parallel veins",
          "fibrous roots",
          "scattered vascular bundles"
        ],
        "why": "Monocots: ONE cotyledon, petals in 3s or 6s, parallel veins, fibrous roots, scattered bundles. Two cotyledons, taproots and branching veins are dicots."
      },
      {
        "kind": "multi",
        "prompt": "Which describe DICOTS? Check ALL that apply.",
        "options": [
          "two cotyledons",
          "petals in groups of four or five",
          "branching veins",
          "taproot",
          "vascular bundles arranged in a ring",
          "one cotyledon",
          "parallel veins",
          "fibrous roots"
        ],
        "answers": [
          "two cotyledons",
          "petals in groups of four or five",
          "branching veins",
          "taproot",
          "vascular bundles arranged in a ring"
        ],
        "why": "Dicots: TWO cotyledons, petals in 4s or 5s, branching veins, a taproot, bundles in a ring."
      },
      {
        "kind": "multi",
        "prompt": "Which products are made from conifer RESIN? Check ALL that apply.",
        "options": [
          "tar",
          "turpentine",
          "rosin for violin bows",
          "aspirin",
          "chocolate",
          "cork"
        ],
        "answers": [
          "tar",
          "turpentine",
          "rosin for violin bows"
        ],
        "why": "Resin gives tar, turpentine, inks, paints, adhesives and rosin. Aspirin, chocolate and cork come from angiosperms."
      },
      {
        "kind": "multi",
        "prompt": "What do roots do? Check ALL that apply.",
        "options": [
          "anchor and support the plant",
          "absorb water and nutrients",
          "store starches and sugars",
          "make the plant's flowers",
          "make food from sunlight"
        ],
        "answers": [
          "anchor and support the plant",
          "absorb water and nutrients",
          "store starches and sugars"
        ],
        "why": "Roots anchor and support, absorb water and nutrients, and can store starches and sugars (beets, sweet potatoes, radishes)."
      },
      {
        "kind": "multi",
        "prompt": "Which are BIENNIALS? Check ALL that apply.",
        "options": [
          "parsley",
          "carrots",
          "onions",
          "marigolds",
          "sunflowers",
          "oak trees"
        ],
        "answers": [
          "parsley",
          "carrots",
          "onions"
        ],
        "why": "Biennials: parsley, carrots, cabbage, onions, foxgloves. Marigolds and sunflowers are annuals; oak trees are perennials."
      },
      {
        "kind": "multi",
        "prompt": "Which are made from ANGIOSPERMS? Check ALL that apply.",
        "options": [
          "rubber",
          "cork",
          "chewing gum",
          "digitalis",
          "turpentine",
          "amber"
        ],
        "answers": [
          "rubber",
          "cork",
          "chewing gum",
          "digitalis"
        ],
        "why": "Rubber, cork, rope, chewing gum, coffee, chocolate and medicines like digitalis come from angiosperms. Turpentine and amber come from conifer resin."
      },
      {
        "kind": "mc",
        "prompt": "What are the two main classifications of plants?",
        "options": [
          "vascular and nonvascular",
          "seedless and seedbearing",
          "monocots and dicots",
          "annuals and perennials"
        ],
        "answer": "vascular and nonvascular",
        "why": "Scientists usually sort plants by how they transport water: vascular or nonvascular."
      },
      {
        "kind": "mc",
        "prompt": "Mosses do not have true roots. What do they have instead?",
        "options": [
          "rhizoids",
          "rhizomes",
          "taproots",
          "fronds"
        ],
        "answer": "rhizoids",
        "why": "Rhizoids are thin, rootlike structures. Rhizomes are the underground stems of ferns and horsetails."
      },
      {
        "kind": "mc",
        "prompt": "Horsetails and ferns grow from underground stems called...",
        "options": [
          "rhizomes",
          "rhizoids",
          "cotyledons",
          "fronds"
        ],
        "answer": "rhizomes",
        "why": "Rhizomes are underground stems. Rhizoids are the rootlike bits on mosses."
      },
      {
        "kind": "mc",
        "prompt": "Why is a young fern's coiled-up frond called a fiddlehead?",
        "options": [
          "It looks like the top of a violin",
          "It makes a sound in the wind",
          "It grows near fiddle makers",
          "It is shaped like a bow"
        ],
        "answer": "It looks like the top of a violin",
        "why": "A fiddle is a violin. The coiled frond looks like the scroll at the top."
      },
      {
        "kind": "mc",
        "prompt": "What is the easiest way to identify a conifer?",
        "options": [
          "Look at its leaves",
          "Count its rings",
          "Measure its height",
          "Smell its resin"
        ],
        "answer": "Look at its leaves",
        "why": "The book says the easiest way is to look at the leaves (needles)."
      },
      {
        "kind": "mc",
        "prompt": "Which tree has its needles bound together in bundles?",
        "options": [
          "pine",
          "fir",
          "spruce",
          "ginkgo"
        ],
        "answer": "pine",
        "why": "Pine needles come in bundles (2, 3 or 5). Fir needles are flat and attached directly; spruce needles are stiff and on little woody pegs."
      },
      {
        "kind": "mc",
        "prompt": "Where are gymnosperm seeds produced?",
        "options": [
          "inside cones",
          "inside fruit",
          "inside flowers",
          "underground"
        ],
        "answer": "inside cones",
        "why": "Gymnosperms have no flowers. Their seeds are usually produced inside cones. Angiosperm seeds are protected inside a fruit."
      },
      {
        "kind": "mc",
        "prompt": "Which tubes carry water and minerals from the roots up to the top of the plant?",
        "options": [
          "xylem",
          "phloem",
          "cambium",
          "rhizomes"
        ],
        "answer": "xylem",
        "why": "Xylem carries water UP. Phloem carries sugars and food."
      },
      {
        "kind": "mc",
        "prompt": "What layer of cells makes a tree grow wider each year?",
        "options": [
          "cambium",
          "xylem",
          "bark",
          "phloem"
        ],
        "answer": "cambium",
        "why": "Cambium sits between the xylem and phloem and keeps making more of both, so a new ring is added each year."
      },
      {
        "kind": "mc",
        "prompt": "How can you tell the approximate age of a tree?",
        "options": [
          "Count its annual rings",
          "Measure its height",
          "Count its branches",
          "Measure its roots"
        ],
        "answer": "Count its annual rings",
        "why": "One ring forms each year. Wide rings mean plenty of water; narrow rings mean less."
      },
      {
        "kind": "mc",
        "prompt": "A baked potato is actually what part of the plant?",
        "options": [
          "a storage stem (tuber)",
          "a root",
          "a seed",
          "a fruit"
        ],
        "answer": "a storage stem (tuber)",
        "why": "The potato is a tuber, a stem that stores food."
      },
      {
        "kind": "mc",
        "prompt": "What kind of root does a dandelion have?",
        "options": [
          "taproot",
          "fibrous root",
          "aerial root",
          "rhizoid"
        ],
        "answer": "taproot",
        "why": "The book shows the dandelion taproot. Grass has fibrous roots."
      },
      {
        "kind": "mc",
        "prompt": "Orchids and Spanish moss have roots that never touch the soil. What are they called?",
        "options": [
          "aerial roots",
          "taproots",
          "fibrous roots",
          "rhizomes"
        ],
        "answer": "aerial roots",
        "why": "Aerial roots take in moisture from the air."
      },
      {
        "kind": "mc",
        "prompt": "A lichen, like reindeer moss, is really two organisms living together. Which two?",
        "options": [
          "algae and fungi",
          "moss and fern",
          "bacteria and moss",
          "algae and moss"
        ],
        "answer": "algae and fungi",
        "why": "The algae make food by photosynthesis; the fungi provide water and protection. Each helps the other."
      },
      {
        "kind": "mc",
        "prompt": "Which heart medicine is made from the purple foxglove?",
        "options": [
          "digitalis",
          "aspirin",
          "penicillin",
          "resin"
        ],
        "answer": "digitalis",
        "why": "Digitalis comes from foxglove. Aspirin, once made from angiosperms, treats fever and inflammation."
      },
      {
        "kind": "mc",
        "prompt": "What is the largest group of gymnosperms?",
        "options": [
          "conifers",
          "cycads",
          "ginkgoes",
          "gnetophytes"
        ],
        "answer": "conifers",
        "why": "Conifers, like pines, firs, spruces and redwoods."
      },
      {
        "kind": "tf",
        "prompt": "Club mosses are closely related to true mosses.",
        "answer": false,
        "why": "FALSE. They look similar but have little in common. Club mosses are vascular; mosses are not."
      },
      {
        "kind": "tf",
        "prompt": "Gymnosperms produce flowers.",
        "answer": false,
        "why": "FALSE. Gymnosperms have no flowers; their seeds grow in cones. ANGIOSPERMS have flowers."
      },
      {
        "kind": "tf",
        "prompt": "Most conifers are evergreen.",
        "answer": true,
        "why": "TRUE. Almost all conifers stay green and make food all year."
      },
      {
        "kind": "tf",
        "prompt": "Monocot stems become thicker each year.",
        "answer": false,
        "why": "FALSE. Monocot stems do NOT get thicker each year. Dicots can, which is why many have woody stems."
      },
      {
        "kind": "tf",
        "prompt": "Dicots are the larger group of angiosperms.",
        "answer": true,
        "why": "TRUE. Most angiosperms are dicots, including broad-leafed trees."
      },
      {
        "kind": "tf",
        "prompt": "Aquatic angiosperms are found only in fresh water.",
        "answer": false,
        "why": "FALSE. They are found in BOTH salt water and fresh water."
      }
    ],
    "sortGroups": [
      {
        "name": "Nonvascular",
        "partOne": true,
        "books": [
          "Mosses",
          "Liverworts"
        ]
      },
      {
        "name": "Seedless vascular",
        "partOne": true,
        "books": [
          "Horsetails",
          "Club mosses",
          "Ferns"
        ]
      },
      {
        "name": "Gymnosperms (seeds in cones)",
        "partOne": true,
        "books": [
          "Cycads",
          "Ginkgoes",
          "Gnetophytes",
          "Conifers",
          "Pine trees",
          "Redwoods"
        ]
      },
      {
        "name": "Angiosperms (flowers and fruit)",
        "partOne": true,
        "books": [
          "Monocots",
          "Dicots",
          "Roses",
          "Grasses"
        ]
      }
    ],
    "extras": [
      {
        "prompt": "Draw the plant classification chart from memory, top to bottom.",
        "answer": "PLANTS split into Vascular and Nonvascular. Nonvascular: mosses and liverworts. Vascular splits into Seedless (club mosses, horsetails, ferns) and Seedbearing. Seedbearing splits into Gymnosperms (cycads, ginkgoes, gnetophytes, conifers) and Angiosperms (dicotyledons and monocotyledons)."
      },
      {
        "prompt": "What is the difference between angiosperms and gymnosperms?",
        "answer": "Angiosperms have flowers, and their seeds are protected inside a fruit. Gymnosperms have no flowers, and their seeds are usually produced inside cones, with only a seed coat for protection."
      },
      {
        "prompt": "Compare monocots and dicots. Give five differences.",
        "answer": "Monocots: one cotyledon, petals in 3s or 6s, parallel veins, fibrous roots, scattered vascular bundles. Dicots: two cotyledons, petals in 4s or 5s, branching veins, a taproot, bundles in a ring."
      },
      {
        "prompt": "Describe the parts of a plant's vascular system.",
        "answer": "Xylem carries water and minerals up from the roots. Phloem carries sugars and food throughout the plant. They are grouped in vascular bundles, with a layer of cambium between them that makes the stem grow wider each year."
      },
      {
        "prompt": "Compare taproots and fibrous roots.",
        "answer": "A taproot is one big root that grows straight down, with smaller roots off it. Most dicots, like the dandelion. Fibrous roots are many thin roots spreading in all directions. Most monocots, like grass."
      },
      {
        "prompt": "Name the three ways angiosperms are classified by growing season.",
        "answer": "Annual (one season), biennial (two seasons), perennial (three or more years)."
      },
      {
        "prompt": "Give examples and uses of conifers.",
        "answer": "Pines, firs, spruces, cedars and redwoods. Wood for lumber, cabinets, fence posts, telephone poles, paper, pencils, plywood and musical instruments. Resin for tar, turpentine, inks, paints, adhesives and rosin."
      },
      {
        "prompt": "Name some products made from plants.",
        "answer": "Food, coffee, hot chocolate, cola, medicines like digitalis and aspirin, rubber, cork, rope, chewing gum, lumber and paper."
      },
      {
        "prompt": "Solve the Problem: Tanya pulled up the dandelions, but a week later they were back everywhere. Why?",
        "answer": "Dandelions have a TAPROOT. She pulled up the leaves and a few thin roots but left the taproot in the ground, and it grew back. She needed to dig up the whole taproot. (The book does not print an answer; this one comes from the taproot section on p. 154.)"
      }
    ],
    "drills": [
      "groupall",
      "meaning",
      "multionly",
      "extras",
      "match"
    ],
    "rival": "Fern Gully FC",
    "matchLength": 8
  },
  {
    "id": "lit-literary-terms",
    "subject": "literature",
    "title": "Literary Terms Test",
    "added": "2026-11-07",
    "quiz": "2026-11-13",
    "note": "Test Friday 11/13. The 20 terms highlighted and numbered on the Handbook of Literary Terms pages, in the handbook's wording plus Knox's own notes.",
    "type": "bundle",
    "words": [
      {
        "word": "alliteration",
        "meaning": "The repetition of consonant sounds at the beginning of words that are close together. Example: wet, windy weather.",
        "sentence": "\"Betty Botter bought some butter\" is an example of ___."
      },
      {
        "word": "antagonist",
        "meaning": "An opponent or adversary. The antagonist works against the protagonist.",
        "sentence": "The villain who keeps trying to stop the hero is the ___."
      },
      {
        "word": "character",
        "meaning": "A person or animal who is one of the actors in a story, poem, or play.",
        "sentence": "Every person or animal acting in a story is a ___."
      },
      {
        "word": "climax",
        "meaning": "The turning point in a story: the moment of greatest intensity.",
        "sentence": "The most exciting moment, when everything turns, is the ___."
      },
      {
        "word": "conflict",
        "meaning": "A struggle between opposing forces. It is the problem in a story, and it drives the story.",
        "sentence": "The problem the characters struggle with is the story's ___."
      },
      {
        "word": "dialogue",
        "meaning": "The conversation between characters.",
        "sentence": "The words the characters say to each other are called ___."
      },
      {
        "word": "fable",
        "meaning": "A short story or poem that has a moral, or teaches a lesson. The characters are usually animals.",
        "sentence": "The Fox and the Grapes is a ___ because animals teach a lesson."
      },
      {
        "word": "fairy tale",
        "meaning": "A story with a vague setting (\"once upon a time\"), characters known only by their role or first name, and good and evil magical creatures.",
        "sentence": "A story that starts \"Once upon a time\" and has a wicked witch is a ___."
      },
      {
        "word": "fantasy",
        "meaning": "Fiction about imaginative characters or situations: people, places, creatures, and events that do not exist in the real world.",
        "sentence": "A story about talking dragons in a made-up kingdom is ___."
      },
      {
        "word": "fiction",
        "meaning": "Any form of prose in which the plot and characters are created by the author.",
        "sentence": "When the author makes up the characters and plot, the story is ___."
      },
      {
        "word": "genre",
        "meaning": "A category, or type, of literature, such as short stories, novels, poetry, drama, biography, or essay.",
        "sentence": "Poetry, drama, and biography are each a different ___."
      },
      {
        "word": "historical fiction",
        "meaning": "Fiction set in a historical period. The setting is the part that is largely factual.",
        "sentence": "A made-up story set during the American Revolution is ___."
      },
      {
        "word": "imagery",
        "meaning": "The use of images that appeal to one or more of the five senses: sight, sound, touch, taste, and smell.",
        "sentence": "Writing that lets you smell the bread and hear the rain uses ___."
      },
      {
        "word": "internal dialogue",
        "meaning": "The mental conversation a character has with him- or herself. A character's thoughts.",
        "sentence": "When we read what a character is thinking to himself, that is ___."
      },
      {
        "word": "memoir",
        "meaning": "Autobiographical writing about the writer's memories of important events or people in his or her past. Not the whole life story.",
        "sentence": "A writer remembering one summer from childhood is writing a ___."
      },
      {
        "word": "metaphor",
        "meaning": "A figure of speech that compares two unlike things WITHOUT using like or as.",
        "sentence": "\"My back is my roof\" is a ___."
      },
      {
        "word": "plot",
        "meaning": "The \"story\" of a work of fiction: the sequence of events.",
        "sentence": "Everything that happens in a story, in order, is the ___."
      },
      {
        "word": "protagonist",
        "meaning": "The main character in a literary work.",
        "sentence": "The main character of a story is the ___."
      },
      {
        "word": "setting",
        "meaning": "The backdrop against which the action takes place: where and when the story happens.",
        "sentence": "A small adobe house on a desert road is the story's ___."
      },
      {
        "word": "simile",
        "meaning": "A figure of speech that uses the words like or as to compare two unlike things.",
        "sentence": "\"White as snow\" and \"sings like a bird\" are each a ___."
      }
    ],
    "extras": [
      {
        "prompt": "What is the difference between a simile and a metaphor?",
        "answer": "Both compare two unlike things. A simile uses LIKE or AS (\"white as snow\"). A metaphor does NOT (\"my back is my roof\")."
      },
      {
        "prompt": "Protagonist vs. antagonist?",
        "answer": "The protagonist is the main character. The antagonist works against the protagonist."
      },
      {
        "prompt": "How can you tell a fable, a fairy tale, and a fantasy apart?",
        "answer": "A fable teaches a lesson (a moral), usually with animal characters. A fairy tale has a vague \"once upon a time\" setting and good and evil magical creatures. A fantasy is any fiction about things that don't exist in the real world."
      },
      {
        "prompt": "What is the difference between plot and setting?",
        "answer": "Plot is what happens, the sequence of events. Setting is where and when it happens."
      },
      {
        "prompt": "Name the five senses that imagery appeals to.",
        "answer": "Sight, sound, touch, taste, and smell."
      },
      {
        "prompt": "How is a memoir different from someone's whole life story?",
        "answer": "A memoir focuses on the writer's memories of important events or people, not the whole life."
      },
      {
        "prompt": "Where in a story is the conflict usually resolved?",
        "answer": "At the climax, the turning point."
      },
      {
        "prompt": "Make up your own example of alliteration.",
        "answer": "Any phrase where nearby words start with the same consonant sound, like \"big brown bear.\""
      }
    ],
    "drills": [
      "meaning",
      "blank",
      "extras",
      "match"
    ],
    "rival": "Plot Twist United",
    "matchLength": 10
  },
  {
    "id": "bible-unit-4-test",
    "subject": "bible",
    "title": "Bible Unit 4 Test: Identity in Christ",
    "added": "2026-11-07",
    "quiz": "2026-11-12",
    "pin": true,
    "note": "Test Thursday 11/12. Every answer on the Unit 4 Study Guide, word for word. Start with Word for word: type each answer and see exactly which words are off.",
    "type": "bundle",
    "exact": [
      {
        "section": "4.1 Sources of Identity",
        "cue": "Ethnicity",
        "answer": "from where you come (people/nation)"
      },
      {
        "section": "4.1 Sources of Identity",
        "cue": "Pop Culture",
        "answer": "popular culture"
      },
      {
        "section": "4.1 Sources of Identity",
        "cue": "Ability/Talent",
        "answer": "given to you by God"
      },
      {
        "section": "4.1 Sources of Identity",
        "cue": "Wealth/Possessions",
        "answer": "given to you by God"
      },
      {
        "section": "4.1 Sources of Identity",
        "cue": "What can go wrong when a person tries to find his identity in one of these things? (a)",
        "answer": "may focus on what he can do rather than God’s desires for him"
      },
      {
        "section": "4.1 Sources of Identity",
        "cue": "What can go wrong when a person tries to find his identity in one of these things? (b)",
        "answer": "something we have/are can become overly important to us, an idol"
      },
      {
        "section": "4.1 Sources of Identity",
        "cue": "What can go wrong when a person tries to find his identity in one of these things? (c)",
        "answer": "might spend time only with similar people instead of reaching out to share Christ"
      },
      {
        "section": "4.1 Gender Confusion",
        "cue": "Transgender",
        "answer": "people who were born male or female, but reject their God-given gender"
      },
      {
        "section": "4.1 The Bible & Your Identity",
        "cue": "The Bible tells me I am... (three things, in order)",
        "answer": "created in the image of God, fallen in Adam, redeemable in Christ"
      },
      {
        "section": "4.1 The Bible & Your Identity",
        "cue": "Redeem",
        "answer": "bought from the slave market of sin and made free from the penalty of sin"
      },
      {
        "section": "4.4 Your Redemption",
        "cue": "Adoption",
        "answer": "to move from one family into another"
      },
      {
        "section": "4.4 Your Redemption",
        "cue": "Positional Sanctification",
        "answer": "adoption; placed into the body of Christ (all believers) when one accepts Christ as Savior"
      },
      {
        "section": "4.4 Your Redemption",
        "cue": "Progressive Sanctification",
        "answer": "gaining a family resemblance to God"
      },
      {
        "section": "4.4 Your Redemption",
        "cue": "Glorification",
        "answer": "when in the presence of God for eternity; our sanctification is complete"
      },
      {
        "section": "4.5 Your Victory in Christ",
        "cue": "Christ’s followers cannot bear fruit unless they ______ in God.",
        "answer": "abide (remain close to)"
      },
      {
        "section": "4.5 Your Victory in Christ",
        "cue": "In Christ, you are... (all six, in order)",
        "answer": "free, not guilty, alive, forgiven, righteous, victorious"
      },
      {
        "section": "4.6 The Battle Within",
        "cue": "Flesh",
        "answer": "fallen nature of a person"
      },
      {
        "section": "4.6 The Battle Within",
        "cue": "The opposite of living in the flesh is living in step with the ______.",
        "answer": "Holy Spirit"
      },
      {
        "section": "4.6 The Battle Within",
        "cue": "Original sin",
        "answer": "all humanity is born with a bent to evil"
      },
      {
        "section": "4.6 The Battle Within",
        "cue": "To conquer the flesh, we must... (two things)",
        "answer": "put off the old self, put on the new self"
      },
      {
        "section": "4.7 The Battle Without",
        "cue": "There are two right reactions to temptation. What are they?",
        "answer": "flee: temptation that is dangerous; fight: stand & fight against temptation"
      }
    ],
    "words": [],
    "drills": [
      "exact",
      "mixed",
      "match",
      "flash"
    ],
    "rival": "Abide Athletic",
    "matchLength": 12,
    "questions": [
      {
        "kind": "mc",
        "prompt": "4.1 Sources of Identity: ETHNICITY means...",
        "options": [
          "from where you come (people/nation)",
          "popular culture",
          "given to you by God",
          "a strict social class"
        ],
        "answer": "from where you come (people/nation)",
        "why": "Ethnicity = from where you come (people/nation).",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.1 Sources of Identity: POP CULTURE means...",
        "options": [
          "popular culture",
          "from where you come (people/nation)",
          "given to you by God",
          "the fallen nature of a person"
        ],
        "answer": "popular culture",
        "why": "Pop Culture = popular culture.",
        "longOptions": true
      },
      {
        "kind": "multi",
        "prompt": "4.1 Sources of Identity: Which TWO are “given to you by God”? Pick two.",
        "options": [
          "Ability/Talent",
          "Wealth/Possessions",
          "Ethnicity",
          "Pop Culture"
        ],
        "answers": [
          "Ability/Talent",
          "Wealth/Possessions"
        ],
        "why": "Ability/Talent and Wealth/Possessions are both given to you by God."
      },
      {
        "kind": "mc",
        "prompt": "4.1 #5a What can go wrong when a person tries to find his identity in one of these things?",
        "options": [
          "He may focus on what he can do rather than God’s desires for him",
          "He may gain a family resemblance to God",
          "He may be placed into the body of Christ",
          "He may live in step with the Holy Spirit"
        ],
        "answer": "He may focus on what he can do rather than God’s desires for him",
        "why": "Study guide 4.1 #5a.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.1 #5b Something we have or are can become overly important to us. What does it become?",
        "options": [
          "an idol",
          "an identity",
          "a talent",
          "a possession"
        ],
        "answer": "an idol",
        "why": "Study guide 4.1 #5b: something we have/are can become overly important to us, an idol.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.1 #5c What else can go wrong?",
        "options": [
          "He might spend time only with similar people instead of reaching out to share Christ",
          "He might move from one family into another",
          "He might flee temptation",
          "He might bear more fruit"
        ],
        "answer": "He might spend time only with similar people instead of reaching out to share Christ",
        "why": "Study guide 4.1 #5c.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.1 Gender Confusion: TRANSGENDER means...",
        "options": [
          "people who were born male or female, but reject their God-given gender",
          "from where you come (people/nation)",
          "popular culture",
          "the fallen nature of a person"
        ],
        "answer": "people who were born male or female, but reject their God-given gender",
        "why": "Transgender = people who were born male or female, but reject their God-given gender.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.1 The Bible tells me I am #1: ______ in the image of God.",
        "options": [
          "created",
          "fallen",
          "redeemable",
          "adopted"
        ],
        "answer": "created",
        "why": "1. Created in the image of God. 2. Fallen in Adam. 3. Redeemable in Christ.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.1 The Bible tells me I am #2: ______ in Adam.",
        "options": [
          "fallen",
          "created",
          "born",
          "glorified"
        ],
        "answer": "fallen",
        "why": "1. Created in the image of God. 2. Fallen in Adam. 3. Redeemable in Christ.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.1 The Bible tells me I am #3: ______ in Christ.",
        "options": [
          "redeemable",
          "victorious",
          "glorified",
          "righteous"
        ],
        "answer": "redeemable",
        "why": "1. Created in the image of God. 2. Fallen in Adam. 3. Redeemable in Christ.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "What does REDEEM mean?",
        "options": [
          "bought from the slave market of sin and made free from the penalty of sin",
          "to move from one family into another",
          "gaining a family resemblance to God",
          "when in the presence of God for eternity"
        ],
        "answer": "bought from the slave market of sin and made free from the penalty of sin",
        "why": "Redeem = bought from the slave market of sin and made free from the penalty of sin.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.4 Your Redemption: ADOPTION means...",
        "options": [
          "to move from one family into another",
          "gaining a family resemblance to God",
          "when in the presence of God for eternity; our sanctification is complete",
          "bought from the slave market of sin"
        ],
        "answer": "to move from one family into another",
        "why": "Adoption = to move from one family into another.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.4 POSITIONAL SANCTIFICATION means...",
        "options": [
          "adoption; placed into the body of Christ (all believers) when one accepts Christ as Savior",
          "gaining a family resemblance to God",
          "when in the presence of God for eternity; our sanctification is complete",
          "to move from one family into another"
        ],
        "answer": "adoption; placed into the body of Christ (all believers) when one accepts Christ as Savior",
        "why": "Positional sanctification = adoption; placed into the body of Christ (all believers) when one accepts Christ as Savior.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.4 PROGRESSIVE SANCTIFICATION means...",
        "options": [
          "gaining a family resemblance to God",
          "adoption; placed into the body of Christ when one accepts Christ as Savior",
          "when in the presence of God for eternity; our sanctification is complete",
          "to move from one family into another"
        ],
        "answer": "gaining a family resemblance to God",
        "why": "Progressive sanctification = gaining a family resemblance to God.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.4 GLORIFICATION means...",
        "options": [
          "when in the presence of God for eternity; our sanctification is complete",
          "gaining a family resemblance to God",
          "to move from one family into another",
          "adoption; placed into the body of Christ"
        ],
        "answer": "when in the presence of God for eternity; our sanctification is complete",
        "why": "Glorification = when in the presence of God for eternity; our sanctification is complete.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.5 #1 Christ’s followers cannot bear fruit unless they ______ in God.",
        "options": [
          "abide",
          "believe",
          "pray",
          "work"
        ],
        "answer": "abide",
        "why": "Abide (remain close to) in God.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.5 What does ABIDE mean?",
        "options": [
          "remain close to",
          "run away from",
          "stand and fight",
          "be born again"
        ],
        "answer": "remain close to",
        "why": "Abide = remain close to.",
        "longOptions": true
      },
      {
        "kind": "multi",
        "prompt": "4.5 #2 In Christ, you are... Pick all SIX.",
        "options": [
          "free",
          "not guilty",
          "alive",
          "forgiven",
          "righteous",
          "victorious",
          "perfect",
          "famous"
        ],
        "answers": [
          "free",
          "not guilty",
          "alive",
          "forgiven",
          "righteous",
          "victorious"
        ],
        "why": "Free, not guilty, alive, forgiven, righteous, victorious. Choose three to memorize."
      },
      {
        "kind": "mc",
        "prompt": "4.6 #1 What is the FLESH?",
        "options": [
          "fallen nature of a person",
          "the human body",
          "a bent to evil",
          "the old self"
        ],
        "answer": "fallen nature of a person",
        "why": "Flesh = fallen nature of a person.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.6 #2 The opposite of living in the flesh is living in step with the ______.",
        "options": [
          "Holy Spirit",
          "law",
          "church",
          "new self"
        ],
        "answer": "Holy Spirit",
        "why": "Living in step with the Holy Spirit.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.6 #3 What is ORIGINAL SIN?",
        "options": [
          "all humanity is born with a bent to evil",
          "fallen nature of a person",
          "something that becomes an idol",
          "rejecting your God-given gender"
        ],
        "answer": "all humanity is born with a bent to evil",
        "why": "Original sin = all humanity is born with a bent to evil.",
        "longOptions": true
      },
      {
        "kind": "multi",
        "prompt": "4.6 #4 To conquer the flesh, we must... Pick TWO.",
        "options": [
          "put off the old self",
          "put on the new self",
          "flee the new self",
          "put on the old self"
        ],
        "answers": [
          "put off the old self",
          "put on the new self"
        ],
        "why": "a. Put off the old self. b. Put on the new self."
      },
      {
        "kind": "multi",
        "prompt": "4.7 There are two right reactions to temptation. Pick TWO.",
        "options": [
          "flee",
          "fight",
          "hide",
          "ignore it"
        ],
        "answers": [
          "flee",
          "fight"
        ],
        "why": "a. Flee: temptation that is dangerous. b. Fight: stand & fight against temptation."
      },
      {
        "kind": "mc",
        "prompt": "4.7 FLEE is for which kind of temptation?",
        "options": [
          "temptation that is dangerous",
          "every small temptation",
          "temptation from friends",
          "temptation you can win"
        ],
        "answer": "temptation that is dangerous",
        "why": "Flee = temptation that is dangerous.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "4.7 What does FIGHT mean?",
        "options": [
          "stand & fight against temptation",
          "argue with whoever tempted you",
          "run from temptation",
          "put on the old self"
        ],
        "answer": "stand & fight against temptation",
        "why": "Fight = stand & fight against temptation.",
        "longOptions": true
      }
    ]
  },
  {
    "id": "hist-india-test",
    "subject": "history",
    "title": "History Test: Ancient India",
    "added": "2026-11-07",
    "quiz": "2026-11-13",
    "pin": true,
    "note": "Test Friday 11/13. All 30 terms worded exactly the way her Blooket says them. Do one level a day if you can.",
    "type": "bundle",
    "words": [
      {
        "word": "Ganges & Indus Rivers",
        "meaning": "major rivers of India that flow melting glaciers near Himalayan Mountains"
      },
      {
        "word": "Monsoon",
        "meaning": "a wind that reverses direction with the change of season"
      },
      {
        "word": "Harappan civilization",
        "meaning": "people who settled in the Indus Valley and established the ancient cities of Harappa & Mohenjo-Daro"
      },
      {
        "word": "Harappa",
        "meaning": "a city of one of the first civilizations in the Indus Valley; the sister city of Mohenjo-Daro"
      },
      {
        "word": "Mohenjo-Daro",
        "meaning": "a city of one of the first civilizations in the Indus Valley; the sister city of Harappa"
      },
      {
        "word": "Sir John Marshall",
        "meaning": "British archaeologist who discovered and helped excavate Harappa and Mohenjo-Daro in the Indus Valley in the 1920s"
      },
      {
        "word": "Pictographs",
        "meaning": "a picture or symbol used in early writing to represent a word, a group of words, or an idea"
      },
      {
        "word": "Aryans",
        "meaning": "nomads believed to have moved into the Indus Valley around 1500 BC; conquered the people of northwestern India"
      },
      {
        "word": "Indo-European",
        "meaning": "a group of languages spoken by people of Europe and parts of Asia"
      },
      {
        "word": "Sanskrit",
        "meaning": "written language of the Aryans"
      },
      {
        "word": "Linguist",
        "meaning": "a scholar who studies languages"
      },
      {
        "word": "Vedas",
        "meaning": "collections of sacred hymn texts of Hinduism"
      },
      {
        "word": "Raja",
        "meaning": "a chief, prince, or ruler in India"
      },
      {
        "word": "Hinduism",
        "meaning": "a major Indian religion based on Vedic religious beliefs; belief in Brahman and reincarnation that serves as a unifying influence in India's diverse society"
      },
      {
        "word": "Brahman",
        "meaning": "Divine being of Hinduism believed to be the cause and material of creation; also called \"the great soul\" or \"the world soul\""
      },
      {
        "word": "Pantheism",
        "meaning": "belief that everything in the universe is part of a supreme being"
      },
      {
        "word": "Reincarnation",
        "meaning": "the belief that after a person dies, he comes back in another form"
      },
      {
        "word": "Karma",
        "meaning": "the Hindu belief that a person's deeds, good or bad, determine his state in reincarnation"
      },
      {
        "word": "Dharma",
        "meaning": "religious duties of a Hindu or a Buddhist"
      },
      {
        "word": "Caste",
        "meaning": "a strict social class a person is born into"
      },
      {
        "word": "Outcaste",
        "meaning": "anyone from outside the groups of the Hindu caste system; bound by strict social restrictions"
      },
      {
        "word": "Gautama, Siddhartha",
        "meaning": "Founder of Buddhism"
      },
      {
        "word": "Buddha",
        "meaning": "the name Siddhartha Gautama took for himself after he left Hinduism; \"Enlightened One\""
      },
      {
        "word": "Enlightened",
        "meaning": "Having received knowledge or understanding"
      },
      {
        "word": "Nirvana",
        "meaning": "The Buddhist belief in a state of complete enlightenment where a person has peace and freedom from desire"
      },
      {
        "word": "Buddhism",
        "meaning": "a religion founded by Siddhartha Gautama; Buddhists follow the Eightfold Path and the Four Noble Truths"
      },
      {
        "word": "Stupa",
        "meaning": "a dome-shaped Buddhist shrine"
      },
      {
        "word": "Chandragupta Maurya",
        "meaning": "Indian warrior who conquered a large part of India and began the Mauryan dynasty"
      },
      {
        "word": "Pataliputra",
        "meaning": "the city chosen by Chandragupta to be the capital of the Mauryan Empire"
      },
      {
        "word": "Asoka",
        "meaning": "Ruler of the Mauryan Empire in ancient India; promoted Buddhism"
      }
    ],
    "exact": [
      {
        "section": "Boss Battle: name the term",
        "cue": "Wind that switches with seasons",
        "answer": "Monsoon"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Written language of the Aryans",
        "answer": "Sanskrit"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Dome-shaped Buddhist shrine",
        "answer": "Stupa"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Deeds decide your next life",
        "answer": "Karma"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Dug up the Indus cities",
        "answer": "Sir John Marshall"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Chandragupta's capital city",
        "answer": "Pataliputra"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Religious duties",
        "answer": "Dharma"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Sacred hymn texts of Hinduism",
        "answer": "Vedas"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Class you're born into",
        "answer": "Caste"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Ruler who promoted Buddhism",
        "answer": "Asoka"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "All is part of a supreme being",
        "answer": "Pantheism"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Picture symbols in early writing",
        "answer": "Pictographs"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Nomads who came around 1500 BC",
        "answer": "Aryans"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Total peace, no desire",
        "answer": "Nirvana"
      },
      {
        "section": "Boss Battle: name the term",
        "cue": "Scholar who studies languages",
        "answer": "Linguist"
      }
    ],
    "extras": [
      {
        "prompt": "Harappa vs. Mohenjo-Daro: what's the difference?",
        "answer": "Each one is the \"sister city\" of the other. Harappa is the sister city of Mohenjo-Daro; Mohenjo-Daro is the sister city of Harappa."
      },
      {
        "prompt": "Siddhartha vs. Buddha?",
        "answer": "Siddhartha Gautama is the Founder of Buddhism. Buddha is the name he took: \"Enlightened One.\""
      },
      {
        "prompt": "Enlightened vs. Nirvana?",
        "answer": "Enlightened = received knowledge or understanding. Nirvana = complete enlightenment, peace, and freedom from desire."
      },
      {
        "prompt": "Caste vs. Outcaste?",
        "answer": "Caste = the strict social class you're born into. Outcaste = anyone outside the caste system."
      },
      {
        "prompt": "Brahman vs. Pantheism?",
        "answer": "Brahman = the divine being, \"the world soul.\" Pantheism = the belief that everything is part of a supreme being."
      },
      {
        "prompt": "Karma vs. Reincarnation?",
        "answer": "Karma = your deeds decide your next life. Reincarnation = coming back in another form."
      },
      {
        "prompt": "Sanskrit vs. Indo-European?",
        "answer": "Sanskrit = written language of the Aryans. Indo-European = a group of languages of Europe and parts of Asia."
      },
      {
        "prompt": "Chandragupta vs. Asoka?",
        "answer": "Chandragupta Maurya began the Mauryan dynasty. Asoka ruled later and promoted Buddhism."
      },
      {
        "prompt": "Harappan civilization vs. Harappa?",
        "answer": "Harappan civilization is the PEOPLE who settled the Indus Valley. Harappa is one of their cities."
      },
      {
        "prompt": "How do dharma, karma, and reincarnation connect?",
        "answer": "Dharma: you do your religious duties. Karma: your good and bad deeds add up. Reincarnation: you die and come back in another form, and karma decides what form."
      }
    ],
    "drills": [
      "meaning",
      "exact",
      "extras",
      "match"
    ],
    "rival": "Mohenjo-Daro Dynamos",
    "matchLength": 10
  },
  {
    "id": "bible-john-15-10",
    "subject": "bible",
    "title": "John 15:10",
    "assess": "quiz",
    "added": "2026-11-07",
    "quiz": "2026-11-13",
    "note": "Quiz Friday 11/13. Word for word, ESV. Carries on from 15:9.",
    "type": "verse",
    "reference": "John 15:10",
    "version": "ESV",
    "text": "If you keep my commandments, you will abide in my love, just as I have kept my Father's commandments and abide in his love."
  },
  {
    "id": "math-one-step-equations",
    "subject": "math",
    "title": "Math Test: One-Step Equations",
    "added": "2026-11-12",
    "quiz": "2026-11-13",
    "pin": true,
    "note": "Test Friday 11/13. Start with First step only: fast reps on picking the right rule. Then Solve for x. Whole numbers and fractions mixed; the cheat sheet has every rule.",
    "type": "bundle",
    "algebra": true,
    "drills": [
      "firststep",
      "solvex"
    ]
  },
  {
    "id": "ela-spelling-6",
    "subject": "ela",
    "title": "Spelling List 6",
    "added": "2026-11-15",
    "quiz": "2026-12-03",
    "note": "Twenty words, test Thursday 12/3 (after Thanksgiving). Spot the right spelling, then build each one from letters.",
    "type": "bundle",
    "spellWords": [
      "status",
      "bulletin",
      "channel",
      "random",
      "versatile",
      "obstinate",
      "intramural",
      "momentous",
      "accustomed",
      "statistics",
      "spectator",
      "grateful",
      "inspiring",
      "imitate",
      "charity",
      "qualified",
      "diagram",
      "association",
      "linguistics",
      "exposure"
    ],
    "questions": [
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "stadus",
          "statis",
          "stattus",
          "status"
        ],
        "answer": "status",
        "why": "\"status\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "bulletan",
          "buletin",
          "bullitin",
          "bulletin"
        ],
        "answer": "bulletin",
        "why": "\"bulletin\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "channel",
          "chanel",
          "channle",
          "channal"
        ],
        "answer": "channel",
        "why": "\"channel\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "rendom",
          "randum",
          "random",
          "randome"
        ],
        "answer": "random",
        "why": "\"random\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "versatil",
          "versitile",
          "versatile",
          "vursatile"
        ],
        "answer": "versatile",
        "why": "\"versatile\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "obstinet",
          "obstanate",
          "obstinnate",
          "obstinate"
        ],
        "answer": "obstinate",
        "why": "\"obstinate\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "intramurral",
          "intramurel",
          "intermural",
          "intramural"
        ],
        "answer": "intramural",
        "why": "\"intramural\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "momintous",
          "momentious",
          "momentus",
          "momentous"
        ],
        "answer": "momentous",
        "why": "\"momentous\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "accustumed",
          "accustomed",
          "acustomed",
          "accustommed"
        ],
        "answer": "accustomed",
        "why": "\"accustomed\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "statistics",
          "statisticks",
          "statstics",
          "statistiks"
        ],
        "answer": "statistics",
        "why": "\"statistics\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "spectater",
          "spectatur",
          "specktator",
          "spectator"
        ],
        "answer": "spectator",
        "why": "\"spectator\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "gratful",
          "grateful",
          "greatful",
          "gratefull"
        ],
        "answer": "grateful",
        "why": "\"grateful\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "inspirring",
          "inspireing",
          "enspiring",
          "inspiring"
        ],
        "answer": "inspiring",
        "why": "\"inspiring\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "imitate",
          "imitait",
          "imatate",
          "immitate"
        ],
        "answer": "imitate",
        "why": "\"imitate\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "cherity",
          "charity",
          "charaty",
          "charitty"
        ],
        "answer": "charity",
        "why": "\"charity\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "qualafied",
          "quallified",
          "qualifyed",
          "qualified"
        ],
        "answer": "qualified",
        "why": "\"qualified\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "dyagram",
          "diagrum",
          "diagramm",
          "diagram"
        ],
        "answer": "diagram",
        "why": "\"diagram\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "asociation",
          "association",
          "associasion",
          "assosiation"
        ],
        "answer": "association",
        "why": "\"association\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "linguistiks",
          "linguistics",
          "lingwistics",
          "linguestics"
        ],
        "answer": "linguistics",
        "why": "\"linguistics\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "exposhure",
          "exposure",
          "expozure",
          "exposur"
        ],
        "answer": "exposure",
        "why": "\"exposure\" is the one on her list."
      }
    ],
    "drills": [
      "spell",
      "mconly"
    ]
  },
  {
    "id": "sci-ch7-test",
    "subject": "science",
    "title": "Science Test: Chapter 7, Atoms and Molecules",
    "added": "2026-11-16",
    "quiz": "2026-11-19",
    "pin": true,
    "note": "Test Thursday 11/19. Every term on her Ch. 7 study guide in the book's wording, plus the Words to Know and Key Ideas from p. 186. Element nature = how an element behaves (from Mrs. Servizzi).",
    "type": "bundle",
    "words": [
      {
        "word": "atom",
        "meaning": "The smallest piece of an element that can be recognized as that element."
      },
      {
        "word": "atomic number",
        "meaning": "The number of protons in an atom's nucleus. Each element has a different one: hydrogen 1, oxygen 8, gold 79."
      },
      {
        "word": "chemical change",
        "meaning": "A process in which atoms join with different types of atoms. Also called a chemical reaction. It usually produces molecules known as compounds."
      },
      {
        "word": "chemical formula",
        "meaning": "Uses chemical symbols and numbers to abbreviate the name of a compound, like CO₂ or H₂O."
      },
      {
        "word": "chemistry",
        "meaning": "The study of matter: what it is made of, what its usual characteristics are, and how it reacts with other matter."
      },
      {
        "word": "element",
        "meaning": "A substance containing only one kind of atom, such as gold, silver, iron, oxygen, and copper."
      },
      {
        "word": "ion",
        "meaning": "An atom that has gained or lost electrons."
      },
      {
        "word": "salt",
        "meaning": "An ionic compound formed from a reaction between an acid and a base. Example: table salt (NaCl)."
      },
      {
        "word": "acid",
        "meaning": "A compound that forms hydrogen ions (H⁺) when dissolved in water. Tastes sour; strong ones are corrosive."
      },
      {
        "word": "base",
        "meaning": "A compound that forms hydroxide ions (OH⁻) when dissolved in water. Tastes bitter and feels slippery."
      },
      {
        "word": "electron",
        "meaning": "The negatively charged (−) part of an atom that travels around the nucleus in shells."
      },
      {
        "word": "proton",
        "meaning": "The positively charged (+) part of an atom, found in the nucleus."
      },
      {
        "word": "neutron",
        "meaning": "The part of an atom with no charge (N), found in the nucleus."
      },
      {
        "word": "nucleus",
        "meaning": "The center section of the atom, made up of the protons and the neutrons."
      },
      {
        "word": "atomic mass",
        "meaning": "The number of protons and neutrons added together. Fluorine has 9 protons and 10 neutrons, so its atomic mass is about 19."
      },
      {
        "word": "covalent bond",
        "meaning": "A bond formed when atoms share pairs of electrons, like in water (H₂O)."
      },
      {
        "word": "Niels Bohr",
        "meaning": "Danish scientist best known for his research on atomic structure. He designed a model of the atom where electrons move in shells, and escaped the Nazis in World War II."
      },
      {
        "word": "Dmitri Mendeleev",
        "meaning": "Russian chemist who in 1869 organized all the known elements into the periodic table."
      },
      {
        "word": "ionic bond",
        "meaning": "A bond formed when positively and negatively charged ions attract each other. Held together by their opposite charges."
      },
      {
        "word": "indicator",
        "meaning": "A substance that changes color when exposed to acid or base solutions, like litmus paper."
      },
      {
        "word": "decomposition",
        "meaning": "A chemical reaction that breaks a complex compound down into two or more simpler compounds."
      },
      {
        "word": "pH scale",
        "meaning": "A scale numbered from 0 to 14 that measures how acidic or basic a solution is. 7 is neutral."
      },
      {
        "word": "chemical symbol",
        "meaning": "An abbreviation for the name of an element, like O for oxygen or Fe for iron."
      },
      {
        "word": "element nature",
        "meaning": "How an element behaves."
      },
      {
        "word": "molecule",
        "meaning": "A unit formed when atoms join with other atoms."
      },
      {
        "word": "compound",
        "meaning": "A substance made when atoms of two or more different elements combine."
      },
      {
        "word": "period",
        "meaning": "A horizontal row of the periodic table. Elements in the same period have the same number of shells."
      },
      {
        "word": "group",
        "meaning": "A vertical column of the periodic table, also called a family. Elements in a group have the same number of outer-shell electrons and share similar properties."
      },
      {
        "word": "alkalis",
        "meaning": "Bases that dissolve in water."
      },
      {
        "word": "neutral",
        "meaning": "Neither acidic nor basic. A pH of 7.0, like pure water."
      }
    ],
    "questions": [
      {
        "kind": "mc",
        "prompt": "What is ELEMENT NATURE?",
        "options": [
          "how an element behaves",
          "where an element is found",
          "the name of an element",
          "the number of protons in an element"
        ],
        "answer": "how an element behaves",
        "why": "Element nature = how an element behaves. Mrs. Servizzi says this one is on the test."
      },
      {
        "kind": "tf",
        "prompt": "Element nature means how an element behaves.",
        "answer": true,
        "why": "TRUE. That is Mrs. Servizzi’s wording, and it’s on the test."
      },
      {
        "kind": "multi",
        "prompt": "What are the three main parts of an atom? Mark ALL correct answers.",
        "options": [
          "protons",
          "neutrons",
          "electrons",
          "molecules",
          "ions"
        ],
        "answers": [
          "protons",
          "neutrons",
          "electrons"
        ],
        "why": "All atoms are made of protons, neutrons, and electrons."
      },
      {
        "kind": "multi",
        "prompt": "Which parts are found in the NUCLEUS? Mark ALL correct answers.",
        "options": [
          "protons",
          "neutrons",
          "electrons",
          "shells"
        ],
        "answers": [
          "protons",
          "neutrons"
        ],
        "why": "The protons and neutrons make up the nucleus. Electrons travel around it."
      },
      {
        "kind": "mc",
        "prompt": "Which part of the atom has a NEGATIVE charge?",
        "options": [
          "electron",
          "proton",
          "neutron",
          "nucleus"
        ],
        "answer": "electron",
        "why": "Electrons (−), protons (+), neutrons (N, no charge)."
      },
      {
        "kind": "mc",
        "prompt": "Which part of the atom has a POSITIVE charge?",
        "options": [
          "proton",
          "electron",
          "neutron",
          "ion"
        ],
        "answer": "proton",
        "why": "Protons (+). Electrons (−). Neutrons have no charge."
      },
      {
        "kind": "mc",
        "prompt": "Which part of the atom has NO charge?",
        "options": [
          "neutron",
          "proton",
          "electron",
          "ion"
        ],
        "answer": "neutron",
        "why": "Neutrons have no charge (N)."
      },
      {
        "kind": "mc",
        "prompt": "Which parts are by far the heaviest parts of an atom?",
        "options": [
          "protons and neutrons",
          "electrons",
          "shells",
          "ions"
        ],
        "answer": "protons and neutrons",
        "why": "Electrons are so light they add almost nothing to the mass."
      },
      {
        "kind": "mc",
        "prompt": "Fluorine has 9 protons and 10 neutrons. What is its atomic mass?",
        "options": [
          "19",
          "9",
          "10",
          "1"
        ],
        "answer": "19",
        "why": "Atomic mass = protons + neutrons. 9 + 10 = 19."
      },
      {
        "kind": "mc",
        "prompt": "Oxygen has 8 protons. What is its atomic number?",
        "options": [
          "8",
          "16",
          "1",
          "79"
        ],
        "answer": "8",
        "why": "Atomic number = number of protons."
      },
      {
        "kind": "mc",
        "prompt": "How many electrons can the FIRST shell hold?",
        "options": [
          "2",
          "8",
          "1",
          "18"
        ],
        "answer": "2",
        "why": "The first shell holds a maximum of 2. The second shell can hold up to 8."
      },
      {
        "kind": "tf",
        "prompt": "In a normal atom, the number of protons equals the number of electrons.",
        "answer": true,
        "why": "TRUE. So a normal atom has no overall charge."
      },
      {
        "kind": "tf",
        "prompt": "An atom that has gained or lost electrons is called a molecule.",
        "answer": false,
        "why": "FALSE. It is called an ION. Lost electrons = positive ion; gained electrons = negative ion."
      },
      {
        "kind": "mc",
        "prompt": "An atom that has LOST electrons becomes a...",
        "options": [
          "positive ion",
          "negative ion",
          "neutron",
          "molecule"
        ],
        "answer": "positive ion",
        "why": "Losing electrons leaves more protons than electrons, so it is positive."
      },
      {
        "kind": "mc",
        "prompt": "Who devised a model of the atom with electrons moving in shells?",
        "options": [
          "Niels Bohr",
          "Dmitri Mendeleev",
          "Luigi Galvani",
          "Alessandro Volta"
        ],
        "answer": "Niels Bohr",
        "why": "The Bohr model: electrons move in shells around the nucleus."
      },
      {
        "kind": "mc",
        "prompt": "Who organized the elements into the first periodic table in 1869?",
        "options": [
          "Dmitri Mendeleev",
          "Niels Bohr",
          "Albert Einstein",
          "Isaac Newton"
        ],
        "answer": "Dmitri Mendeleev",
        "why": "Mendeleev, a Russian chemist. He even left gaps for elements nobody had discovered yet."
      },
      {
        "kind": "tf",
        "prompt": "Niels Bohr was a Russian chemist who made the periodic table.",
        "answer": false,
        "why": "FALSE. Bohr was a DANISH scientist known for atomic structure. Mendeleev made the periodic table."
      },
      {
        "kind": "mc",
        "prompt": "Mendeleev first put the elements in order by their...",
        "options": [
          "atomic weights",
          "colors",
          "names",
          "atomic numbers"
        ],
        "answer": "atomic weights",
        "why": "He ordered them by atomic weight. Scientists later found atomic number works better."
      },
      {
        "kind": "mc",
        "prompt": "The horizontal rows of the periodic table are called...",
        "options": [
          "periods",
          "groups",
          "families",
          "shells"
        ],
        "answer": "periods",
        "why": "Rows = periods. Columns = groups (or families)."
      },
      {
        "kind": "mc",
        "prompt": "The vertical columns of the periodic table are called...",
        "options": [
          "groups or families",
          "periods",
          "shells",
          "compounds"
        ],
        "answer": "groups or families",
        "why": "Elements in a group share similar properties."
      },
      {
        "kind": "multi",
        "prompt": "The periodic table sorts elements into which three categories? Mark ALL correct answers.",
        "options": [
          "metals",
          "nonmetals",
          "metalloids (semi-metals)",
          "compounds",
          "ions"
        ],
        "answers": [
          "metals",
          "nonmetals",
          "metalloids (semi-metals)"
        ],
        "why": "Metals (left), nonmetals (right), and metalloids along the stairstep line."
      },
      {
        "kind": "mc",
        "prompt": "What is the chemical symbol for IRON?",
        "options": [
          "Fe",
          "I",
          "Ir",
          "Fr"
        ],
        "answer": "Fe",
        "why": "From the Latin word ferrum."
      },
      {
        "kind": "mc",
        "prompt": "What is the chemical symbol for SILVER?",
        "options": [
          "Ag",
          "Si",
          "S",
          "Sv"
        ],
        "answer": "Ag",
        "why": "From the Latin word argentum."
      },
      {
        "kind": "mc",
        "prompt": "What is the chemical symbol for SODIUM?",
        "options": [
          "Na",
          "S",
          "So",
          "Sd"
        ],
        "answer": "Na",
        "why": "From the Latin word natrium."
      },
      {
        "kind": "multi",
        "prompt": "Which symbols come from LATIN names? Mark ALL correct answers.",
        "options": [
          "Fe (iron)",
          "Pb (lead)",
          "K (potassium)",
          "O (oxygen)",
          "C (carbon)"
        ],
        "answers": [
          "Fe (iron)",
          "Pb (lead)",
          "K (potassium)"
        ],
        "why": "Fe ferrum, Pb plumbum, K kalium. O and C come from the English names."
      },
      {
        "kind": "tf",
        "prompt": "In a chemical symbol, the first letter is capitalized and the second letter is lowercase.",
        "answer": true,
        "why": "TRUE. Calcium is Ca, chlorine is Cl."
      },
      {
        "kind": "mc",
        "prompt": "In the formula CO₂, what does the small 2 tell you?",
        "options": [
          "There are two atoms of oxygen",
          "There are two atoms of carbon",
          "There are two molecules",
          "It weighs 2"
        ],
        "answer": "There are two atoms of oxygen",
        "why": "CO₂ = one carbon atom and two oxygen atoms."
      },
      {
        "kind": "mc",
        "prompt": "What is the chemical formula for water?",
        "options": [
          "H₂O",
          "CO₂",
          "NaCl",
          "O₂"
        ],
        "answer": "H₂O",
        "why": "Two hydrogen atoms and one oxygen atom."
      },
      {
        "kind": "mc",
        "prompt": "Atoms sharing pairs of electrons form a...",
        "options": [
          "covalent bond",
          "ionic bond",
          "salt",
          "period"
        ],
        "answer": "covalent bond",
        "why": "Covalent = sharing. Water and oxygen gas have covalent bonds."
      },
      {
        "kind": "mc",
        "prompt": "Positively and negatively charged ions attracting each other form a...",
        "options": [
          "ionic bond",
          "covalent bond",
          "molecule",
          "neutron"
        ],
        "answer": "ionic bond",
        "why": "Ionic bonds are held together by opposite charges, like table salt."
      },
      {
        "kind": "multi",
        "prompt": "Which are the types of chemical reactions? Mark ALL correct answers.",
        "options": [
          "synthesis",
          "decomposition",
          "single replacement",
          "double replacement",
          "evaporation"
        ],
        "answers": [
          "synthesis",
          "decomposition",
          "single replacement",
          "double replacement"
        ],
        "why": "Synthesis (combine), decomposition (break apart), single replacement (one element replaces another), double replacement (two switch places)."
      },
      {
        "kind": "mc",
        "prompt": "In a SYNTHESIS reaction, molecules...",
        "options": [
          "combine to form new substances",
          "break apart",
          "switch places",
          "replace one element"
        ],
        "answer": "combine to form new substances",
        "why": "Synthesis = combine. Decomposition = break apart."
      },
      {
        "kind": "mc",
        "prompt": "When our bodies digest sugar into water and carbon dioxide, that is a...",
        "options": [
          "decomposition reaction",
          "synthesis reaction",
          "single replacement",
          "double replacement"
        ],
        "answer": "decomposition reaction",
        "why": "A complex compound broken into simpler compounds."
      },
      {
        "kind": "tf",
        "prompt": "When elements combine into a compound, the compound usually has properties very different from the original elements.",
        "answer": true,
        "why": "TRUE. Sodium is explosive in water and chlorine is a poisonous gas, but together they make table salt."
      },
      {
        "kind": "mc",
        "prompt": "Acids form ______ when dissolved in water.",
        "options": [
          "hydrogen ions (H⁺)",
          "hydroxide ions (OH⁻)",
          "salt",
          "electrons"
        ],
        "answer": "hydrogen ions (H⁺)",
        "why": "Acids = hydrogen ions. Bases = hydroxide ions."
      },
      {
        "kind": "mc",
        "prompt": "Bases form ______ when dissolved in water.",
        "options": [
          "hydroxide ions (OH⁻)",
          "hydrogen ions (H⁺)",
          "protons",
          "molecules"
        ],
        "answer": "hydroxide ions (OH⁻)",
        "why": "Bases = hydroxide ions."
      },
      {
        "kind": "multi",
        "prompt": "Which describe ACIDS? Mark ALL correct answers.",
        "options": [
          "sour taste",
          "strong ones are corrosive",
          "pH from 0 to 6.9",
          "bitter taste",
          "feel slippery"
        ],
        "answers": [
          "sour taste",
          "strong ones are corrosive",
          "pH from 0 to 6.9"
        ],
        "why": "Acids: sour, can be corrosive, pH below 7. Bitter and slippery describe bases."
      },
      {
        "kind": "multi",
        "prompt": "Which describe BASES? Mark ALL correct answers.",
        "options": [
          "bitter taste",
          "feel slippery",
          "pH from 7.1 to 14",
          "sour taste",
          "form hydrogen ions"
        ],
        "answers": [
          "bitter taste",
          "feel slippery",
          "pH from 7.1 to 14"
        ],
        "why": "Bases: bitter, slippery, pH above 7."
      },
      {
        "kind": "mc",
        "prompt": "On the pH scale, what number is NEUTRAL?",
        "options": [
          "7",
          "0",
          "14",
          "1"
        ],
        "answer": "7",
        "why": "Pure water has a pH of 7.0."
      },
      {
        "kind": "mc",
        "prompt": "A substance with a pH of 1 is...",
        "options": [
          "highly acidic",
          "highly basic",
          "neutral",
          "slightly basic"
        ],
        "answer": "highly acidic",
        "why": "0 is highly acidic, 14 is highly basic."
      },
      {
        "kind": "mc",
        "prompt": "A substance with a pH of 13 is...",
        "options": [
          "highly basic",
          "highly acidic",
          "neutral",
          "slightly acidic"
        ],
        "answer": "highly basic",
        "why": "Bases measure 7.1 to 14 on the scale."
      },
      {
        "kind": "mc",
        "prompt": "The term pH comes from French words meaning...",
        "options": [
          "the power of hydrogen",
          "the part of hydrogen",
          "pure hydrogen",
          "the point of heat"
        ],
        "answer": "the power of hydrogen",
        "why": "pH = “the power of hydrogen.”"
      },
      {
        "kind": "mc",
        "prompt": "If you dip BLUE litmus paper into an ACID, it turns...",
        "options": [
          "red",
          "blue",
          "green",
          "yellow"
        ],
        "answer": "red",
        "why": "Acid turns blue litmus red. Base turns red litmus blue."
      },
      {
        "kind": "mc",
        "prompt": "If you dip RED litmus paper into a BASE, it turns...",
        "options": [
          "blue",
          "red",
          "green",
          "purple"
        ],
        "answer": "blue",
        "why": "Base turns red litmus blue."
      },
      {
        "kind": "mc",
        "prompt": "When an acid and a base come in contact, they...",
        "options": [
          "neutralize each other",
          "explode",
          "turn into metals",
          "become ions"
        ],
        "answer": "neutralize each other",
        "why": "The reaction produces water and a salt."
      },
      {
        "kind": "mc",
        "prompt": "An acid reacting with a base produces water and a...",
        "options": [
          "salt",
          "metal",
          "gas",
          "neutron"
        ],
        "answer": "salt",
        "why": "A salt is an ionic compound formed from a reaction between an acid and a base."
      },
      {
        "kind": "mc",
        "prompt": "Bases that dissolve in water are called...",
        "options": [
          "alkalis",
          "acids",
          "salts",
          "indicators"
        ],
        "answer": "alkalis",
        "why": "Alkalis = bases that dissolve in water."
      },
      {
        "kind": "multi",
        "prompt": "Which are examples of SALTS? Mark ALL correct answers.",
        "options": [
          "table salt (NaCl)",
          "salt substitute (KCl)",
          "chalk (CaCO₃)",
          "water (H₂O)",
          "vinegar"
        ],
        "answers": [
          "table salt (NaCl)",
          "salt substitute (KCl)",
          "chalk (CaCO₃)"
        ],
        "why": "Table salt, salt substitute, and chalk are all salts."
      }
    ],
    "extras": [
      {
        "prompt": "Dmitri Mendeleev: who was he and what did he do?",
        "answer": "A Russian chemist. In 1869 he came up with a way to organize all the elements known at that time: the periodic table. He put them in order by atomic weight, grouped them into rows and columns by their chemical and physical properties, and left gaps for elements that hadn't been discovered yet. (Book p. 167)"
      },
      {
        "prompt": "Niels Bohr: who was he and what did he do?",
        "answer": "A Danish scientist born in 1885, best known for his research on atomic structure. He devised a model of the atom with electrons moving in shells (the Bohr model). He escaped the Nazis in 1943 on a fishing boat to Sweden. (Book pp. 164–165)"
      },
      {
        "prompt": "List the three parts of an atom and their charges.",
        "answer": "Proton: positive (+), in the nucleus. Neutron: no charge (N), in the nucleus. Electron: negative (−), travels around the nucleus in shells."
      },
      {
        "prompt": "What is the difference between atomic number and atomic mass?",
        "answer": "Atomic number = the number of protons. Atomic mass = protons + neutrons added together."
      },
      {
        "prompt": "What are the two kinds of atomic bonds? How are they different?",
        "answer": "Covalent bond: atoms SHARE pairs of electrons. Ionic bond: positive and negative ions ATTRACT each other."
      },
      {
        "prompt": "What are the four types of chemical reactions?",
        "answer": "Synthesis: molecules combine. Decomposition: compounds break apart. Single replacement: one element replaces another. Double replacement: two elements switch places."
      },
      {
        "prompt": "Describe the pH scale.",
        "answer": "It is numbered 0 to 14. Acids are 0 to 6.9 (0 = highly acidic). Bases are 7.1 to 14 (14 = highly basic). 7 is neutral, like pure water."
      },
      {
        "prompt": "What is an indicator? Give an example.",
        "answer": "A substance that changes color when exposed to an acid or a base. Litmus paper: acid turns blue litmus red; base turns red litmus blue. Red cabbage juice works too."
      },
      {
        "prompt": "How is a salt formed?",
        "answer": "From a reaction between an acid and a base. It contains positive ions from a base and negative ions from an acid."
      },
      {
        "prompt": "Element Nature: what does it mean?",
        "answer": "How an element behaves. (Mrs. Servizzi’s own wording — this is a question on the test.)"
      },
      {
        "prompt": "Solve the Problem: a fire ant bite hurts because of the acid it contains. What could you use from your kitchen or bathroom to help, and why would it work?",
        "answer": "A base, like baking soda or an antacid. A base neutralizes an acid. (Our answer, built from the neutralizing section on p. 181. The book doesn't print one.)"
      }
    ],
    "drills": [
      "meaning",
      "multionly",
      "mixed",
      "extras",
      "match"
    ],
    "rival": "Proton Power FC",
    "matchLength": 10
  },
  {
    "id": "bible-john-15-11",
    "subject": "bible",
    "title": "John 15:11",
    "assess": "quiz",
    "added": "2026-11-16",
    "quiz": "2026-11-20",
    "note": "Quiz Friday 11/20. Word for word, ESV. Carries on from 15:10.",
    "type": "verse",
    "reference": "John 15:11",
    "version": "ESV",
    "text": "These things I have spoken to you, that my joy may be in you, and that your joy may be full."
  },
  {
    "id": "bible-john-15-1-3",
    "subject": "bible",
    "title": "John 15:1–3",
    "assess": "quiz",
    "added": "2026-12-01",
    "quiz": "2026-12-04",
    "note": "Quiz Friday 12/4. Three verses, word for word, ESV. He has learned these before; work one verse at a time.",
    "type": "verse",
    "reference": "John 15:1–3",
    "version": "ESV",
    "text": "I am the true vine, and my Father is the vinedresser. Every branch in me that does not bear fruit he takes away, and every branch that does bear fruit he prunes, that it may bear more fruit. Already you are clean because of the word that I have spoken to you.",
    "lines": [
      "I am the true vine, and my Father is the vinedresser.",
      "Every branch in me that does not bear fruit he takes away, and every branch that does bear fruit he prunes, that it may bear more fruit.",
      "Already you are clean because of the word that I have spoken to you."
    ]
  },
  {
    "id": "bible-john-15-4-5",
    "subject": "bible",
    "title": "John 15:4–5",
    "assess": "quiz",
    "added": "2026-12-07",
    "quiz": "2026-12-09",
    "note": "Quiz Wednesday 12/9. Two verses, word for word, ESV. He has learned both before.",
    "type": "verse",
    "reference": "John 15:4–5",
    "version": "ESV",
    "text": "Abide in me, and I in you. As the branch cannot bear fruit by itself, unless it abides in the vine, neither can you, unless you abide in me. I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing.",
    "lines": [
      "Abide in me, and I in you. As the branch cannot bear fruit by itself, unless it abides in the vine, neither can you, unless you abide in me.",
      "I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing."
    ]
  },
  {
    "id": "bible-john-15-6-9",
    "subject": "bible",
    "title": "John 15:6–9",
    "assess": "quiz",
    "added": "2026-12-07",
    "quiz": "2026-12-11",
    "note": "Quiz Friday 12/11. Four verses, word for word, ESV. Work one verse at a time; he has learned each one before.",
    "type": "verse",
    "reference": "John 15:6–9",
    "version": "ESV",
    "text": "If anyone does not abide in me, he is thrown away like a branch and withers; and the branches are gathered, thrown into the fire, and burned. If you abide in me, and my words abide in you, ask whatever you wish, and it will be done for you. By this my Father is glorified, that you bear much fruit and so prove to be my disciples. As the Father has loved me, so have I loved you. Abide in my love.",
    "lines": [
      "If anyone does not abide in me, he is thrown away like a branch and withers; and the branches are gathered, thrown into the fire, and burned.",
      "If you abide in me, and my words abide in you, ask whatever you wish, and it will be done for you.",
      "By this my Father is glorified, that you bear much fruit and so prove to be my disciples.",
      "As the Father has loved me, so have I loved you. Abide in my love."
    ]
  },
  {
    "id": "bible-john-15-10-11",
    "subject": "bible",
    "title": "John 15:10–11",
    "assess": "quiz",
    "added": "2026-12-07",
    "quiz": "2026-12-16",
    "note": "Quiz Wednesday 12/16. Two verses, word for word, ESV.",
    "type": "verse",
    "reference": "John 15:10–11",
    "version": "ESV",
    "text": "If you keep my commandments, you will abide in my love, just as I have kept my Father's commandments and abide in his love. These things I have spoken to you, that my joy may be in you, and that your joy may be full.",
    "lines": [
      "If you keep my commandments, you will abide in my love, just as I have kept my Father's commandments and abide in his love.",
      "These things I have spoken to you, that my joy may be in you, and that your joy may be full."
    ]
  },
  {
    "id": "ela-spelling-7",
    "subject": "ela",
    "title": "Spelling List 7",
    "added": "2026-12-07",
    "quiz": "2026-12-17",
    "note": "Twenty words, test Thursday 12/17. Spot the right spelling, then build each one from letters.",
    "type": "bundle",
    "spellWords": [
      "pedestal",
      "offense",
      "apology",
      "defense",
      "bilingual",
      "individual",
      "celebrate",
      "impose",
      "tournament",
      "anxious",
      "potential",
      "essential",
      "sufficient",
      "especially",
      "omniscient",
      "official",
      "strategy",
      "discussion",
      "replacement",
      "antiquated"
    ],
    "questions": [
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "peddestal",
          "pedistal",
          "pedestal",
          "pedestel"
        ],
        "answer": "pedestal",
        "why": "\"pedestal\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "ofense",
          "offence",
          "offens",
          "offense"
        ],
        "answer": "offense",
        "why": "\"offense\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "appology",
          "apology",
          "apolagy",
          "apoligy"
        ],
        "answer": "apology",
        "why": "\"apology\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "defens",
          "difense",
          "defense",
          "defence"
        ],
        "answer": "defense",
        "why": "\"defense\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "billingual",
          "bilingual",
          "bilinguel",
          "bilingul"
        ],
        "answer": "bilingual",
        "why": "\"bilingual\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "individuel",
          "indevidual",
          "individual",
          "indivigual"
        ],
        "answer": "individual",
        "why": "\"individual\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "celabrate",
          "cellebrate",
          "celebrait",
          "celebrate"
        ],
        "answer": "celebrate",
        "why": "\"celebrate\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "imposse",
          "impose",
          "empose",
          "impoze"
        ],
        "answer": "impose",
        "why": "\"impose\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "tornament",
          "turnament",
          "tournament",
          "tournamint"
        ],
        "answer": "tournament",
        "why": "\"tournament\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "anxous",
          "anxiuos",
          "ancious",
          "anxious"
        ],
        "answer": "anxious",
        "why": "\"anxious\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "potenshal",
          "potential",
          "potencial",
          "potentail"
        ],
        "answer": "potential",
        "why": "\"potential\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "essentail",
          "esential",
          "essencial",
          "essential"
        ],
        "answer": "essential",
        "why": "\"essential\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "sufficent",
          "suficient",
          "sufficient",
          "sufficiant"
        ],
        "answer": "sufficient",
        "why": "\"sufficient\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "especialy",
          "espescially",
          "especially",
          "expecially"
        ],
        "answer": "especially",
        "why": "\"especially\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "omnicient",
          "omnisient",
          "omniscent",
          "omniscient"
        ],
        "answer": "omniscient",
        "why": "\"omniscient\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "official",
          "oficial",
          "offical",
          "officail"
        ],
        "answer": "official",
        "why": "\"official\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "strategy",
          "stradegy",
          "stratagy",
          "strategey"
        ],
        "answer": "strategy",
        "why": "\"strategy\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "discution",
          "discussion",
          "discusion",
          "disscussion"
        ],
        "answer": "discussion",
        "why": "\"discussion\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "repleacement",
          "replacement",
          "replacemant",
          "replacment"
        ],
        "answer": "replacement",
        "why": "\"replacement\" is the one on her list."
      },
      {
        "kind": "mc",
        "prompt": "Which spelling is correct?",
        "options": [
          "antikuated",
          "antequated",
          "antiquaited",
          "antiquated"
        ],
        "answer": "antiquated",
        "why": "\"antiquated\" is the one on her list."
      }
    ],
    "drills": [
      "spell",
      "mconly"
    ]
  },
  {
    "id": "hist-asia-map",
    "subject": "history",
    "title": "Asia Map Quiz",
    "assess": "quiz",
    "added": "2026-12-07",
    "quiz": "2026-12-09",
    "pin": false,
    "note": "Map quiz was Wednesday 12/9. Kept up through Monday 12/14 as an example; it disappears Tuesday. The 8 FIND countries from Mrs. Martinez's map sheet.",
    "type": "bundle",
    "maps": [
      {
        "id": "asia-find",
        "title": "East and Southeast Asia",
        "src": "data:image/jpeg;base64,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XiC6Ctptha2id/7Rky5+gjJA/E1Bp+halNrMepeINSjujb5+zWtvCY4YiRgscklm9CeldLRQBW1KxtdTsLixv4UntLhDHLE44ZT1Fee2Nxc/DBLHTtWuBd+Gbm8WysJ+fNsy+diSZ4ZOCN3avS6wPHnh6z8UeEtS0nUImlimiLLs++si/MjL7hgCKAN+ivP/AIOeM4/Eng7T49Tuol1+2X7NeW7nbJ5qcE7TzyAD+Jr0CgAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAoorD8U+IItFsmECC71OT5bWyQ/PM56DHYdyewBoAt6vrNppRhS4LvcTkrBbxLuklI5O1fYck9BWfeyeItRtzHp8NvpBY4M9ywmkUeqovy5+rVV8E+HryxV9V8RTLdeIbtR5zg5SBevlR+ij1HWuroA5zwR4Rs/CVjcQWc000lzJ5s0kh+8/cgdq6OiigAooooAK57x74mj8IeGbjWJrdrlIWRPLVtv3mC5J5x1/pXQ1HcQRXMDw3MSSwuMMjqGVh7g0AedfC/SoNW1e8+IPn7bjWbcQi0iAEcKK38R6s/yjnjHPFek14frdje/B/xLb6poU4fwhq16I7vTZDnyJWyd8fpwD+XOeK9woAKbIiyRskiq6MCrKwyCD1BFOooA8q+EdvN4Z8YeLfBgleTTLFor2wUjiKKbcSmfYjH4H1r1WvM/A8kt98ZPH126bYoIbO0TPfb5mT+efzr0ygAooooAKKKKACiiigAoopssiQxPJKwWNFLMx6ADqaAPO/ih4h1RNW0Lw34V1KOz1XULjE8qwrM8MW0nJUggZ659vesRfA/xD8OzveaN46u9bD58y1v4kGT6qWyB+lSfCFl8UeMvE3jKSJxGziztGbkFQAWI+gCLn6167QB5TYfCCx1WeLUvG9xcarqD/vJYWkxHk/wnH3gOnGBXqVvBFbW8UFtGkUEShI40UKqKBgAAdAB2qSigAooooAzPE+rDQvD+oaobeS5FpC0phjIDPjsCeK4j4M6RHIur+MlDwN4mkFyLQ8+SgZ8ZPcncTxxSfG6OP8As/SJL6/vINJN0Ib2G1lCM8bYO/32lcY9GNegaTYWul6Za2OnoI7S3jEcS5Jwo6cnrQBbooooAKKKKACiiigAoopA6nOCDjrjmgBaKKKAOM8afDrQ/E7veGL7BrYX9zqdqAs0bdiezfj+YrhbHXfF/wAKtWtrPx9fP4h8J3cgih1xIiJbOQnAE6jPynPXJ+vavZNSvrbTLCe9v5kgtYVLySOcBRXjcOr2Px5i1rRLa+1PSNM02WMv9ndc3qPuxvyOACmcA/yoA9rjdJI1eNldGAZWU5BB6EGnV4/8KbrXPB/jC5+HPiW7+32sVn9s0TUHb55bdWCGJh/eXI49FPbFewUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQByPxG8TzeH9Pt7fTozLq+oP5FogXcd3rjueeM8dz0wY/Afg5dEB1DU3+061OCZJWYt5e7lgCepJ6t39hWRrPinRNC+KMNvrdjdRaheCK2sb6U5gKt94Keindwe5zXpNABRRRQAUUUUAFFFFABRRRQB5T4juX8eePj4Qks1t7LQriHUbmWY5NxjaVVBjgEOwJNerV5j4ekkuPjv4qAjEYt7OBC56upRCMfiT+Vd9rmtadoVmbrVruK2h6AueWPoAOT+FAGhUN5d29lbvPdzRwQopZnkYKAB1OTXn03jTV/Ets0fgjTp1ycfbLqMBQPUZOB+OfpWPafBuLW7pr/4gajdatcsQfs6zt5WPRjgfkoUcUAbnwZSfUNIvfE93H5Muty+csWOiKzbT+O4/gB616HUVpbQ2dpDbWsaxW8KLHHGowFUDAA9gBUtABRRRQAVzniHxno+hzrb3EstxesQFtbSIzSEntgdD9SKi8ZeK10Saz0zTrY6h4g1A7bSyQ4wO8sh/hjXue+MD2Z4P8E2Hh2Vr12e71eUHzruUkkljk7R0Ufr70AZs3j27kuo4bbw3rMEbdZruxlGP+Aqpz+dWtX1TxdqMMZ8IabpkS5IefWXli/75jVS34k12dFAHl8Vt8YzMrS33ghYweVEdy2R+Qq1rGi/ETXNOksLzVvDllbTgxztZwTFyh4IBZuK9GooAyvC2hWfhnw9Y6PpqFbW0jEa5OSx6lj7kkn8a1aZNLHBE8szpHEgLM7nAUDqST0FYUPjTwzPqKWEOvaZJdv9yNblSW+hzg0AdBRRWVqniLStMeWK6vYRcxrvNurgykYyPl68+9AGo7rGjPIwVFGSzHAAqnaarYXfmfZbqKZYxl3Q5Uf8C6V5hrs+s/EySLSbK1udK0IOWurp/vOB0APQnn7vPrniuusfh5oFnpsFlHFctHFj52uH3Nj1wQP0oA8++JPxC8NawJdHfQb7UruPeLaUqsRV8H5o+dxHA7YOOa9k0dpn0mya5V1nMCGRXGGDbRkH3zUVhoumafOZrOxginYYMoTLke7Hn9a0KACiiigAooooAKKKKAPLoNCm+JD3OsXusa9p2iu/l2NpZXZtxIiHBkbA/iIOPatzSfhpoWmlmSfWZ2YYJm1Sc/yYVveD1K+EtEVgARYwZA9fLWtegDi2+HOktKz/ANo+IRn+EaxcAD6fPToPAFtbIUttf8TxR9lGqSMB/wB9ZNdlRQBx0fw80hphJqNzquqAHPl3168qE+68A/jXV2dpbWUXlWdvDbxf3IkCD8hU1FAHmfxm8D6r4gbR/EPhC5Ft4q0OQyWm5sJMrEbo2OcYIHfqCR3ql8NfHXjG+8c3PhHx7oFlYajDp/29bi0kJSRN6pwMsDy3Y8EHivWa830KzfXfjJqPiq1mA07TdPfQSuOXmEwkc/QfKKAPSKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigDA8beEtI8Z6JJpeuW/mQk7o5EO2SF+zo3YivKNI8d6/8ADPxRB4W+JEj32i3Mnl6b4hYBcrxhZvpwCeo6nI5Hu1ZHi3w9YeKvD17o+rQRzW1zGU+dc7Gxww9weRQBrghgCCCDyCKK8Q+Gmua18PfEdt8PvHkxnt7jC6Dqg5SdRx5LHqGHGAfp3Fe30AFFFFABRRRQAUUUUAedeOvho/iLxHFrmla9caJqKxrG0kEW4tg8HIZT04qtp3wnSa+F54t1++8QTLjaJQYlA9MBjxXp1FAEdtbw2tvHBbRJFDGNqIgwFHsKkoooAKKKCQASSAB1JoAKp6xdzWOmXF1b2/2mSJd4i37cjvz7DJ/CvPdT+JOq3/iS60XwD4ZbX/so23Ooy3X2e1hk/uhip3kegI74ptlrXj7wvaXd/wCLtKsdT0lS0z/2XM0lzbrnJwjKBIo9BggeuKAMf4ZeL/Cn9jnxf4m1nS4vEN/JMk1xLIFMcQkISJQeihVU+9dTP8YvAEYGzxPY3EjcLFblpXc9gAoPNbvhaTw54h8MWl/oFvZSaNen7Qgjt1VWbOCSuPvZBB4zkU7V5fDnha3/ALSvbexs8HajpAokdj0VQBkk+goA4ya68f8AjaaVdHI8H6KD+6vJ4Vnup17EIThfxx9TUekpqBe88KW/xSN34mjy8zS2MJdB3CKMc468kj2rd1Kw13xpGYp5Ljw/oTDBjRsXlwPVu0Y9uT61f1rwHo2peE49Bjh+yRW6j7LcQgCW3kHSRW/vZ5Pr3oA881+z+JPgPTl1w+KG8SWdrIpurE2SqzQ7vmOeTwO4Of1r1/QdYsde0i21PSp1ns7hdyOv6g+hB4Iri/h14guZTc+EvFkyXGtWZkhFweUv4l/iH+0AcMvXv64y9Jgm+FOry2IhurrwdfF7iOdY/MeznJGUbaPuEYwT3H1yAerOiyIyOoZGGCpGQR6V5FovhDw14uvtaW/0mDS9e06+eATadI0Z2A/I6g8cg88VvalqGu+M7aW18ORXejWXB/tC6VoWc/8ATMAhiPfjPqO+t4K8Hp4d8y4u72XUdUmXbJdSDbx1wBk9+5JPvQBT0/wNeWyusvi/xDKM/IPPA2j05Bz+lb1j4Z0ayuBcw6dbG7/iuXjDSse5LHkn3rYooAKKKKACiiigAooooAKKKKACiiigDzn4PeObDXdEtdEu5RaeJNOiFvdafP8AJKNg27gD94YAyR3/AAr0avP/AIjfCrQ/Gt5BqbS3Ola/bYMGp2DBJVYfd3f3gPwPvWR8PvHGtWPiX/hCfiFB5WtKD9h1FU2w6jGP4gegbHb+tAHq9FFFABRRRQAV5L/acvgf4upY3zGDQfEskjwyMSU+2HBx7E4xz6ivWJHSKNpJWVI0BZmY4AA6kmvFfGOsRfF5rrwj4Xt/NsbeWOa41l/9VCVfjyvVuDgj+VAHtlFNjXZGq7mbaAMsck/WnUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQB5Z+0pYxSfC291ZVUahos0N/ZzYyY5FkUcexBNeheG9UTW/D2marGu1L22juAv93cobH4ZrmvjTomoeI/hhr2k6PCs97cxKEjZ9u4B1YgH1wDirPwv8T6N4o8I2k/h/dFBaAWclrIMSWzoADGw9uORwaAOtooooAKKKKACiiigAooooAKKKKACvPfjw90nw5vzAxjttyfaXRyrhN64C49WwD7Zr0KsfxhoFv4o8Malol47xwXsJiMifeQ9Qw9wQD+FAFjw7Z21hoOnWtiYzbRQIsbIMBhtHzfj1/GtCvJfghr95ZvqXgbxPMBrOjTGK2d/lFzbgZUpnkgDB9cEeletUAeUfCDUdK0XxP4n8B2InEtlcy6lCZF2gxSuMqB22sQPcEGmfGJW07xv4A1+6lUaTbX5tp9/SF5B8kn6EH8Kyfjbc/wDCBeNvD3jfR7ZpdQvZF0y9i3YSeLjGT2b0PsvpXsuq6daatp09jqMEdxazKUeNxkEf4+/agDH8Z+M9F8IaSb7VrkfMAYoIiGlmz/cXPP16V5lYfGTVfFrTaZ4X8M31tqUi5ilnG5UH95vlCqfqa7Dwd8KPDnhyeC7a3N/qEIxHNc/OI+eNqnIB9+tegUAcL8PPA40SOPUtcYXfiFyzvNvLCItnIUnqSDyx5P0ruqKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAryb9pFYn8Haaqr/p39pQm3ZeHXGS209sjj8RXqtxNFbQPNO6xxINzMxwAK8kN0PiX48thbQynw/pGWaV1wJJD6eh4GB6DNAHrdsWNvEZPv7Rux64qSgAAYHAooAKKKKAPDbq9134wapqvh+3kTTPCdrKUu7mFv3s6hjtQf72DnoB78CvYtB0bT9A0uDTtItYrWzhGFjjXA+p9T715pp0B8EfGR7WORY9F8RRtIkbHCpOvPHbrkY/2xXrdABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAAQCCCMg14x4p0i0+EfiRPG2jBbXwxclbXW9PjyFUu2EuIx03BiAR6E4r1HxXpE+uaDdafa6peaVPKBsu7QgSRkHP5eo447187eGPBcPifWdX8E+OvFniWLWbOfz00p7vfaXUIIKyx7ly4OckZBBz6HAB9P0UAADA4FFABRRRQAUUUUAFFFFABRRRQAUUUUAea33hWx1r4vaZ4htrjypLKBzcRAYaV1JRfoBn8RXpVee+PvD2rwaxZ+JvCUaTala7hLas20ToRgj3/n6c1Xt/i/oYthFqMVxZ6zypsGUli/oD6Z7kCgCj4vFt40+KMPg+9DS6bZ2keoXCqekiyAqM+/ANesV518MvCd9Y6tqfibXSRqupjb5Z6xx53AH9OK9FoAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA8TtrnUPih4+1G3S4kh8J6U/lsEyplcZHHqSQTz0Feu6Ho9hoWnR2OlWyW9shJCr3J6kk8k+5qh4I8NWvhTw/b6baAFlG6aTvI56k1vUAFFFFABRRRQBjeK/Dmn+J9Jew1OLch5SQfejb1Brzi+0z4keA7YT+HtQHjPTU+9p98BHcqP9iQfeAAHB/KvYKKAPI9A+N2nHU49L8c6LqPg7UZceX/AGiMwPn0lwAPqQB7161FIk0SSROrxuAyupyGB6EHuKp6zo+m65ZNZ6xYWt9asCDFcRLIv5HofevK7/wL4h8C7r34ea1KdKiJb+xL6TfCinqEZjwPbg+9AHsVFeN+GvjbCdQjsPGekyaK8h2peK2+Anpz3Ue/I9xXsME0VxCk1vIksTjcrowZWHqCOtAD6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAAkAEk4Aryjx9rVr4j8Zad4S0S383WIyty2rRpvGnAHdww6MQOmecgV1vxQ0PUfEXgjUdO0aZI79wjxB2KrKVYMY2I6BgCufeuH+HnxM8DaXYyaXqEdl4O1mOYpe6fc/uh5ucFhIRhlPYk0AexUVXsL211G0jutPuYLq2kGUmgkDow9mHBqxQAUUUUAFFFFABRRRQAUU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",
        "w": 830,
        "h": 670,
        "pinR": 11,
        "bank": [
          "Cambodia",
          "China",
          "Laos",
          "Mongolia",
          "North Korea",
          "South Korea",
          "Thailand",
          "Vietnam"
        ],
        "blanks": [
          {
            "x": 363,
            "y": 557,
            "pin": true,
            "answer": "Cambodia",
            "fill": "#9C89B8",
            "labelW": 84,
            "region": {
              "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA3CAYAAABQOymxAAABNklEQVR42u2a2RKDIAxFbzL9/19uX2qnTi0Ikpgtj44Ix5tNEOjY822YsCtjpYxai+0OJjo9vnXvVRuZi2dhW/cdXZdSenQu0lrYjJfMvOze8/lO2Nk5R8b8uPvdwP/UWL2W7dmmgDVeKGWB3cVwFlgA4Eywf+twARew3yzNmWDLpQu4gP3a1m+UwpWlS2G/6qYAbm7xRIcFAJbcPrUG+1E4GvTwvnRU2B1wBJXPMFQdjqxuGOCRcLz9bEn7XIozqOoe+EpF4Uyw7oBX9AqcCdbEgbgmLAA8MqjqwqWlenvW+rXIbC8dHZqtb5zX15IEsBW3llCZNd2pYvj7/6kDr5LwNNJOGj2IbV6psCKtGLKSF1hjkZZqO0lmS4tNDEst3GrHRhK10XJ7SqubAuu9OK9MRB4+PF4HNJSYI4WGBQAAAABJRU5ErkJggg==",
              "x": 340,
              "y": 534,
              "w": 60,
              "h": 55
            },
            "prompt": "Which country is glowing orange?",
            "why": "The small, rounded country under Thailand and Laos, next to southern Vietnam.",
            "labelDx": -34,
            "labelDy": 30
          },
          {
            "x": 406,
            "y": 286,
            "pin": true,
            "answer": "China",
            "fill": "#F2D07A",
            "labelW": 58,
            "region": {
              "src": "data:image/png;base64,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",
              "x": 11,
              "y": 10,
              "w": 664,
              "h": 433
            },
            "prompt": "Which country is glowing orange?",
            "why": "The huge country in the middle of the map."
          },
          {
            "x": 338,
            "y": 462,
            "pin": true,
            "answer": "Laos",
            "fill": "#B5838D",
            "labelW": 48,
            "region": {
              "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE4AAABwCAYAAACw2kbAAAACDUlEQVR42u2a3W7DMAhGA9r7v3J2s0ndpqkJsfk93LWqVPv4A4xBjoV2nuf5+llE5Ghqugvaf98B7iKgrvB0J7TOpgcGuDLgprrpI3B3oHUErF5K6wZPcc/kyaFbFaEeautYeikuuhHcU2gjs+qqTY/Kqqs32wmeEtMWggOaARzQDOA8oHU5mJBnpfPLWoCL2EhleJJpA5VKM8l66tkhSgV3yQhRqsaZaJhlmzXRB66V38oi4Wn1h8YoeC36qhHwdMJkEYpLpDqdMs+2XXHAY+jGHxyqG6Q478NWoNnsA0gDFJcp9irQmrpq1gyvlFKNO/kZ4VE5dK8csqlOeTrCVQFXQXUl5+MyrK/ss1J4X7XyAEx4XxV49FVngpMXyw5Pohf0DtLd//cKLxJ5mnc2eWcNHvBuLTxDsrgKcPdapXsy2AWwfa26K8zohHbgDng6pZe6Gp5OakSvhMd73FRwUVckZkdwVd84x5gXivNVXStwux4NUNxCeO3AeV2KuQCjOF+XBZwRHuCM8ABnhAc4I7yW4DzKr7aKewrvnepwVRTnq7r2itsFT8iWtgMYFeOeqO839HHJYRW8kVl1BTyhQuA6wj2ugsuiOMABjuRAjMP+AAcciiPGlQAOOBTnO+qlXEUAh+KYyGR4GgMcJVeMm35nYwGa7dqCqxrvegoE2+/p5Bt/J7x0/Ix9V+F+Ar/faHfkqmxNAAAAAElFTkSuQmCC",
              "x": 315,
              "y": 426,
              "w": 78,
              "h": 112
            },
            "prompt": "Which country is glowing orange?",
            "why": "The narrow country with NO coastline, squeezed between Thailand and Vietnam, right below China.",
            "labelDx": -60,
            "labelDy": -16
          },
          {
            "x": 355,
            "y": 102,
            "pin": true,
            "answer": "Mongolia",
            "fill": "#A7C957",
            "labelW": 80,
            "region": {
              "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVcAAACDCAYAAAA56ViVAAAD6UlEQVR42u3dwW7iMBSGUTvq+7+yu0JCFVSI2tS/7zmrkWYW1I2/uSQh9EYJY4xx+3PvvT/7u3s//x3wOpvnkHDeQvgslB85mMQYxPXEiXSbg0pkoV2WQFirvC4QV+IDJrA4LVAsMie8ZU0Kl1MEiGvRwCRu/rSpUGBxWqBgXLx9BUpOrp+KX9J0lfgfwk7r+3P9TNaUi+unIyKw567vK+slshwfVzfCO/f6X2sjsBwZ111iIbCZ67tqLQSX6LjuFom0DVV9il398wsskXHdOQwpm+qEux5eWWunjBDXw6Kw+8Y69Zay+3Xf4WcUWMS10AZzr67AIq5HRmH3W4wQ2N2OzwrrJ66Bm09QBfaUawAnr6GJK2RTCqq4Vrio+ugce+o6d2F1hRyB3X0/J65zF1YQ2JS9nLTWXVhBcH2aMjSuoorAimq1te6zvnVUVMFD2q3pG3F99ZFtggo++Wc9f4mrSEKtMPhQzwfiKqzgAyjWb3JchRXOC0WVfb3laQFRhZx42K8hcfWLAoR1rktYAWFdEFe/FkBYxRUg4j7hy1N9AGFdNLkKLCCsTgsAwtpi4mp6BVg0uQosgNMCADlxNb0CLJpcBRZg0WkBgQVoe3wTAYBbsRZ+QaEQA9UD69tfgdjAPmrLo/D+pUHvhrz7jh6A+bHtvggNYH5ku2+aBJgf2ssJaYD5w+Llih/A/MD2ncsPkHqKwINbABYMipebggGaRw4CJEyv4gpgcgUQ1+a8KyCuAJwbV9MrIK4AiCuAuAK03I/AiiuAZwsAZDzX9ctyAMy/o0lcARbcIiquAAvusRdXQEwXEFdAVMUVIONj9W7FAoTV5AqQ8RAokysgrCZXgIzHlYorIKriCpDxYP3LogHC6oIWIKwRw9fWL3KMMRxKQOI72stiAsJabHI1xQKpQ9ZlgQH7vvDkaooFURVX8QWKv0v1VluoQVTFVWwhKYLP9kuFayjiKrSwdKq83yeVLkyLq8jC8rfrY4xR7Y4fcRVZcBtk82wBByE4psXVwQiO5bLrZwmcJgBhNbkCwiquAOIKgLh6ewWIK9BciBVXAMQVQFwBxJXmohYgroCBQFwdrIC4AgYBxNVBC45RcXXwgmPzPF+WAEQVz3NtPl4IoiquCCyi6rQAIKqYXE2vIKbiisAiqM2tWNgQOI4wuZpsEVbElfcC+9sGugX4nU0m3sKKuGLiFk/EFYRWUMUVhFZMEVcEV0gRVxBaYW3ucwUB8nNhcsUUK6qIKxwfWTFFXBFY8aQ554pzsd1rwOQKB021ooq4IrQTQyuqiCtMjKyoIq4wObLCSnNBC+bGUlgxucKESVZMWekbhYzlv5tDQ/sAAAAASUVORK5CYII=",
              "x": 172,
              "y": 34,
              "w": 343,
              "h": 131
            },
            "prompt": "Which country is glowing orange?",
            "why": "The wide country right ABOVE China, between China and Russia."
          },
          {
            "x": 604,
            "y": 183,
            "pin": true,
            "answer": "North Korea",
            "fill": "#8AB17D",
            "labelW": 100,
            "region": {
              "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADsAAABICAYAAABIk43cAAABhElEQVR42u2bSQ7DMAhFAeX+V3Y3aZSmauoh4A+YVYcFvDLEfLlMwayUUs7vmZnfryUy6PUziQx6/U4okXH0rJ5NsoCmK2PJklXXsK2gbmF7QF3C9oIyM68BFe4wsZ+PJXoJu1wEenvVXRmPDKW0JyiOWrrXrJpltuxm3aPmsOegawE0QFXLWCvgkVLeIkKalDEy6KOwaKBq09gD6HDPopftY5lFBf2V1W5YbxnthvUK2gzrGXTpxp6zejecqmEjgFYtAuigNZBVsMigLZB/Yb0cAYdhUUCfALwdUFFBv2Ajg37ARgc9YDOAEhFJFlCYs7EFKBGRWDmaDXpkdhawtV+Z5Xj6ise7Wf0A1sORZwdl3rNovbVkmQXrDNZySEFoUFbAEunqzzCsZZlp+xI0wU3TpyAKblq+BVVwc3k1aD1nEdTFyKBECvegkDegLYNCcVvGmsHMXBfFMqjp4p7F8w5l+RftQJFUDlVZBk3OEa+BT7tc/auv3Wa2NevhRfeePz5Y2gvVKfBgaGHX0AAAAABJRU5ErkJggg==",
              "x": 585,
              "y": 144,
              "w": 59,
              "h": 72
            },
            "prompt": "Which country is glowing orange?",
            "why": "The TOP half of the Korean peninsula, touching China.",
            "labelDx": 14,
            "labelDy": -8
          },
          {
            "x": 628,
            "y": 232,
            "pin": true,
            "answer": "South Korea",
            "fill": "#2A9D8F",
            "labelW": 100,
            "region": {
              "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAA0CAYAAADvyOpEAAAA6klEQVR42u2ZSxKEIAxE7S7uf2Xc6GJmRDDkR41ZsYJHhyRtiU0haq31XAOAZA9oHP6zqQAGmgAzMNAGkMIU7cOlAWuAUVUYqUITxAJidE9GK/EBEg1x+UYsYuSi9LpxD4YZ0uKqSE8VSqfl0orcqcIZD2GiiCfMlSqcNTRaMNRwV0s+1pYqjH6kJ0waP4IMEPn8yF+2+FSdtatIJEyazoosX3prVI1XmgDg7SNrgrxVE9LIjspkhrQ0QSK8CTOkJRTku2uXyMPdQUZmVokGMAWRTG1mgFBRRMuzwOs3iIl5tnBueDJrLK3jDtQ9dGg5GhuHAAAAAElFTkSuQmCC",
              "x": 608,
              "y": 205,
              "w": 34,
              "h": 52
            },
            "prompt": "Which country is glowing orange?",
            "why": "The BOTTOM half of the Korean peninsula, pointing toward Japan.",
            "labelDx": 14,
            "labelDy": 8
          },
          {
            "x": 315,
            "y": 519,
            "pin": true,
            "answer": "Thailand",
            "fill": "#90BE6D",
            "labelW": 78,
            "region": {
              "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABuCAYAAADcZ8Z1AAACSElEQVR42u2d246DMAxEY6v//8vZhwpphSpKISFj+8xrC01zGNu5ANYeUu+9H31uZtYKy1YDAMZbrgLhyvdxxOQOregMV4OAI8QAVHOFKTugEgxXDkOVwpzTSYFBAGG8Xmc73MwMAAscse90IDzsCDpcwBFAEAABhMSTfggQgEA3QJAfBEAAQQRE9bViqdAEDHIEIkdQviJAAKKxEpjAERVghAlN2WGQI1qANWslrRh0fnLhrHaEmOJQgTAzRJp6DD4DYVXbR14g8lMc39q2su0jf1t+0u+obQoX0Kg2hK2alFw8oi0eced1xjGFR9sGn3Vg559isiqQyEXF5RyhBiOCE+600Zhw0xhfMNcUZdKPjQXPhCgcIQLDubuT9QgECEAgQCQBQcKeWzk5z8YgNCFA6IUnQOAIBAhAkCcAIQDjCAggRNzh7KDQgOFA0IBBaBKBAQgRGIBgHIH+uwIQOAIBoult0XTGEDgCsdMPRyDK1wTJGs2/qQUQIncWsdMvYrIGBlUTIHDFM3eevuiSe48k2o65+5Zi41EM15zee+9nj9m/vYwcMTDc/nLM9t2jY6zyA0qU8h2OyACCCgpHpHtFs/POaRyBqoNQdDGOAARuwBGAQFNBRClhldvpqh1WbXziygBGwlAH6+pho4ozXOEpxd86uwIMr5JA1ddOvFIVowyjVPlawhHAEApNVxbUGdAtzhHcDjYZxKyrbsR50yfrSDBUZatC0KorvOx6xMw/nmly0FYk5xmdt51/f+7Zv9t4m2KuCu0PSN5E6wSosfQAAAAASUVORK5CYII=",
              "x": 278,
              "y": 453,
              "w": 98,
              "h": 110
            },
            "prompt": "Which country is glowing orange?",
            "why": "West of Laos and Cambodia. Its long tail runs south down the peninsula.",
            "labelDx": -92,
            "labelDy": 4
          },
          {
            "x": 372,
            "y": 434,
            "pin": true,
            "answer": "Vietnam",
            "fill": "#7FB3D5",
            "labelW": 74,
            "region": {
              "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE0AAADICAYAAACtdGzbAAADoklEQVR42u2dyY7cMAxEzUL//y87lzQwGGSSWK2lSD6fksu09VxcRElUXIef+77v978jIq4Ej1yAff3//ftxhRYuwH58QUP1hSssZ3DhDMsVnDIAm/U30kCbOVgXcMoCzAmcMgFzeV4A2aC07sAeQ3MBdvo9XihoUGkAewgtK7CT7y10MwAtSw3LzqcBrpF5nvJr+LRPoGU10RNqk3tp2RFcVJxfrv74JX3a6o+uqlWMleNQ5bLPqvGUTzlWgCsRPXcHhdJKWyUCUg6UtsfFKMumE6etC8q0W8dlr4f+9SLU2ibuGnIKFrs/rLJvfTrxHjEj4/7Ti+9Q4qkPF5knzqegqaoaSG6Bll/Bqj5AlGbyEQSw4tBczFxZBtzu8EW1QCL3wTtGXjmrxjVVESbJNKomtP+perjPIAQwzDNvEXK08Ni2W0KH0y8CGD6tH7QsSpVbFp8BnChtm5hndXBiMcUsEFQFxwp7lXVP9whqu7DiDG77GkEFcw33GQALK0WChNwXUBx9m1h5Slzl+Bs4N7Upy1pnq56QFcFRue0ArXQjzcrglHXzC/3TaNC0N+E93msIxRWA9mR6tRMceVpFaI5qY0t8ZfN0iqYlj/ls75+GqTY+urit6dxVsHfa8v5pVc10Nrg2ye1McOrU9msWOHXrlzYDnDo2mvsUnLp26PsEnKq1NjzW3rCL6kbVRj0NaHvyN9EYGKVt8W3lzXMFOAIB5rknKABtABzQBsABbQAc0AgEe9QmouHzvxEAe54kc0MZPo1AADSgXdwbxQO09RGZcjdK2wMO8wQa93vagXsHgzbmOVNxrXzaLHDtAsEMcC2j56fgSDmABjSgAQ1oF+uZQFsH7J2qYJ4ojbNRtlsUME98GqUhWxOnnobS9qiNlAOlrQcWEYF5knKsU1n57aOrt5KyuxtoNGiyAlZ6f9oqhZUNBDTSNG4QTEfljtBO9O5+AYtLHIDGdSGFbs8WwIpC44ayAveyi17dVDmA5qK2778vjiI+/11xFPH575HcDnwgktsBRYf7VeJOsI5Ac0xUR/xldAc2ElyiG7AZETi6AJuZrkQlYN/B3Pd9c/D/oZJS9uXYlcHvniko+4BOzEmjQo/GstBW7Uq8OtTTPh1w21sXd926U7Jy+xScC2hlydSdlKkMUxwuen4YUVnCKwDseMPzn4C5R1YBLAk057K3JbSMPuwotArA0uRpbaFl92Mpp1FAQ2l+Cx9XxaOF2f3bLwvHHb6pVf5PAAAAAElFTkSuQmCC",
              "x": 341,
              "y": 412,
              "w": 77,
              "h": 200
            },
            "prompt": "Which country is glowing orange?",
            "why": "The long, thin S-shaped country down the coast, east of Laos and Cambodia.",
            "labelDx": 16,
            "labelDy": -4
          }
        ]
      }
    ],
    "extras": [
      {
        "prompt": "Which two countries share the Korean peninsula, and which is on top?",
        "answer": "North Korea is the top half, touching China. South Korea is the bottom half, pointing toward Japan."
      },
      {
        "prompt": "Which country sits right above China?",
        "answer": "Mongolia, between China and Russia."
      },
      {
        "prompt": "Name the four countries in Southeast Asia from west to east.",
        "answer": "Thailand, Laos, Cambodia (below Laos), then Vietnam along the coast."
      },
      {
        "prompt": "Which Southeast Asian country has NO coastline?",
        "answer": "Laos. It's squeezed between Thailand and Vietnam, right below China."
      }
    ],
    "drills": [
      "maptype",
      "maplabel",
      "extras"
    ],
    "showUntil": "2026-12-14"
  },
  {
    "id": "hist-china-test",
    "subject": "history",
    "title": "History Test: Ancient China",
    "added": "2026-12-07",
    "quiz": "2026-12-10",
    "pin": true,
    "note": "Test Thursday 12/10. Lessons 4–6 vocab, worded exactly like Mrs. Martinez’s Vocab Review 2. Lessons 1–3 get added when the first review sheet comes in.",
    "type": "bundle",
    "words": [
      {
        "word": "Philosopher",
        "meaning": "A scholar who devotes himself to the pursuit of earthly wisdom"
      },
      {
        "word": "Confucius",
        "meaning": "Chinese philosopher whose teachings greatly influenced China’s classical age"
      },
      {
        "word": "Proverb",
        "meaning": "A wise saying that expresses a simple truth"
      },
      {
        "word": "Taoism",
        "meaning": "A Chinese philosophy that promotes humility and submission to Tao, “the way”"
      },
      {
        "word": "Legalism",
        "meaning": "The belief that people are evil by nature and so must be controlled by strict laws"
      },
      {
        "word": "Lao Tzu",
        "meaning": "Traditionally considered to be the founder of Taoism"
      },
      {
        "word": "Qin",
        "meaning": "The dynasty that began ruling China around 221 BC"
      },
      {
        "word": "Feudal",
        "meaning": "A political system where the ruler or government provides protection in exchange for service"
      },
      {
        "word": "Qin Shi Huang",
        "meaning": "Chinese emperor who began the Qin dynasty; name means “first emperor”"
      },
      {
        "word": "Bureaucracy",
        "meaning": "The managing of government through bureaus, or departments, with appointed officials"
      },
      {
        "word": "Great Wall",
        "meaning": "A series of fortified barriers over 1,400 miles long built across northern China to keep invaders out"
      }
    ],
    "extras": [
      {
        "prompt": "Confucius vs. Lao Tzu: who is who?",
        "answer": "Confucius: the Chinese philosopher whose teachings greatly influenced China’s classical age. Lao Tzu: traditionally considered the founder of Taoism."
      },
      {
        "prompt": "Qin vs. Qin Shi Huang?",
        "answer": "Qin is the DYNASTY that began ruling China around 221 BC. Qin Shi Huang is the EMPEROR who began it; his name means “first emperor.”"
      },
      {
        "prompt": "Taoism vs. Legalism?",
        "answer": "Taoism promotes humility and submission to Tao, “the way.” Legalism is the belief that people are evil by nature and must be controlled by strict laws."
      },
      {
        "prompt": "Feudal vs. bureaucracy?",
        "answer": "Feudal: the ruler or government provides protection in exchange for service. Bureaucracy: government managed through bureaus, or departments, with appointed officials."
      },
      {
        "prompt": "Philosopher vs. proverb?",
        "answer": "A philosopher is a PERSON: a scholar who pursues earthly wisdom. A proverb is a SAYING: a wise saying that expresses a simple truth."
      },
      {
        "prompt": "What is the Great Wall, and why was it built?",
        "answer": "A series of fortified barriers over 1,400 miles long across northern China, built to keep invaders out."
      }
    ],
    "drills": [
      "meaning",
      "define",
      "extras",
      "match",
      "flash"
    ],
    "rival": "Terracotta Army FC",
    "matchLength": 10
  },
  {
    "id": "ela-sva-test",
    "subject": "ela",
    "title": "ELA Test: Subject–Verb Agreement (Ch. 4)",
    "added": "2026-12-07",
    "quiz": "2026-12-11",
    "pin": true,
    "note": "Open-book test Friday 12/11. The trap: matching the verb to the noun CLOSEST to it. Step 1 every time: cross out the prepositional phrase, then match the verb to what’s left.",
    "type": "bundle",
    "words": [
      {
        "word": "Rule 1: Cross it out",
        "meaning": "Cross out every prepositional phrase (of the…, on the…, in my…, with the…). The subject is NEVER inside one."
      },
      {
        "word": "Rule 2: Singular words",
        "meaning": "Each, every, everyone, everybody, one, either, neither (by themselves) are singular → is, was, has, -s verb."
      },
      {
        "word": "Rule 3: Either/or, neither/nor",
        "meaning": "The verb matches the subject CLOSER to the verb. Not only/but also works the same way."
      },
      {
        "word": "Rule 4: AND",
        "meaning": "Two subjects joined by AND → plural (are, were, have). Except EVERY/EACH … and … → singular."
      },
      {
        "word": "Rule 5: Extras don’t count",
        "meaning": "Along with, as well as, together with, including: skip them. The subject stays what it was."
      },
      {
        "word": "Rule 6: Here/There",
        "meaning": "The subject comes AFTER the verb. Flip the sentence to find it: “There go the students” → “The students go.”"
      },
      {
        "word": "Rule 7: Tricky nouns",
        "meaning": "Singular: news, mathematics, a pair of…, a group of…, a collection of…  Plural: scissors, pants, glasses, several, both, many, few."
      }
    ],
    "questions": [
      {
        "kind": "mc",
        "prompt": "The basket of apples ___ placed on the kitchen counter.",
        "options": [
          "was",
          "were"
        ],
        "answer": "was",
        "why": "Cross out the prepositional phrase first; the subject is never inside one. Cross out “of apples.” The subject is BASKET. One basket → was."
      },
      {
        "kind": "mc",
        "prompt": "Neither the students nor the teacher ___ ready for the assembly.",
        "options": [
          "is",
          "are"
        ],
        "answer": "is",
        "why": "With neither/nor, the verb matches the subject CLOSER to it. Closer subject: teacher (one) → is."
      },
      {
        "kind": "mc",
        "prompt": "Each of the science experiments ___ careful observation.",
        "options": [
          "require",
          "requires"
        ],
        "answer": "requires",
        "why": "EACH is singular. Cross out “of the science experiments.” Each → requires."
      },
      {
        "kind": "mc",
        "prompt": "The captain, along with the other players, ___ every afternoon.",
        "options": [
          "practice",
          "practices"
        ],
        "answer": "practices",
        "why": "“Along with the other players” doesn’t count. The subject is CAPTAIN (one) → practices."
      },
      {
        "kind": "mc",
        "prompt": "Either the principal or the teachers ___ responsible for organizing the event.",
        "options": [
          "is",
          "are"
        ],
        "answer": "are",
        "why": "Either/or: match the CLOSER subject. Closer: teachers (more than one) → are."
      },
      {
        "kind": "mc",
        "prompt": "The books on the top shelf ___ to the library.",
        "options": [
          "belongs",
          "belong"
        ],
        "answer": "belong",
        "why": "Cross out the prepositional phrase first; the subject is never inside one. Cross out “on the top shelf.” Subject: BOOKS (more than one) → belong."
      },
      {
        "kind": "mc",
        "prompt": "Everyone in the two sixth-grade classes ___ completed the assignment.",
        "options": [
          "has",
          "have"
        ],
        "answer": "has",
        "why": "EVERYONE is singular, even though it means a lot of people. Cross out “in the two sixth-grade classes.” → has."
      },
      {
        "kind": "mc",
        "prompt": "The quality of the paintings ___ impressive.",
        "options": [
          "was",
          "were"
        ],
        "answer": "was",
        "why": "Cross out the prepositional phrase first; the subject is never inside one. Cross out “of the paintings.” Subject: QUALITY (one) → was."
      },
      {
        "kind": "mc",
        "prompt": "Neither of the answers ___ correct.",
        "options": [
          "seem",
          "seems"
        ],
        "answer": "seems",
        "why": "NEITHER by itself means “not either one”: singular. Cross out “of the answers.” → seems."
      },
      {
        "kind": "mc",
        "prompt": "The dog and its puppies ___ around the backyard.",
        "options": [
          "runs",
          "run"
        ],
        "answer": "run",
        "why": "Two subjects joined by AND → plural → run."
      },
      {
        "kind": "mc",
        "prompt": "The box of crayons ___ on my desk.",
        "options": [
          "is",
          "are"
        ],
        "answer": "is",
        "why": "Cross out the prepositional phrase first; the subject is never inside one. Cross out “of crayons.” Subject: BOX (one) → is."
      },
      {
        "kind": "mc",
        "prompt": "One of my friends ___ the drums.",
        "options": [
          "play",
          "plays"
        ],
        "answer": "plays",
        "why": "ONE is singular. Cross out “of my friends.” → plays."
      },
      {
        "kind": "mc",
        "prompt": "Here ___ the keys you lost.",
        "options": [
          "is",
          "are"
        ],
        "answer": "are",
        "why": "In Here/There sentences, the subject comes AFTER the verb. Flip it: “The keys are here.” Keys → are."
      },
      {
        "kind": "mc",
        "prompt": "There ___ the students who won the spelling competition.",
        "options": [
          "goes",
          "go"
        ],
        "answer": "go",
        "why": "Flip it: “The students go there.” Students (more than one) → go."
      },
      {
        "kind": "mc",
        "prompt": "My brother, as well as my cousins, ___ soccer.",
        "options": [
          "like",
          "likes"
        ],
        "answer": "likes",
        "why": "“As well as my cousins” doesn’t count. Subject: BROTHER (one) → likes."
      },
      {
        "kind": "mc",
        "prompt": "Neither the cookies nor the cake ___ eaten.",
        "options": [
          "was",
          "were"
        ],
        "answer": "was",
        "why": "Neither/nor: match the CLOSER subject. Closer: cake (one) → was."
      },
      {
        "kind": "mc",
        "prompt": "Either my sisters or my mom ___ me up after practice.",
        "options": [
          "pick",
          "picks"
        ],
        "answer": "picks",
        "why": "Either/or: match the CLOSER subject. Closer: mom (one) → picks."
      },
      {
        "kind": "mc",
        "prompt": "Not only the students but also the teacher ___ excited about the field trip.",
        "options": [
          "is",
          "are"
        ],
        "answer": "is",
        "why": "Not only/but also works like either/or: match the CLOSER subject. Closer: teacher → is."
      },
      {
        "kind": "mc",
        "prompt": "The news ___ on at six o’clock.",
        "options": [
          "is",
          "are"
        ],
        "answer": "is",
        "why": "NEWS ends in s but is singular → is."
      },
      {
        "kind": "mc",
        "prompt": "My scissors ___ too dull to cut paper.",
        "options": [
          "is",
          "are"
        ],
        "answer": "are",
        "why": "SCISSORS is always plural (like pants and glasses) → are."
      },
      {
        "kind": "mc",
        "prompt": "A pair of socks ___ under the bed.",
        "options": [
          "was",
          "were"
        ],
        "answer": "was",
        "why": "Cross out “of socks.” Subject: PAIR (one pair) → was."
      },
      {
        "kind": "mc",
        "prompt": "Several of the players ___ tired after the game.",
        "options": [
          "was",
          "were"
        ],
        "answer": "were",
        "why": "SEVERAL is always plural → were."
      },
      {
        "kind": "mc",
        "prompt": "Every boy and girl ___ a permission slip.",
        "options": [
          "need",
          "needs"
        ],
        "answer": "needs",
        "why": "EVERY makes it singular, even with AND: “every boy and girl” means each one → needs."
      },
      {
        "kind": "mc",
        "prompt": "Mathematics ___ my hardest class.",
        "options": [
          "is",
          "are"
        ],
        "answer": "is",
        "why": "MATHEMATICS ends in s but is one subject → is."
      },
      {
        "kind": "mc",
        "prompt": "What is the SIMPLE subject? “The group of musicians performs at the school chapel every Friday.”",
        "options": [
          "group",
          "musicians",
          "chapel",
          "Friday"
        ],
        "answer": "group",
        "why": "Cross out “of musicians.” What performs? The GROUP.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "What is the SIMPLE subject? “Several of the students in my science class enjoy conducting experiments.”",
        "options": [
          "Several",
          "students",
          "class",
          "experiments"
        ],
        "answer": "Several",
        "why": "Cross out “of the students” and “in my science class.” What’s left: SEVERAL enjoy.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "What is the SIMPLE subject? “One of the most difficult questions on the test was worth ten points.”",
        "options": [
          "One",
          "questions",
          "test",
          "points"
        ],
        "answer": "One",
        "why": "Cross out “of the most difficult questions” and “on the test.” ONE was worth ten points.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "What is the SIMPLE subject? “Underneath the large oak trees sits a wooden bench.”",
        "options": [
          "bench",
          "trees",
          "oak",
          "sits"
        ],
        "answer": "bench",
        "why": "Cross out “Underneath the large oak trees.” What sits? The BENCH. (Sits is the verb.)",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "What is the SIMPLE subject? “The teacher and her assistant prepare the classroom before school begins.”",
        "options": [
          "teacher and assistant",
          "teacher",
          "assistant",
          "classroom"
        ],
        "answer": "teacher and assistant",
        "why": "Two people are doing it, joined by AND. That’s a compound subject: teacher AND assistant. That’s why the verb is “prepare.”",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "Which sentence has CORRECT subject–verb agreement?",
        "options": [
          "The list of supplies is on the teacher’s desk.",
          "The box of old photographs were in the attic.",
          "Neither of the girls know the answer.",
          "Each of the puppies have a name."
        ],
        "answer": "The list of supplies is on the teacher’s desk.",
        "why": "Cross out “of supplies”: LIST is one → is. The others should be: box…was, neither…knows, each…has.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "Which sentence has an INCORRECT verb?",
        "options": [
          "A pair of shoes were left in the hallway.",
          "Mathematics is my favorite subject.",
          "The scissors are on the desk.",
          "The news is surprising."
        ],
        "answer": "A pair of shoes were left in the hallway.",
        "why": "Cross out “of shoes.” PAIR is one → should be “was left.”",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "Fix it: “The collection of baseball cards are worth a lot of money.”",
        "options": [
          "The collection of baseball cards is worth a lot of money.",
          "The collection of baseball cards were worth a lot of money.",
          "The collection of baseball card are worth a lot of money.",
          "The collections of baseball cards is worth a lot of money."
        ],
        "answer": "The collection of baseball cards is worth a lot of money.",
        "why": "Cross out “of baseball cards.” COLLECTION is one → is. (“Were” is still plural, so it’s still wrong.)",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "Fix it: “The reasons for his decision is difficult to understand.”",
        "options": [
          "The reasons for his decision are difficult to understand.",
          "The reasons for his decision was difficult to understand.",
          "The reason for his decisions are difficult to understand.",
          "The reasons for his decision be difficult to understand."
        ],
        "answer": "The reasons for his decision are difficult to understand.",
        "why": "Cross out “for his decision.” REASONS is more than one → are. Keep the same tense as the original (is → are, not were).",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "Fix it: “There goes the students who won the spelling competition.”",
        "options": [
          "There go the students who won the spelling competition.",
          "There goes the student who won the spelling competitions.",
          "There is going the students who won the spelling competition.",
          "There goes the students who wins the spelling competition."
        ],
        "answer": "There go the students who won the spelling competition.",
        "why": "Flip it: “The students go there.” Students → go.",
        "longOptions": true
      },
      {
        "kind": "mc",
        "prompt": "Fix it: “Every student and teacher have received a copy of the schedule.”",
        "options": [
          "Every student and teacher has received a copy of the schedule.",
          "Every students and teachers have received a copy of the schedule.",
          "Every student and teacher were receiving a copy of the schedule.",
          "Every student and teacher have receive a copy of the schedule."
        ],
        "answer": "Every student and teacher has received a copy of the schedule.",
        "why": "EVERY makes it singular, even with AND → has.",
        "longOptions": true
      },
      {
        "kind": "tf",
        "prompt": "The subject of a sentence can be inside a prepositional phrase.",
        "answer": false,
        "why": "FALSE. The subject is NEVER inside a prepositional phrase. Cross those out first."
      },
      {
        "kind": "tf",
        "prompt": "Words like each, everyone, one, and neither (by itself) are singular.",
        "answer": true,
        "why": "TRUE. They take singular verbs: each IS, everyone HAS, one WAS."
      },
      {
        "kind": "tf",
        "prompt": "With either/or and neither/nor, the verb matches the subject closest to the verb.",
        "answer": true,
        "why": "TRUE. Neither the players nor the COACH is… / Neither the coach nor the PLAYERS are…"
      },
      {
        "kind": "tf",
        "prompt": "Phrases like “along with” and “as well as” make the subject plural.",
        "answer": false,
        "why": "FALSE. They don’t count. “The captain, along with the players, PRACTICES.”"
      },
      {
        "kind": "tf",
        "prompt": "Two subjects joined by AND usually take a plural verb.",
        "answer": true,
        "why": "TRUE. “The dog and its puppies RUN.” (Except with every/each: “Every boy and girl NEEDS.”)"
      },
      {
        "kind": "tf",
        "prompt": "In “There are three dogs,” the subject is “There.”",
        "answer": false,
        "why": "FALSE. In here/there sentences, the subject comes AFTER the verb. The subject is DOGS."
      }
    ],
    "extras": [
      {
        "prompt": "Explain why the verb is correct: “The bouquet of flowers smells wonderful.”",
        "answer": "The simple subject is BOUQUET, which is singular. “Of flowers” is a prepositional phrase, so it gets crossed out. A singular subject takes a singular verb, so SMELLS is correct."
      },
      {
        "prompt": "What is the FIRST thing to do when you’re looking for the subject?",
        "answer": "Cross out the prepositional phrases. The subject is never inside one."
      },
      {
        "prompt": "Why is “Everyone in the two classes has finished” correct, even though it’s a lot of people?",
        "answer": "EVERYONE is always singular. “In the two classes” is a prepositional phrase, so cross it out. Everyone → has."
      },
      {
        "prompt": "How do you pick the verb in a neither/nor sentence?",
        "answer": "Look at the subject CLOSER to the verb and match it. “Neither the students nor the teacher IS…” because teacher is closer."
      },
      {
        "prompt": "How do you find the subject in a sentence that starts with Here or There?",
        "answer": "Flip the sentence around. “Here are the keys” → “The keys are here.” The subject comes after the verb."
      }
    ],
    "drills": [
      "mconly",
      "tfonly",
      "mixed",
      "extras",
      "match",
      "flash"
    ],
    "rival": "Verb Vipers",
    "matchLength": 10
  },
  {
    "id": "sci-ch8-test",
    "subject": "science",
    "title": "Science Test: Chapter 8, Electricity and Magnetism",
    "added": "2026-12-13",
    "quiz": "2026-12-15",
    "pin": true,
    "note": "Test Tuesday 12/15. All 24 terms on Mrs. Servizzi’s study guide in the book’s wording, her True/False sheet with the right answers, and the Key Ideas from p. 210.",
    "type": "bundle",
    "words": [
      {
        "word": "ampere",
        "meaning": "The unit used to measure how much current flows through a given part of a circuit in one second."
      },
      {
        "word": "circuit",
        "meaning": "A continuous, unbroken path through which electricity can flow."
      },
      {
        "word": "coils and core",
        "meaning": "Coiling a current-carrying wire makes its magnetic field stronger, and adding a metal core to the coil makes the magnetism even stronger. More coils = stronger electromagnet; a larger core does even more work."
      },
      {
        "word": "conductor",
        "meaning": "A material that allows electricity to flow through it easily. Most metals are good conductors."
      },
      {
        "word": "electrical devices",
        "meaning": "Devices that handle the transfer of electricity for POWER, like a toaster using electricity to make heat. They cannot transfer information."
      },
      {
        "word": "electromagnet",
        "meaning": "A coil of wire with a core attached to an electrical source. When electricity travels through the coil, the core acts like a magnet."
      },
      {
        "word": "electrolyte",
        "meaning": "A liquid or paste substance that conducts electricity."
      },
      {
        "word": "electronic devices",
        "meaning": "Devices that use electricity to communicate INFORMATION, like a TV, computer, or cell phone."
      },
      {
        "word": "generator",
        "meaning": "A machine that converts motion into electrical energy."
      },
      {
        "word": "Hans Christian Oersted",
        "meaning": "Danish scientist who in 1820 discovered that current traveling through a wire produces a weak magnetic field in the wire."
      },
      {
        "word": "how a battery works",
        "meaning": "An electric cell uses chemical energy to produce an electrical current. Freed electrons leave the negative terminal, travel along the wire path of the circuit, and enter the cell again through the positive terminal."
      },
      {
        "word": "how magnetism produces electricity",
        "meaning": "Moving a magnet around or through a loop of wire produces electricity in the wire. Either the wire or the magnet must be moving."
      },
      {
        "word": "integrated circuit",
        "meaning": "A very small circuit with all of its components in a single unit. Also called a microchip."
      },
      {
        "word": "Joseph Henry",
        "meaning": "American scientist who in 1831 discovered that moving a magnet around or through a loop of wire produces electricity in the wire."
      },
      {
        "word": "Michael Faraday",
        "meaning": "British scientist who, like Joseph Henry, discovered that moving a magnet around or through a loop of wire produces electricity."
      },
      {
        "word": "magnet",
        "meaning": "Any material that has the ability to attract iron. Magnets also attract nickel and cobalt."
      },
      {
        "word": "parallel circuit",
        "meaning": "A circuit that has multiple paths for the electricity to flow. If one bulb burns out, the others stay lit."
      },
      {
        "word": "series circuit",
        "meaning": "A circuit that has only one path, or one circuit, for the electricity to travel. If one bulb burns out, they all go out."
      },
      {
        "word": "parallel and series circuits in buildings",
        "meaning": "Buildings are wired with parallel circuits, so each light and outlet has its own path and one burned-out bulb doesn’t shut off the rest. A series circuit (like old Christmas lights) goes all dark when one bulb breaks."
      },
      {
        "word": "resistor",
        "meaning": "Something that reduces the flow of electrons, like the filament in a light bulb or the heating element in a toaster."
      },
      {
        "word": "semiconductor",
        "meaning": "A material that can work as a conductor or as an insulator. Silicon is an excellent one."
      },
      {
        "word": "static electricity",
        "meaning": "Occurs when electrical charges build up on the surface of an object."
      },
      {
        "word": "current electricity",
        "meaning": "The flow of electrons around a circuit."
      },
      {
        "word": "volt",
        "meaning": "The measurement of the amount of electrical push or force in a circuit."
      },
      {
        "word": "watt",
        "meaning": "The measurement of power, or how fast work is done."
      },
      {
        "word": "William Sturgeon",
        "meaning": "In 1825 he discovered that adding a metal core to a coil of wire increases the magnetism even more."
      },
      {
        "word": "insulator",
        "meaning": "A material that does not allow electricity to flow through it. Plastic, wood, and glass are good insulators."
      },
      {
        "word": "switch",
        "meaning": "A conductor that can be moved to either bridge or not bridge the gap in a circuit."
      },
      {
        "word": "short circuit",
        "meaning": "When electricity takes an unexpected path because electricity always flows through the easiest path. It can cause sparks and fires."
      },
      {
        "word": "electric cell",
        "meaning": "A device that uses two different metals and an electrolyte to produce an electric current. A battery contains one or more of them."
      },
      {
        "word": "magnetic field",
        "meaning": "The area of magnetic force around a magnet."
      },
      {
        "word": "maglev",
        "meaning": "A magnetic levitation train, moved along a guideway by electromagnets so it floats above the track."
      },
      {
        "word": "electrical signal",
        "meaning": "An electric current that carries information."
      },
      {
        "word": "binary number system",
        "meaning": "Uses open and closed circuits to communicate the numbers 0 and 1. Open circuit = 0, closed circuit = 1."
      }
    ],
    "questions": [
      {
        "kind": "tf",
        "prompt": "The brain of the computer that tells the other parts of the computer what to do is called the central processing unit (CPU).",
        "answer": true,
        "why": "TRUE. The CPU acts like the brain of the computer and processes the information."
      },
      {
        "kind": "tf",
        "prompt": "Static electricity occurs when a circuit and a power source allow electrons to move.",
        "answer": false,
        "why": "FALSE. That’s CURRENT electricity. Static electricity is charges building up on the SURFACE of an object."
      },
      {
        "kind": "tf",
        "prompt": "Integrated circuits signal information by opening and closing electrical circuits in sequence.",
        "answer": true,
        "why": "TRUE. The book says integrated circuits signal information by opening and closing circuits in sequence (p. 207)."
      },
      {
        "kind": "tf",
        "prompt": "Current electricity is produced when charges build up on the surface of an object.",
        "answer": false,
        "why": "FALSE. That’s STATIC electricity. Current electricity is the flow of electrons around a circuit."
      },
      {
        "kind": "tf",
        "prompt": "The area of magnetic force around a magnet is called the magnetic field.",
        "answer": true,
        "why": "TRUE."
      },
      {
        "kind": "tf",
        "prompt": "Plastic, wood, and glass are good insulators.",
        "answer": true,
        "why": "TRUE. Insulators do not let electricity flow through them."
      },
      {
        "kind": "tf",
        "prompt": "A switch is a conductor that can be moved to bridge or not bridge the gap in a circuit.",
        "answer": true,
        "why": "TRUE."
      },
      {
        "kind": "tf",
        "prompt": "Magnetic force is strongest at the middle of the magnet.",
        "answer": false,
        "why": "FALSE. It’s strongest at the POLES. The middle is the weakest."
      },
      {
        "kind": "tf",
        "prompt": "Objects with like charges attract each other.",
        "answer": false,
        "why": "FALSE. Like charges REPEL. Unlike charges attract."
      },
      {
        "kind": "tf",
        "prompt": "Two south poles of magnets will repel each other.",
        "answer": true,
        "why": "TRUE. Opposite poles attract; same poles repel."
      },
      {
        "kind": "tf",
        "prompt": "RAM keeps information even after the computer is turned off.",
        "answer": false,
        "why": "FALSE. RAM stores information temporarily. It is lost when you turn the computer off. ROM is the built-in memory that can’t be changed."
      },
      {
        "kind": "tf",
        "prompt": "A computer understands why 2 × 2 = 4.",
        "answer": false,
        "why": "FALSE. It can process the fact, but it would not know WHY two times two equals four. It only does what it was programmed to do."
      },
      {
        "kind": "tf",
        "prompt": "An electromagnet is much stronger than a natural magnet.",
        "answer": true,
        "why": "TRUE (p. 199)."
      },
      {
        "kind": "tf",
        "prompt": "A wire resting between two magnets produces electricity.",
        "answer": false,
        "why": "FALSE. Either the wire or the magnet must be MOVING."
      },
      {
        "kind": "mc",
        "prompt": "Who discovered that current traveling through a wire produces a weak magnetic field?",
        "options": [
          "Hans Christian Oersted",
          "Joseph Henry",
          "William Sturgeon",
          "Thomas Edison"
        ],
        "answer": "Hans Christian Oersted",
        "why": "Oersted, 1820: electricity → magnetism."
      },
      {
        "kind": "mc",
        "prompt": "Who discovered that adding a metal core to a coil of wire increases the magnetism even more?",
        "options": [
          "William Sturgeon",
          "Hans Christian Oersted",
          "Michael Faraday",
          "Benjamin Franklin"
        ],
        "answer": "William Sturgeon",
        "why": "Sturgeon, 1825: core + coil = stronger magnet."
      },
      {
        "kind": "mc",
        "prompt": "Which American scientist discovered (in 1831) that moving a magnet through a loop of wire produces electricity?",
        "options": [
          "Joseph Henry",
          "Michael Faraday",
          "Hans Christian Oersted",
          "Lewis Latimer"
        ],
        "answer": "Joseph Henry",
        "why": "Joseph Henry (American) and Michael Faraday (British) made the same discovery separately: magnetism → electricity."
      },
      {
        "kind": "mc",
        "prompt": "Who revolutionized the use of electricity by inventing the electric light bulb in 1879?",
        "options": [
          "Thomas Edison",
          "Lewis Latimer",
          "Benjamin Franklin",
          "Alessandro Volta"
        ],
        "answer": "Thomas Edison",
        "why": "Edison, 1879. (Lewis Latimer later made a filament that lasted longer and was cheaper.)"
      },
      {
        "kind": "mc",
        "prompt": "Whose kite experiment showed that lightning is a form of electricity?",
        "options": [
          "Benjamin Franklin",
          "Thomas Edison",
          "Luigi Galvani",
          "Joseph Henry"
        ],
        "answer": "Benjamin Franklin",
        "why": "Franklin flew a kite with a key during a thunderstorm."
      },
      {
        "kind": "mc",
        "prompt": "Which one is an ELECTRONIC device?",
        "options": [
          "television",
          "toaster",
          "hair dryer",
          "light bulb"
        ],
        "answer": "television",
        "why": "Electronic devices communicate INFORMATION. A TV shows the news; a toaster only makes heat."
      },
      {
        "kind": "mc",
        "prompt": "Which one is an ELECTRICAL device (not electronic)?",
        "options": [
          "toaster",
          "cell phone",
          "computer",
          "digital watch"
        ],
        "answer": "toaster",
        "why": "Electrical devices use electricity for POWER, like heat. They don’t transfer information."
      },
      {
        "kind": "mc",
        "prompt": "What is the unit that measures how much current flows through part of a circuit in one second?",
        "options": [
          "ampere",
          "volt",
          "watt",
          "kilowatt"
        ],
        "answer": "ampere",
        "why": "Ampere = how much current. Volt = push. Watt = power."
      },
      {
        "kind": "mc",
        "prompt": "What measures the amount of electrical push or force in a circuit?",
        "options": [
          "volt",
          "ampere",
          "watt",
          "ohm"
        ],
        "answer": "volt",
        "why": "Volt = push or force."
      },
      {
        "kind": "mc",
        "prompt": "What measures power, or how fast work is done?",
        "options": [
          "watt",
          "volt",
          "ampere",
          "meter"
        ],
        "answer": "watt",
        "why": "Watt = power. 1 kilowatt = 1000 watts."
      },
      {
        "kind": "mc",
        "prompt": "A small appliance uses 240 watts at 120 volts. How many amperes does it need?",
        "options": [
          "2 amps",
          "120 amps",
          "360 amps",
          "0.5 amps"
        ],
        "answer": "2 amps",
        "why": "watts ÷ volts = amperes. 240 ÷ 120 = 2."
      },
      {
        "kind": "mc",
        "prompt": "What kind of circuit has only ONE path for electricity?",
        "options": [
          "series circuit",
          "parallel circuit",
          "short circuit",
          "integrated circuit"
        ],
        "answer": "series circuit",
        "why": "Series = one path. If one bulb burns out, the whole strand goes out."
      },
      {
        "kind": "mc",
        "prompt": "On a strand of lights, one bulb burns out but all the others stay lit. What kind of circuit is it?",
        "options": [
          "parallel circuit",
          "series circuit",
          "short circuit",
          "open circuit"
        ],
        "answer": "parallel circuit",
        "why": "Parallel = each bulb has its own path."
      },
      {
        "kind": "mc",
        "prompt": "A light bulb’s filament slows the flow of electrons, heats up, and glows. The filament is a…",
        "options": [
          "resistor",
          "conductor",
          "insulator",
          "switch"
        ],
        "answer": "resistor",
        "why": "A resistor reduces the flow of electrons, which makes friction and heat."
      },
      {
        "kind": "mc",
        "prompt": "What happens when electricity takes an unexpected path?",
        "options": [
          "a short circuit",
          "a parallel circuit",
          "static electricity",
          "a magnetic field"
        ],
        "answer": "a short circuit",
        "why": "Electricity always takes the easiest path. Short circuits can cause sparks and fires."
      },
      {
        "kind": "mc",
        "prompt": "What opens the circuit when too much electricity flows through it?",
        "options": [
          "a fuse or circuit breaker",
          "a resistor",
          "an electrolyte",
          "a semiconductor"
        ],
        "answer": "a fuse or circuit breaker",
        "why": "A fuse’s thin wire breaks, or a circuit breaker pops a switch, so electricity stops flowing."
      },
      {
        "kind": "mc",
        "prompt": "What machine converts motion into electrical energy?",
        "options": [
          "generator",
          "electromagnet",
          "battery",
          "semiconductor"
        ],
        "answer": "generator",
        "why": "A spinning magnet inside a coil of wire creates electric current."
      },
      {
        "kind": "mc",
        "prompt": "In the binary number system, what does a CLOSED circuit mean?",
        "options": [
          "1",
          "0",
          "yes and no",
          "nothing"
        ],
        "answer": "1",
        "why": "Open circuit = 0. Closed circuit = 1."
      },
      {
        "kind": "mc",
        "prompt": "What major ingredient of sand is an excellent semiconductor?",
        "options": [
          "silicon",
          "copper",
          "iron",
          "carbon"
        ],
        "answer": "silicon",
        "why": "Microchips are made on chips of silicon."
      },
      {
        "kind": "mc",
        "prompt": "What happens in a “dead” battery?",
        "options": [
          "The metals no longer react with the electrolyte",
          "The battery runs out of magnets",
          "The wires melt",
          "The battery becomes a conductor"
        ],
        "answer": "The metals no longer react with the electrolyte",
        "why": "One of the metals is used up or the electrolyte is depleted, so no electrons are free to move."
      },
      {
        "kind": "mc",
        "prompt": "What kind of battery is a car battery?",
        "options": [
          "wet-cell",
          "dry-cell",
          "solar",
          "magnetic"
        ],
        "answer": "wet-cell",
        "why": "Wet cells give a large current for a short time, like starting an engine. Most batteries we use are dry-cell."
      },
      {
        "kind": "mc",
        "prompt": "Which part of the computer acts like its brain and processes information?",
        "options": [
          "CPU",
          "RAM",
          "ROM",
          "hard drive"
        ],
        "answer": "CPU",
        "why": "CPU = central processing unit."
      },
      {
        "kind": "mc",
        "prompt": "Which memory is built-in and cannot be deleted or changed by the CPU?",
        "options": [
          "ROM",
          "RAM",
          "CPU",
          "flash drive"
        ],
        "answer": "ROM",
        "why": "ROM = read only memory. RAM = temporary, lost when the computer is off."
      },
      {
        "kind": "multi",
        "prompt": "What two things are needed to make current electricity? Mark ALL correct answers.",
        "options": [
          "a circuit",
          "a power source",
          "a magnet",
          "a resistor"
        ],
        "answers": [
          "a circuit",
          "a power source"
        ],
        "why": "A continuous, unbroken circuit AND a power source to start the electrons moving."
      },
      {
        "kind": "multi",
        "prompt": "Magnets attract objects made from which metals? Mark ALL correct answers.",
        "options": [
          "iron",
          "nickel",
          "cobalt",
          "copper",
          "aluminum"
        ],
        "answers": [
          "iron",
          "nickel",
          "cobalt"
        ],
        "why": "Iron, nickel, and cobalt."
      },
      {
        "kind": "multi",
        "prompt": "Which are the three basic units of measurement for electricity? Mark ALL correct answers.",
        "options": [
          "volts",
          "watts",
          "amperes",
          "meters",
          "circuits"
        ],
        "answers": [
          "volts",
          "watts",
          "amperes"
        ],
        "why": "Volts, watts, and amperes are related: watts ÷ volts = amperes."
      },
      {
        "kind": "multi",
        "prompt": "How can you make an electromagnet STRONGER? Mark ALL correct answers.",
        "options": [
          "add more coils of wire",
          "use a larger core",
          "add another battery",
          "use fewer coils",
          "take out the core"
        ],
        "answers": [
          "add more coils of wire",
          "use a larger core",
          "add another battery"
        ],
        "why": "More coils, a larger core, and more power all make it stronger."
      },
      {
        "kind": "multi",
        "prompt": "Which are ELECTRONIC devices? Mark ALL correct answers.",
        "options": [
          "computer",
          "cell phone",
          "television",
          "toaster",
          "hair dryer"
        ],
        "answers": [
          "computer",
          "cell phone",
          "television"
        ],
        "why": "Electronic devices communicate information. Toasters and hair dryers only use electricity for power."
      },
      {
        "kind": "multi",
        "prompt": "Which are data storage devices? Mark ALL correct answers.",
        "options": [
          "hard drive",
          "CD-ROM",
          "DVD",
          "flash drive",
          "RAM",
          "keyboard"
        ],
        "answers": [
          "hard drive",
          "CD-ROM",
          "DVD",
          "flash drive"
        ],
        "why": "RAM and ROM can’t save information; a keyboard is an input device."
      },
      {
        "kind": "multi",
        "prompt": "Which are INPUT devices? Mark ALL correct answers.",
        "options": [
          "keyboard",
          "mouse",
          "scanner",
          "modem",
          "monitor",
          "printer"
        ],
        "answers": [
          "keyboard",
          "mouse",
          "scanner",
          "modem"
        ],
        "why": "Monitors and printers are OUTPUT devices."
      },
      {
        "kind": "multi",
        "prompt": "What are benefits of integrated circuits? Mark ALL correct answers.",
        "options": [
          "small in size",
          "inexpensive to produce",
          "durable",
          "need a lot of fluid"
        ],
        "answers": [
          "small in size",
          "inexpensive to produce",
          "durable"
        ],
        "why": "Small, inexpensive, and durable."
      }
    ],
    "extras": [
      {
        "prompt": "What is the difference between current electricity and static electricity?",
        "answer": "Current electricity is the flow of electrons around a circuit. Static electricity is electrical charges building up on the surface of an object; it jumps from place to place and lasts only a moment."
      },
      {
        "prompt": "What is the difference between a series circuit and a parallel circuit?",
        "answer": "A series circuit has only one path, so if one bulb burns out they all go out. A parallel circuit has multiple paths, so if one bulb burns out the others stay lit."
      },
      {
        "prompt": "How does a battery work?",
        "answer": "A battery contains one or more electric cells. An electric cell uses chemical energy (two different metals and an electrolyte) to produce an electrical current. The freed electrons leave the negative terminal, travel along the wire path of the circuit, and enter the cell again through the positive terminal. It works as long as the chemical reaction continues."
      },
      {
        "prompt": "Coils and core: how do they affect an electromagnet?",
        "answer": "Coiling a current-carrying wire increases the strength of the magnetic field. Adding a metal core to the coil increases the magnetism even more. More coils make it stronger; a larger core lets it do even more work."
      },
      {
        "prompt": "What is the relationship between electricity and magnetism?",
        "answer": "They are related: a flow of electricity can produce a magnet, and a magnet can produce electricity."
      },
      {
        "prompt": "Oersted vs. Henry and Faraday vs. Sturgeon: who discovered what?",
        "answer": "Oersted (Danish, 1820): current in a wire produces a weak magnetic field. Henry (American) and Faraday (British), 1831: moving a magnet around or through a loop of wire produces electricity. Sturgeon (1825): adding a metal core to a coil of wire increases the magnetism even more."
      },
      {
        "prompt": "How does a generator work?",
        "answer": "A generator is a machine that converts motion into electrical energy. A turbine or engine turns a shaft, which spins a magnet inside a coil of wire. The spinning magnet creates an electric current in the coil."
      },
      {
        "prompt": "What is the difference between electrical devices and electronic devices?",
        "answer": "Both use current electricity and can do work. Electrical devices transfer electricity for POWER (a toaster makes heat). Electronic devices transfer INFORMATION (a TV shows the news)."
      },
      {
        "prompt": "Name the parts of a computer and what they do.",
        "answer": "CPU: the brain; processes information. ROM: built-in memory and programs that can’t be changed. RAM: stores information temporarily; lost when the computer is turned off. Data storage (hard drive, CD-ROM, DVD, flash drive) saves information. Input devices: keyboard, mouse, modem, scanner. Output devices: monitor, printer."
      },
      {
        "prompt": "How are parallel and series circuits used in buildings?",
        "answer": "Buildings are wired with parallel circuits, so each light and outlet has its own path and one burned-out bulb doesn’t shut off everything else. (Check this one against your notes; it isn’t spelled out on the pages we have.)"
      },
      {
        "prompt": "Solve the Problem: your sister’s new 1500-watt blow dryer made the electricity in her room go out. What happened, and how could she prevent it?",
        "answer": "Too much current flowed through the circuit (1500 W ÷ 120 V = 12.5 amps, plus the hot curlers), so the circuit breaker opened (or a fuse broke). To prevent it, don’t run the dryer and curlers on the same circuit at the same time, plug one into a different circuit, or use a lower-wattage dryer. (Our answer, built from pp. 190 and 195; the book doesn’t print one.)"
      }
    ],
    "drills": [
      "meaning",
      "tfonly",
      "multionly",
      "mixed",
      "extras",
      "match",
      "flash"
    ],
    "rival": "Static Shockers",
    "matchLength": 10
  }
];
