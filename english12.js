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
    }
  ]
};
