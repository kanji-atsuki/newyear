const WORDS = {
  passenger: "You",

  departures: ["23:59", "00:04", "00:05", "soon", "soon-ish", "eventually", "don't ask"],

  stamps: ["Geprüft", "Nochmal geprüft", "Muh", "Zu spät", "Ja ja", "Genehmigt?", "Aufhören", "Stempel"],

  hiddenLine: "Happy New Year, you're stuck with me now",
};

const FILES = {
  german: { closed: "stand-ins/german.webp", open: "stand-ins/german-open.webp" },
  thai: { closed: "stand-ins/thai.webp", open: "stand-ins/thai-open.webp" },
  japanese: { closed: "stand-ins/japanese.webp", open: "stand-ins/japanese-open.webp" },
  starer: { closed: "stand-ins/starer.webp", open: "stand-ins/starer-open.webp" },
  cow: "stand-ins/cow.webp",
  poem: ["images/poem-1.webp", "images/poem-2.webp"],
};

const SOUNDS = {
  music: "",
  finale: "",
  boarding: "audio/ding-dong.mp3",
  train: "audio/train.mp3",
  doors: "audio/doors.mp3",
  breathing: "audio/vader.mp3",
  zoom: "audio/target.mp3",
  wow: "audio/whistle.mp3",
  enter: "",
  leave: "",
  shake: "",
  drain: "",
  charge: "",
  german1: "audio/voices/german1.m4a",
  german1a: ["audio/voices/german1a-1.m4a", "audio/voices/german1a-2.m4a"],
  german1b: "audio/voices/german1b.m4a",
  german2: "audio/voices/german2.m4a",
  german2a: "audio/voices/german2a.m4a",
  german3: "audio/voices/german3.m4a",
  german3a: "audio/voices/german3a.m4a",
  german3b: "audio/voices/german3b.m4a",
  yell1: "audio/voices/yell1.m4a",
  yell2: "audio/voices/yell2.m4a",
  thai1: "audio/voices/thai1.m4a",
  thai1a: ["audio/voices/thai1a-1.m4a", "audio/voices/thai1a-2.m4a"],
  thai2: "audio/voices/thai2.m4a",
  thai3: "audio/voices/thai3.m4a",
  thai3a: "audio/voices/thai3a.m4a",
  japanese1: "audio/voices/japanese1.m4a",
  japanese1a: "audio/voices/japanese1a.m4a",
  japanese2: "audio/voices/japanese2.m4a",
  japanese2a: "audio/voices/japanese2a.m4a",
  japanese3: "audio/voices/japanese3.m4a",
  what: "",
  key: "audio/keys.wav",
  bell: "audio/bell.mp3",
  brake: "",
  tear: "audio/tear.mp3",
  moo: "audio/moo.mp3",
  firework: "audio/firework.mp3",
  cowVoice: "audio/voices/cowVoice.m4a",
  cowardVoice: "audio/voices/cowardVoice.m4a",
};

const LOUDNESS = { boarding: 1.8, train: 0.5, doors: 0.55, breathing: 0.5, zoom: 0.9, wow: 0.7, moo: 0.9, firework: 0.35, bell: 0.8 };

const RADIO = ["cowVoice", "cowardVoice"];

const SOCIAL_BATTERY = 34;

const MOODS = [
  [20, "Do not perceive her", "She was never here"],
  [50, "Tolerating it", "It's fine. It's fine."],
  [80, "Oh, we like people now?", "Cautiously delightful"],
  [100, "Who IS she?", "Would adopt a stranger"],
];

const HISTORY = `Mhm?

MHM?! Setzen Sie sich. Ach, Sie sitzen schon. Gut. Dann fangen wir ganz vorne an.

Im Jahre 9, die Schlacht im Teutoburger Wald: Drei römische Legionen marschieren in einen deutschen Wald, es regnet, es ist matschig, niemand hat eine Karte dabei, und wissen Sie, was dort gefehlt hat? Eine ordentliche Beschilderung!

800. Karl der Große. Kaiser. An Weihnachten!

Ohne Feiertagszuschlag.

962, Otto der Große. Auch groß.

Alle waren groß.

Das Heilige Römische Reich hatte rund dreihundert Staaten, und jeder davon hatte einen eigenen Fürsten, eigene Münzen, eigene Maße und eine eigene Meinung, und wer von Köln nach Königsberg wollte, der hat unterwegs so oft Zoll bezahlt, dass er am Ende ohne Hose ankam.

Zoll!

1386, Universität Heidelberg. Die ersten Studenten suchen bis heute eine Wohnung.

Gutenberg hat den Buchdruck erfunden, damit man Fahrpläne drucken kann. Das steht so nicht in den Büchern. Aber ich weiß es.

1516. Das Reinheitsgebot. Wasser. Gerste. Hopfen. Fertig.

1517 schlug Luther 95 Thesen an eine Tür. Fünfundneunzig! Das war die erste Kundenbeschwerde, und auf eine vernünftige Antwort hat er, genau wie ich bei der Bahn, sehr, sehr lange gewartet.

1618 bis 1648: Dreißig Jahre Krieg.

Stuttgart 21 fühlt sich länger an.

Johann Sebastian Bach hatte zwanzig Kinder und schrieb über tausend Werke. Und SIE sind müde?

Kartoffeln!

1756! Der König sagte: Pflanzt Kartoffeln. Wir haben seitdem nicht aufgehört.

1786 reiste Goethe nach Italien, mit der Kutsche, über die Alpen, bei Wind und Wetter, ohne Klimaanlage, ohne WLAN, ohne eine einzige Durchsage, und er kam an.

ER KAM AN.

1824, Beethovens Neunte. Der Mann war taub! Und er hat trotzdem besser zugehört als Sie. Merken Sie sich die Melodie. Die kommt noch.

1835. Von Nürnberg nach Fürth. Sechs Kilometer.

Pünktlich!

Davor gab es nur Pferde. Das Pferd hatte nie Verspätung. Das Pferd hatte Charakter.

1871, das Deutsche Reich. Sofort Formulare.

1886 erfand Carl Benz das Auto, und zwei Jahre später nahm seine Frau Bertha es einfach mit, packte die beiden Söhne ein, fuhr 106 Kilometer zu ihrer Mutter, tankte unterwegs in einer Apotheke und sagte ihrem Mann vorher kein einziges Wort.

Eine Legende.

1949. Berlin. Currywurst. Das war der Höhepunkt der Zivilisation.

1989 fiel die Mauer. Wunderbar. Ich stand trotzdem in einer Schlange.

1990: Zwei Länder, ein Fahrplan. Niemand hat ihn eingehalten.

1994 wurde die Deutsche Bahn gegründet.

(Lange Pause.)

Darüber möchte ich nicht sprechen.

Und jedes Jahr an Silvester schaut das ganze Land „Dinner for One“. Auf Englisch. Niemand weiß, warum.

So.

Das war die Einleitung. Nun zu Kapitel eins.`;

const FILM = [
  {
    type: "typewriter",
    text: "{Sice|Since} the meaning of {paintsing|paintings} eludes me like sleep {e|}eludes you, I just picked what I thought was {depressing and profound|pretty and edgy}.",
  },
  { type: "card", top: "Act One", title: "We are already ~early~ late", text: "Welcome aboard the express to 2027. Please avoid eye contact." },
  {
    type: "passenger",
    id: "german",
    name: "Someone with a reservation",
    note: "paid extra for this seat",
    painting: "images/bridge.jpg",
    leaves: "The German stands up and leaves.",
    lines: [
      {
        say: "Entschuldigung, ist hier noch frei?",
        means: "Excuse me, is this seat taken?",
        chaos: "shake",
        sound: "",
        replies: [
          [
            "Look at the forty gazillion trillion million 8,437,291,650,003,742,118 empty seats",
            { text: "German no see empty seats. German sits on you.", chaos: "shake", act: "sit" },
            { them: "Dieser Sitz ist nicht sehr bequem. Er ist mir zu muskulös und zu autistisch.", means: "This seat is not very comfortable, it is too muscular and too autistic for my liking.", act: "wriggle", pop: "anger" },
            { you: "WHAT?!", chaos: "shout shake", pop: "bang" },
            "The German does not grace you with a reply.",
          ],
          [
            "Nod",
            { them: "Gut!", means: "Good!", act: "hop" },
            { text: "The German sits next to you and stares intensely into your eyes.", chaos: "zoom", act: "lean" },
          ],
        ],
      },
      {
        say: "Sie sitzen auf Platz 1A. Ich habe auch Platz 1A.",
        means: "You are in seat 1A. I also have seat 1A.",
        chaos: "zoom",
        sound: "",
        replies: [
          ["Show your ticket", { name: "Gemran", them: "Dieses Ticket kann mich nicht aufhalten, denn ich kann nicht lesen.", means: "This ticket cannot stop me, for I cannot read.", act: "flip", pop: "question", rain: "ticket" }],
          ["Become the seat", { text: "Obviously this wouldn't fucking work, you dumb ass.", chaos: "shake", act: "sit" }],
        ],
      },
      {
        say: "Früher waren die Züge pünktlich.",
        means: "The trains used to be on time.",
        chaos: "tilt shout",
        sound: "",
        replies: [
          ["Mhm", { them: HISTORY, means: "(It has been three hours.)", fast: true, act: "rant", rain: "potato",
            stubborn: ["NICHT UNTERBRECHEN!", "ICH BIN NOCH NICHT FERTIG!"] }],
          ["Put in earphones", { them: "HALLO?!", means: "HELLO?!", chaos: "shout zoom shake", act: "buzz", pop: "bang" }],
        ],
      },
    ],
  },
  {
    type: "passenger",
    id: "thai",
    name: "Someone with snacks",
    note: "smells SO good",
    painting: "images/lilies.jpg",
    light: "rgb(190 80 20 / 0.2)",
    lines: [
      {
        say: "กินข้าวหรือยัง",
        means: "Have you eaten yet?",
        chaos: "zoom",
        quiet: true,
        sound: "",
        replies: [
          ["Yes", { them: "กินเยอะๆ หน่อยสิลูก ตัวเตี้ยเหมือนคนแคระก็เพราะแบบนี้แหละ", means: "You should eat more, this is why you look like a dwarf, honey.", act: "wag", pop: "heart" }],
          ["No", { text: "She hands you an entire restaurant buffet worth of food.", chaos: "shake", act: "hop", rain: "food" }],
        ],
      },
      {
        say: "ไม่เผ็ดหรอก",
        means: "It's not spicy.",
        chaos: "shake",
        sound: "",
        replies: [
          ["Believe her", { text: "Your asshole hates you now.", chaos: "shake burn", rain: "chili" }],
          ["Take a tiny bite", { text: "Liar, you love Thai food and you eat more than a jungle of elepephants do.", act: "wag", pop: "question" }],
        ],
      },
      {
        say: "กินอีกสิ ยังมีอีกเยอะ",
        means: "Eat some more! There's plenty left.",
        chaos: "zoom shout",
        sound: "",
        replies: [
          ["Happily take it", { them: "เด็กดี!", means: "Good girl!", chaos: "shout", act: "spin", pop: "heart" }],
          ["Pretend to be asleep", { text: "The woman puts food on the empty seats next to you.", act: "hop", pop: "sleep", rain: "food" }],
        ],
      },
    ],
  },
  { type: "card", top: "We apologize", title: "Delayed ~5~ ~50~ 500 minutes", text: "Reason: somebody ate the timetable." },
  {
    type: "passenger",
    id: "japanese",
    name: "Someone punctual",
    note: "train is only 365 days late",
    enter: "doors",
    painting: "images/lilies.jpg",
    light: "rgb(60 30 90 / 0.35)",
    lines: [
      {
        say: "あの、すみません。この電車、遅れていますよね？",
        means: "Um, excuse me. This train is late, isn't it?",
        chaos: "bow",
        sound: "",
        replies: [
          [
            "Since last year",
            {
              them: "去年から……ですか。なるほど。いえ、怒ってはおりません。ただ、電車というものは、時刻表どおりに来るべきではないでしょうか。誠に、誠に、遺憾です。",
              means: "Since last year... I see. No, I am not angry. It is just that a train should arrive according to the timetable, should it not? This is truly, truly regrettable.",
              act: "tremble",
              pop: "anger",
            },
          ],
          ["Shrug", { text: "The shrug hurts them deeply. Aren't you guys supposed to be allies?", act: "wilt", pop: "sweat" }],
        ],
      },
      {
        say: "日本では、一分の遅れでも謝ります。",
        means: "In Japan, they apologize for a one-minute delay.",
        chaos: "zoom shake",
        sound: "",
        replies: [
          ["Apologize for the train", { them: "いえいえ、謝らせてしまって、誠に申し訳ございません！", means: "No, no, I am so terribly sorry for making you apologize!", act: "bows", pop: "sweat" }],
          ["Bow slightly", { text: "They bow back. For some FUCKING reason you bow again, and now you're both deer of Nara.", act: "bows", wear: "antlers" }],
        ],
      },
      {
        say: "お互い、静かにしましょう。",
        means: "Let's both be quiet.",
        chaos: "bow",
        sound: "",
        replies: [
          ["Finally", { text: "FINALLY you get to be left alone.", pop: "note" }],
          ["...", "Thank... buddha?"],
        ],
      },
    ],
  },
  {
    type: "passenger",
    id: "starer",
    name: "Someone",
    note: "who invited them??",
    ambience: "breathing",
    painting: "images/meadow.jpg",
    light: "rgb(30 30 90 / 0.3)",
    lines: [
      { say: "...", means: "", chaos: "flicker", replies: [["...", "Is this a staring contest...?"], ["Say hello", { runs: ["Say hel-", "nope nope nope", "ugh, FINE. Say hello"] }, "You're not an extrovert, Sarc."]] },
      { say: "...", means: "", chaos: "flicker", replies: [["Look out of the window", { text: "They are looking at you in the reflection.", act: "periscope" }], ["Stare back", { text: "Don't blink now, don't blink... don't blink...", act: "creep" }]] },
      { say: "......", means: "", chaos: "flicker zoom", replies: [["Tell them to fuck off", { text: "They slowly open their mouth, and", act: "creep" }]] },
    ],
  },
  { type: "cow", note: "does its own stunts", painting: "images/meadow.jpg", light: "rgb(30 30 90 / 0.3)", top: "Ladies and gentlemen,", title: "This is a cow", shy: "It is a very shy cow." },
  { type: "tunnel", top: "And that is a", title: "Coward" },
  { type: "countdown", words: ["Drei", "Zwei", "Eins"] },
  {
    type: "arrival",
    painting: "images/wanderer.jpg",
    title: "2027",
    text: "Everybody else got off. Someone left you a letter.",
    button: "Unfold it",
    hint: "Tap the sky",
  },
];
