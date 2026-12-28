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
    },
    {
      no: 4, title: 'The Rattrap', kind: 'Chapter 4',
      context: "Class 12 English (NCERT Flamingo) Prose Chapter 4, The Rattrap, by Selma Lagerlof. A poor rattrap peddler in Sweden thinks the world is a rattrap; steals thirty kronor from an old crofter; loses his way in the forest; at Ramsjo Ironworks is mistaken by the ironmaster for an old comrade, Captain von Stahle; the daughter Edla Willmansson shows him kindness at Christmas; he leaves the money to be returned. Themes: temptation, compassion, redemption, loneliness.",
      sections: [
        sec("Think as you read", 'the rattrap class 12 english', [
          Q("ch12e4-t1", 1, "T1.", "From where did the peddler get the idea of the world being a rattrap?"),
          Q("ch12e4-t2", 2, "T2.", "Why was he amused by this idea?"),
          Q("ch12e4-t3", 3, "T3.", "Did the peddler expect the hospitality he received from the crofter?"),
          Q("ch12e4-t4", 4, "T4.", "Why was the crofter so talkative and friendly?"),
          Q("ch12e4-t5", 5, "T5.", "Why did he show the thirty kronor to the peddler?"),
          Q("ch12e4-t6", 6, "T6.", "Did the peddler respect the crofter’s trust?"),
          Q("ch12e4-t7", 7, "T7.", "What made the peddler think that he had fallen into a rattrap?"),
          Q("ch12e4-t8", 8, "T8.", "Why did the ironmaster speak kindly to the peddler and invite him home?"),
          Q("ch12e4-t9", 9, "T9.", "Why did the peddler decline the invitation?"),
          Q("ch12e4-t10", 10, "T10.", "What made the peddler accept Edla Willmansson’s invitation?"),
          Q("ch12e4-t11", 11, "T11.", "What doubts did Edla have about the peddler?"),
          Q("ch12e4-t12", 12, "T12.", "When did the ironmaster realise his mistake?"),
          Q("ch12e4-t13", 13, "T13.", "What did the peddler say in his defence?"),
          Q("ch12e4-t14", 14, "T14.", "Why did Edla still entertain the peddler after knowing the truth?"),
          Q("ch12e4-t15", 15, "T15.", "Why was Edla happy to see the gift left by the peddler?"),
          Q("ch12e4-t16", 16, "T16.", "Why did the peddler sign himself as Captain von Stahle?")
        ]),
        sec("Understanding the text", 'the rattrap class 12 english', [
          Q("ch12e4-u1", 1, "1.", "How does the peddler interpret the kindness shown by the crofter, the ironmaster and his daughter?"),
          Q("ch12e4-u2", 2, "2.", "How is the ironmaster different from his daughter?"),
          Q("ch12e4-u3", 3, "3.", "Pick out instances of surprising reactions in the story."),
          Q("ch12e4-u4", 4, "4.", "What made the peddler finally change his ways?"),
          Q("ch12e4-u5", 5, "5.", "How does the metaphor of the rattrap highlight the human predicament?"),
          Q("ch12e4-u6", 6, "6.", "How does the peddler’s sense of humour lighten the theme and endear him to us?")
        ]),
        sec("Talking about the text", 'the rattrap class 12 english', [
          Q("ch12e4-d1", 1, "1.", "Why does the reader sympathise with the peddler? Is it justified?"),
          Q("ch12e4-d2", 2, "2.", "How does the story show human loneliness and the need to bond?"),
          Q("ch12e4-d3", 3, "3.", "Describe an episode where kindness changed a person’s view of the world."),
          Q("ch12e4-d4", 4, "4.", "How is the story both entertaining and philosophical?")
        ]),
        sec("Working with words", 'the rattrap class 12 english', [
          Q("ch12e4-w1", 1, "1.", "List the terms used for the rattrap seller and what they show."),
          Q("ch12e4-w2", 2, "2.", "Besides plod, trudge and stagger, give five words for weary movement.")
        ]),
        sec("Noticing form and language", 'the rattrap class 12 english', [
          Q("ch12e4-n1", 1, "N1.", "Pick out other reflexive pronouns in the story and notice their use."),
          Q("ch12e4-l1", 2, "L1.", "Pick out words special to ironworks."),
          Q("ch12e4-l2", 3, "L2.", "Name some indoor games played in your region."),
          Q("ch12e4-l3", 4, "L3.", "Give other words for a small farmer.")
        ])
      ]
    },
    {
      no: 5, title: 'Indigo', kind: 'Chapter 5',
      context: "Class 12 English (NCERT Flamingo) Prose Chapter 5, Indigo, by Louis Fischer, from The Life of Mahatma Gandhi. 1917 Champaran: sharecropper Rajkumar Shukla brings Gandhi; British landlords take indigo from 15 per cent of holdings as rent; Gandhi disobeys the order to leave; case dropped; commission of inquiry; planters refund 25 per cent; schools and health work. Themes: leadership, satyagraha, freedom from fear, self-reliance.",
      sections: [
        sec("Think as you read", 'indigo class 12 english', [
          Q("ch12e5-t1", 1, "T1.", "Strike out what is not true about Rajkumar Shukla: (a) sharecropper, politician, delegate, landlord; (b) poor, physically strong, illiterate."),
          Q("ch12e5-t2", 2, "T2.", "Why is Rajkumar Shukla described as “resolute”?"),
          Q("ch12e5-t3", 3, "T3.", "Why did the servants think Gandhi was another peasant?"),
          Q("ch12e5-t4", 4, "T4.", "List the places Gandhi visited between meeting Shukla and arriving in Champaran."),
          Q("ch12e5-t5", 5, "T5.", "What did the peasants pay the landlords as rent? What did the British now want and why? What would synthetic indigo do to natural indigo prices?"),
          Q("ch12e5-t6", 6, "T6.", "Give instances of Gandhi’s method of working and link them to satyagraha and non-violence."),
          Q("ch12e5-t7", 7, "T7.", "Why did Gandhi agree to a refund of only 25 per cent?"),
          Q("ch12e5-t8", 8, "T8.", "How did the episode change the plight of the peasants?")
        ]),
        sec("Understanding the text", 'indigo class 12 english', [
          Q("ch12e5-u1", 1, "1.", "Why did Gandhi consider the Champaran episode a turning point in his life?"),
          Q("ch12e5-u2", 2, "2.", "How was Gandhi able to influence lawyers? Give instances."),
          Q("ch12e5-u3", 3, "3.", "What was the attitude of the average Indian in smaller localities towards advocates of home rule?"),
          Q("ch12e5-u4", 4, "4.", "How do we know that ordinary people also contributed to the freedom movement?")
        ]),
        sec("Talking about the text", 'indigo class 12 english', [
          Q("ch12e5-d1", 1, "1.", "“Freedom from fear is more important than legal justice for the poor.” Are the poor of India free from fear today?"),
          Q("ch12e5-d2", 2, "2.", "What are the qualities of a good leader?")
        ]),
        sec("Working with words", 'indigo class 12 english', [
          Q("ch12e5-w1", 1, "1.", "List words related to legal procedures from the text, and add others.")
        ]),
        sec("Thinking about language", 'indigo class 12 english', [
          Q("ch12e5-l1", 1, "1.", "Why does the author use direct speech in his narration?"),
          Q("ch12e5-l2", 2, "2.", "Explain the use or non-use of the comma in sentences such as “When the court reconvened, the judge said ...”.")
        ])
      ]
    },
    {
      no: 6, title: 'Poets and Pancakes', kind: 'Chapter 6',
      context: "Class 12 English (NCERT Flamingo) Prose Chapter 6, Poets and Pancakes, by Asokamitran, from My Years with Boss. Humorous account of Gemini Studios, Madras: make-up department and office boy, Kothamangalam Subbu, the legal adviser, khadi-clad poets, the Moral Re-Armament army in 1952, Stephen Spender's visit, The Encounter and The God That Failed. Boss: S.S. Vasan. Style: chatty, rambling, gentle satire.",
      sections: [
        sec("Think as you read", 'poets and pancakes class 12 english', [
          Q("ch12e6-t1", 1, "T1.", "What does the writer mean by “the fiery misery” of those subjected to make-up?"),
          Q("ch12e6-t2", 2, "T2.", "What example of national integration does the author give?"),
          Q("ch12e6-t3", 3, "T3.", "What work did the “office boy” do? Why did he join the Studios? Why was he disappointed?"),
          Q("ch12e6-t4", 4, "T4.", "Why did the author appear to be doing nothing at the Studios?"),
          Q("ch12e6-t5", 5, "T5.", "Why was the office boy frustrated? On whom did he show his anger?"),
          Q("ch12e6-t6", 6, "T6.", "Who was Subbu’s principal?"),
          Q("ch12e6-t7", 7, "T7.", "List four of Subbu’s special abilities."),
          Q("ch12e6-t8", 8, "T8.", "Why was the legal adviser referred to as the opposite by others?"),
          Q("ch12e6-t9", 9, "T9.", "What made the lawyer stand out from the others at Gemini Studios?"),
          Q("ch12e6-t10", 10, "T10.", "Did the people at Gemini Studios have any particular political affiliations?"),
          Q("ch12e6-t11", 11, "T11.", "Why was the Moral Re-Armament army welcomed at the Studios?"),
          Q("ch12e6-t12", 12, "T12.", "Give one example to show that Gemini Studios was influenced by the MRA plays."),
          Q("ch12e6-t13", 13, "T13.", "Who was the Boss of Gemini Studios?"),
          Q("ch12e6-t14", 14, "T14.", "What caused the lack of communication between the Englishman and the people at the Studios?"),
          Q("ch12e6-t15", 15, "T15.", "Why is the Englishman’s visit called an unexplained mystery?"),
          Q("ch12e6-t16", 16, "T16.", "Who was the English visitor to the Studios?"),
          Q("ch12e6-t17", 17, "T17.", "How did the author discover who the visitor was?"),
          Q("ch12e6-t18", 18, "T18.", "What does The God That Failed refer to?")
        ]),
        sec("Understanding the text", 'poets and pancakes class 12 english', [
          Q("ch12e6-u1", 1, "1.", "Pick out instances of gentle humour used to point out human weaknesses."),
          Q("ch12e6-u2", 2, "2.", "Why was Kothamangalam Subbu considered No. 2 in Gemini Studios?"),
          Q("ch12e6-u3", 3, "3.", "How does the author describe the incongruity of an English poet addressing the Studios?"),
          Q("ch12e6-u4", 4, "4.", "What do you understand about the author’s literary inclinations?")
        ]),
        sec("Talking about the text", 'poets and pancakes class 12 english', [
          Q("ch12e6-d1", 1, "1.", "How has film production changed since the early days of Gemini Studios?"),
          Q("ch12e6-d2", 2, "2.", "Discuss poetry and films."),
          Q("ch12e6-d3", 3, "3.", "Discuss humour and criticism.")
        ]),
        sec("Noticing transitions and Writing", 'poets and pancakes class 12 english', [
          Q("ch12e6-n1", 1, "N1.", "Mark the transitions from one idea to another in the text."),
          Q("ch12e6-r1", 2, "W1.", "Write a humorous piece about an interesting character you know.")
        ])
      ]
    }
  ]
};
