// Class 12 English Core (NCERT, Flamingo). Question ids start with ch12e<chapter>-. Ready answers: public/answers-eng12.js.
// Questions are written in our own words.
const Q = (id, no, label, text, extra = {}) => ({ id, no, label, text, ...extra });
const sec = (title, video, qs) => ({ title, questions: qs.map(q => ({ video, ...q })) });

module.exports = {
  id: 'c12-english',
  subject: 'English',
  class: 12,
  chapters: [
    {
      no: 1, title: 'The Last Lesson', kind: 'Chapter 1',
      context: "Class 12 English (NCERT Flamingo) Prose Chapter 1, The Last Lesson by Alphonse Daudet. Narrator Franz, a schoolboy in Alsace after the Franco-Prussian War (1870-71). He is late and has not learnt participles. An order from Berlin allows only German in schools of Alsace and Lorraine. M. Hamel, teacher for forty years, gives the last French lesson in his best clothes; villagers including old Hauser attend. Themes: mother tongue, identity, regret for postponing learning, loss of freedom.",
      sections: [
        sec("Think as you read", 'the last lesson class 12 english', [
          Q("ch12e1-t1", 1, "T1.", "What was Franz expected to be ready with for school that day?"),
          Q("ch12e1-t2", 2, "T2.", "What did Franz find unusual about the school that day?"),
          Q("ch12e1-t3", 3, "T3.", "What notice had been put up on the bulletin board?")
        ]),
        sec("Understanding the text", 'the last lesson class 12 english', [
          Q("ch12e1-u1", 1, "1.", "How do the people in the story show that their language has suddenly become precious to them? Why does this happen?"),
          Q("ch12e1-u2", 2, "2.", "What could Franz mean when he wonders whether even the pigeons will be made to sing in German?")
        ]),
        sec("Talking about the text", 'the last lesson class 12 english', [
          Q("ch12e1-d1", 1, "1.", "Explain the idea that an enslaved people who hold on to their language hold the key to their prison. Give examples from history."),
          Q("ch12e1-d2", 2, "2.", "What happens to a linguistic minority in a state? How can it keep its language alive?"),
          Q("ch12e1-d3", 3, "3.", "Can pride in one’s language be carried too far? What is linguistic chauvinism?")
        ]),
        sec("Working with words", 'the last lesson class 12 english', [
          Q("ch12e1-w1", 1, "1.", "Find the origins of these words: tycoon, barbecue, zero, tulip, veranda, ski, logo, robot, trek, bandicoot."),
          Q("ch12e1-w2", 2, "2.", "Choose the meaning of: (a) “thunderclap” words; (b) holding fast to their language; (c) reaching school “in plenty of time”; (d) never seeing M. Hamel look so tall.")
        ]),
        sec("Noticing form and Writing", 'the last lesson class 12 english', [
          Q("ch12e1-n1", 1, "N1.", "Pick out five uses of the past perfect from the story and say why it is used."),
          Q("ch12e1-r1", 2, "W1.", "Write a notice for your school bulletin board."),
          Q("ch12e1-r2", 3, "W2.", "Write about 100 words for or against studying three languages at school."),
          Q("ch12e1-r3", 4, "W3.", "Narrate how you changed your opinion about someone or something you had liked or disliked.")
        ])
      ]
    },
    {
      no: 2, title: 'Lost Spring', kind: 'Chapter 2',
      context: "Class 12 English (NCERT Flamingo) Prose Chapter 2, Lost Spring: Stories of Stolen Childhood, by Anees Jung. Part one: Saheb-e-Alam, a barefoot ragpicker of Seemapuri, Delhi, whose family came from Bangladesh in 1971; he later works at a tea stall for 800 rupees and meals. Part two: Mukesh of Firozabad, a bangle-making family, dreams of being a motor mechanic. Themes: child labour, poverty, tradition and caste, exploitation by middlemen and officials.",
      sections: [
        sec("Think as you read", 'lost spring class 12 english', [
          Q("ch12e2-t1", 1, "T1.", "What is Saheb looking for in the garbage dumps? Where is he now and where has he come from?"),
          Q("ch12e2-t2", 2, "T2.", "What explanations are given for the children not wearing footwear?"),
          Q("ch12e2-t3", 3, "T3.", "Is Saheb happy working at the tea stall? Explain."),
          Q("ch12e2-t4", 4, "T4.", "What makes Firozabad famous?"),
          Q("ch12e2-t5", 5, "T5.", "Mention the hazards of working in the glass bangle industry."),
          Q("ch12e2-t6", 6, "T6.", "How is Mukesh’s attitude different from that of his family?")
        ]),
        sec("Understanding the text", 'lost spring class 12 english', [
          Q("ch12e2-u1", 1, "1.", "Why do people migrate from villages to cities?"),
          Q("ch12e2-u2", 2, "2.", "Are promises made to poor children rarely kept? Why does this happen in the text?"),
          Q("ch12e2-u3", 3, "3.", "What forces keep the bangle workers of Firozabad in poverty?")
        ]),
        sec("Talking about the text", 'lost spring class 12 english', [
          Q("ch12e2-d1", 1, "1.", "How can Mukesh realise his dream?"),
          Q("ch12e2-d2", 2, "2.", "Discuss the health hazards of the glass bangle industry and how to reduce them."),
          Q("ch12e2-d3", 3, "3.", "Why should child labour be eliminated, and how?")
        ]),
        sec("Thinking about language", 'lost spring class 12 english', [
          Q("ch12e2-l1", 1, "1.", "Identify the literary devices in the eleven expressions listed in the textbook.")
        ]),
        sec("Writing", 'lost spring class 12 english', [
          Q("ch12e2-r1", 1, "W1.", "Write a paragraph of 200 to 250 words on a paradox: those who make something but cannot enjoy it."),
          Q("ch12e2-r2", 2, "W2.", "How can workers in the unorganised sector benefit from Digital India? Write a short report.")
        ])
      ]
    },
    {
      no: 3, title: 'Deep Water', kind: 'Chapter 3',
      context: "Class 12 English (NCERT Flamingo) Prose Chapter 3, Deep Water, by William O. Douglas, from Of Men and Mountains. Autobiographical: fear from a California beach at three or four; near drowning at the Y.M.C.A. pool in Yakima at ten or eleven; years of fear; an instructor's training from October to April; tests in Lake Wentworth and Warm Lake. Themes: fear, determination, courage.",
      sections: [
        sec("Think as you read", 'deep water class 12 english', [
          Q("ch12e3-t1", 1, "T1.", "What is the “misadventure” that William Douglas speaks about?"),
          Q("ch12e3-t2", 2, "T2.", "What emotions did Douglas experience when thrown into the pool? What plans did he make to come up?"),
          Q("ch12e3-t3", 3, "T3.", "How did this experience affect him?"),
          Q("ch12e3-t4", 4, "T4.", "Why was Douglas determined to get over his fear of water?"),
          Q("ch12e3-t5", 5, "T5.", "How did the instructor “build a swimmer” out of Douglas?"),
          Q("ch12e3-t6", 6, "T6.", "How did Douglas make sure that he had conquered the old terror?")
        ]),
        sec("Understanding the text", 'deep water class 12 english', [
          Q("ch12e3-u1", 1, "1.", "How does Douglas make the reader feel the panic of almost drowning? Which details make it vivid?"),
          Q("ch12e3-u2", 2, "2.", "How did Douglas overcome his fear of water?"),
          Q("ch12e3-u3", 3, "3.", "Why does Douglas recount this childhood experience as an adult? What larger meaning does he draw?")
        ]),
        sec("Talking about the text", 'deep water class 12 english', [
          Q("ch12e3-d1", 1, "1.", "“All we have to fear is fear itself.” Share an experience of overcoming a fear."),
          Q("ch12e3-d2", 2, "2.", "Narrate another story of conquering fear.")
        ]),
        sec("Thinking about language", 'deep water class 12 english', [
          Q("ch12e3-l1", 1, "1.", "Rewrite a part of the experience from an observer’s point of view. Which narration is more effective?")
        ]),
        sec("Writing", 'deep water class 12 english', [
          Q("ch12e3-r1", 1, "W1.", "Write an essay of about five paragraphs on how you overcame fear while learning something."),
          Q("ch12e3-r2", 2, "W2.", "Write a short letter to someone about having learnt to do something new.")
        ])
      ]
    }
  ]
};
