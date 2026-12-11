// Class 10 English Grammar (SEBA / ASSEB), English medium, a separate subject from First Flight (english10.js).
// subject is 'English Grammar' so the Subjects page shows it as its own row; the AI uses the English tutor prompts for it.
// Question ids start with g10c<chapter>- so they never clash with other courses.
// `context` on a chapter is hidden from students and only sent to the AI (rules and examples, written in my own words).
// A section can have `rules: { kind: 'grammar', topic }`, which shows the "Rules (AI)" box.
// Part A (grammar) only: chapters 1-10. Composition (letter, report, essay, story, translation) comes later as a separate phase.
// The Assamese-medium course c10-grammar-as (english10grammaras.js) is built from this file, so edit this file only.
const sec = (title, topic, prefix, items) => ({
  title,
  rules: { kind: 'grammar', topic },
  questions: items.map((text, i) => ({ id: prefix + (i + 1), no: i + 1, text }))
});

module.exports = {
  id: 'c10-grammar',
  subject: 'English Grammar',
  class: 10,
  chapters: [
    {
      no: 1, title: 'Determiners', kind: 'Grammar',
      context: `Chapter 1 "Determiners" (Class 10 English Grammar, SEBA). Notes for the AI:
- A determiner comes before a noun and shows which one, how many or how much.
- Articles: a (before a consonant sound: a book, a university), an (before a vowel sound: an apple, an hour), the (a particular or already mentioned thing; unique things: the sun; superlatives: the best; rivers, seas, mountain ranges: the Brahmaputra, the Himalayas). No article with plural/uncountable general ideas: Honesty is the best policy.
- Demonstratives: this/these (near), that/those (far).
- Quantifiers: much (uncountable, usually negative/question), many (countable plural), a few / few (countable: a few = some, few = hardly any), a little / little (uncountable: a little = some, little = hardly any), some (positive), any (negative/question), enough, all, both, each, every, either, neither.
- Possessives (my, your, his, her, its, our, their) and numbers are determiners too.
Answer style: Class 10 SEBA. Give the correct word first, then one short reason.`,
      sections: [
        sec('Articles: fill in the blanks with a, an or the', 'Use of articles a, an and the (consonant and vowel sounds, particular nouns, superlatives, rivers and mountains)', 'g10c1-a', [
          'Fill in the blank with a, an or the: She is ______ honest girl.',
          'Fill in the blank with a, an or the: ______ Brahmaputra is a mighty river.',
          'Fill in the blank with a, an or the: He bought ______ umbrella yesterday.',
          'Fill in the blank with a, an or the: Kaziranga is ______ famous national park of Assam.',
          'Fill in the blank with a, an or the: Mount Everest is ______ highest peak in the world.',
          'Fill in the blank with a, an or the: My brother is ______ M.A. in English.',
          'Fill in the blank with a, an or the: I saw ______ elephant in the zoo. ______ elephant was very big.',
          'Fill in the blank with a, an or the: ______ sun rises in the east.'
        ]),
        sec('Quantifiers and demonstratives: choose the correct word', 'Quantifiers (much, many, few, a few, little, a little, some, any) and demonstratives (this, that, these, those)', 'g10c1-q', [
          'Choose the correct word: There is (a few / a little) milk in the glass.',
          'Choose the correct word: He has (few / a few) friends, so he feels lonely.',
          'Choose the correct word: How (much / many) books do you have?',
          'Choose the correct word: I do not have (some / any) money with me.',
          'Choose the correct word: (This / These) mangoes are sweet.',
          'Choose the correct word: (Each / All) of the students has to submit the form.',
          'Choose the correct word: (Neither / Either) of the two answers is correct.',
          'Choose the correct word: We have (enough / many) time to reach the station.'
        ])
      ]
    },
    {
      no: 2, title: 'Tense Forms', kind: 'Grammar',
      context: `Chapter 2 "Tense Forms" (Class 10 English Grammar, SEBA). Notes for the AI:
- Twelve tenses: simple, continuous, perfect, perfect continuous in present, past and future.
- Simple present: V1 (V1+s/es with he/she/it) for habits and general truths. Present continuous: is/am/are + V-ing. Present perfect: has/have + V3. Present perfect continuous: has/have been + V-ing (with since/for).
- Simple past: V2. Past continuous: was/were + V-ing. Past perfect: had + V3. Past perfect continuous: had been + V-ing.
- Simple future: will/shall + V1. Future continuous: will be + V-ing. Future perfect: will have + V3. Future perfect continuous: will have been + V-ing.
- Since = a point of time (since 2020, since Monday); for = a period (for two hours).
- Subject-verb agreement: singular subject takes singular verb; each, every, either, neither take a singular verb; two subjects joined by "and" take a plural verb (except when they mean one thing).
- Modals: can/could (ability, permission), may/might (possibility, permission), must (compulsion), should/ought to (advice), will/would, shall. A modal is always followed by V1.
Answer style: give the correct verb form first, name the tense in a few words, then one short reason.`,
      sections: [
        sec('Fill in the blanks with the correct form of the verb', 'Correct verb forms in all tenses, since/for, and subject-verb agreement', 'g10c2-v', [
          'Fill in the blank with the correct form of the verb: The sun ______ (rise) in the east.',
          'Fill in the blank with the correct form of the verb: She ______ (read) a novel when I called her.',
          'Fill in the blank with the correct form of the verb: They ______ (live) in Guwahati since 2015.',
          'Fill in the blank with the correct form of the verb: By the time we reached, the train ______ (leave).',
          'Fill in the blank with the correct form of the verb: I ______ (wait) for you for two hours.',
          'Fill in the blank with the correct form of the verb: He said that he ______ (go) to Delhi next week.',
          'Fill in the blank with the correct form of the verb: Neither of the boys ______ (be) present yesterday.',
          'Fill in the blank with the correct form of the verb: By next June, I ______ (complete) my HSLC examination.'
        ]),
        sec('Modals: fill in the blanks with a suitable modal', 'Use of modals: can, could, may, might, must, should, ought to, would, shall', 'g10c2-m', [
          'Fill in the blank with a suitable modal (can / may / must / should): You ______ obey your parents.',
          'Fill in the blank with a suitable modal (can / may / must / should): ______ I come in, sir?',
          'Fill in the blank with a suitable modal (can / could / might / must): He ______ swim when he was five years old.',
          'Fill in the blank with a suitable modal (should / would / must / might): If I were you, I ______ study harder.',
          'Fill in the blank with a suitable modal (ought to / used to / need / dare): Students ______ respect their teachers.',
          'Fill in the blank with a suitable modal: It ______ rain this evening, so take an umbrella.'
        ])
      ]
    },
    {
      no: 3, title: 'Prepositions', kind: 'Grammar',
      context: `Chapter 3 "Prepositions" (Class 10 English Grammar, SEBA). Notes for the AI:
- A preposition shows the relation of a noun/pronoun to another word.
- Time: at (exact time: at 5 o'clock), on (days and dates: on Monday, on 15 August), in (months, years, seasons, parts of day: in May, in 2020, in the morning), by (deadline: by 5 pm), for (period), since (starting point), during, within.
- Place: at (a point: at the gate), in (inside: in the room, in Assam), on (surface: on the table). Direction: to, into, towards, from, across, through, over, under.
- Between (two) and among (more than two). Besides = in addition to; beside = by the side of.
- Fixed phrases: depend on, good at, afraid of, angry with (a person) / angry at (a thing), interested in, fond of, married to, different from, aware of, suffer from, congratulate on, prevent from, divide into/among.
Answer style: give the correct preposition first, then one short reason or rule.`,
      sections: [
        sec('Fill in the blanks with suitable prepositions', 'Prepositions of time, place and direction, and fixed preposition phrases', 'g10c3-p', [
          'Fill in the blank with a suitable preposition: The meeting will start ______ 10 o\'clock.',
          'Fill in the blank with a suitable preposition: He was born ______ 12 March 2009.',
          'Fill in the blank with a suitable preposition: She has been ill ______ Monday.',
          'Fill in the blank with a suitable preposition: The cat jumped ______ the wall.',
          'Fill in the blank with a suitable preposition: The sweets were divided ______ the three sisters.',
          'Fill in the blank with a suitable preposition: He is very good ______ mathematics.',
          'Fill in the blank with a suitable preposition: Do not depend ______ others for your success.',
          'Fill in the blank with a suitable preposition: The teacher was angry ______ the students for being late.',
          'Fill in the blank with a suitable preposition: I am fond ______ reading story books.',
          'Fill in the blank with a suitable preposition: The book is ______ the table.'
        ])
      ]
    },
    {
      no: 4, title: 'Voice (Active and Passive)', kind: 'Grammar',
      context: `Chapter 4 "Voice" (Class 10 English Grammar, SEBA). Notes for the AI:
- Active voice: the subject does the action. Passive voice: the subject receives the action. Passive is formed with the object as the new subject + be-verb + V3 (+ by + doer).
- Be-verb by tense: simple present is/am/are + V3; present continuous is/am/are being + V3; present perfect has/have been + V3; simple past was/were + V3; past continuous was/were being + V3; past perfect had been + V3; simple future will be + V3; future perfect will have been + V3.
- Modals: modal + be + V3 (can be done, should be written, must be obeyed).
- Imperative: Open the door. -> Let the door be opened. / You are requested to open the door. Questions: Who wrote this book? -> By whom was this book written? Did Ram break the glass? -> Was the glass broken by Ram?
- Verbs with two objects: the active object can become subject in either way (She gave me a book. -> I was given a book by her. / A book was given to me by her).
- The "by + doer" part is dropped when the doer is unknown or unimportant.
Answer style: give the converted sentence first, then name the tense and the pattern in one short line.`,
      sections: [
        sec('Change the voice of the sentences', 'Changing active voice into passive voice and passive into active in all tenses, with modals, questions and imperatives', 'g10c4-v', [
          'Change into passive voice: Rahul writes a letter.',
          'Change into passive voice: The boys are playing football.',
          'Change into passive voice: She has completed the work.',
          'Change into passive voice: The teacher punished the naughty boy.',
          'Change into passive voice: They will plant trees tomorrow.',
          'Change into passive voice: You must obey the rules.',
          'Change into passive voice: Who wrote this poem?',
          'Change into passive voice: Open the window.',
          'Change into active voice: The song was sung by Papon.',
          'Change into active voice: The thief was caught by the police.',
          'Change into active voice: A new bridge is being built by the government.',
          'Change into active voice: Let the work be done at once.'
        ])
      ]
    },
    {
      no: 5, title: 'Narration (Direct and Indirect Speech)', kind: 'Grammar',
      context: `Chapter 5 "Narration" (Class 10 English Grammar, SEBA). Notes for the AI:
- Direct speech gives the exact words in inverted commas. Indirect (reported) speech gives the meaning without quoting.
- Statement: reporting verb said/told + that. Tense shift when the reporting verb is past: simple present -> simple past; present continuous -> past continuous; present perfect -> past perfect; simple past -> past perfect; will -> would; can -> could; may -> might; shall -> should. Present/future reporting verb: no tense change. Universal truths and habitual facts: no change.
- Pronouns change by sense: I -> he/she, we -> they, my -> his/her, your -> my/his/her/their as the sense needs.
- Time/place words: now -> then; today -> that day; tomorrow -> the next day; yesterday -> the previous day; ago -> before; here -> there; this -> that; these -> those; come -> go.
- Questions: yes/no questions use asked + if/whether; wh-questions keep the wh-word and use statement word order (no question mark). Commands/requests: told/ordered/requested/advised + to + V1; negative: not to + V1. Exclamations: exclaimed/said with joy/sorrow/wonder that...; wishes: wished/prayed.
Answer style: give the converted sentence first, then one short line naming the rule used.`,
      sections: [
        sec('Change into indirect speech', 'Direct to indirect speech: statements, questions, commands, requests and exclamations (tense, pronoun and time/place changes)', 'g10c5-i', [
          'Change into indirect speech: He said, "I am very busy now."',
          'Change into indirect speech: She said to me, "I will help you tomorrow."',
          'Change into indirect speech: Ravi said, "I have finished my homework."',
          'Change into indirect speech: The teacher said, "The earth moves round the sun."',
          'Change into indirect speech: Mother said to Rina, "Where are you going?"',
          'Change into indirect speech: He said to me, "Do you know her?"',
          'Change into indirect speech: The captain said to the soldiers, "March forward."',
          'Change into indirect speech: She said to him, "Please help me."',
          'Change into indirect speech: The teacher said to the boy, "Do not make a noise."',
          'Change into indirect speech: He said, "Alas! I am ruined."'
        ]),
        sec('Change into direct speech', 'Indirect to direct speech (restoring the exact words, tenses and inverted commas)', 'g10c5-d', [
          'Change into direct speech: She said that she was going to the market.',
          'Change into direct speech: He asked me where I lived.',
          'Change into direct speech: The teacher told the students to be quiet.',
          'Change into direct speech: Hari told me that he had seen the film the previous day.'
        ])
      ]
    },
    {
      no: 6, title: 'Sentence Transformation', kind: 'Grammar',
      context: `Chapter 6 "Sentence Transformation" (Class 10 English Grammar, SEBA). Notes for the AI:
- Transformation changes the form of a sentence without changing its meaning.
- Degrees of comparison: positive, comparative, superlative. Superlative -> positive: "No other boy in the class is as tall as Ravi." Superlative -> comparative: "Ravi is taller than any other boy in the class." Positive "as ... as" -> comparative with "not so ... as" / "less ... than".
- Affirmative <-> negative: no/never/not + opposite word; "too ... to" <-> "so ... that ... cannot".
- Assertive <-> interrogative / exclamatory: What a ... ! (with a/an), How ... ! (without a/an).
- Simple, compound and complex forms: compound uses and/but/or/so; complex uses a subordinate clause (because, if, when, that, who, which).
- Question tags: positive statement -> negative tag, negative statement -> positive tag; use the same auxiliary (is -> isn't, do -> don't, can -> can't; I am -> aren't I?; imperative -> will you?; Let's -> shall we?).
Answer style: give the transformed sentence first, then name the type of transformation in one short line.`,
      sections: [
        sec('Degrees of comparison', 'Changing the degree of comparison without changing the meaning', 'g10c6-d', [
          'Change the degree as directed (positive): Mount Everest is the highest peak in the world.',
          'Change the degree as directed (comparative): Ravi is the tallest boy in the class.',
          'Change the degree as directed (positive): Gold is more precious than silver.',
          'Change the degree as directed (superlative): Very few cities in India are as big as Mumbai.'
        ]),
        sec('Other transformations and question tags', 'Affirmative/negative, assertive/exclamatory, too...to / so...that, and question tags', 'g10c6-t', [
          'Change into a negative sentence without changing the meaning: He is too weak to walk.',
          'Change into an exclamatory sentence: It is a very beautiful flower.',
          'Change into an affirmative sentence: No one can deny this fact.',
          'Change into a negative sentence: Everybody loves his mother.',
          'Add a question tag: She plays the guitar well, ______?',
          'Add a question tag: You have not finished your work, ______?',
          'Add a question tag: Open the door, ______?',
          'Add a question tag: I am late, ______?'
        ])
      ]
    },
    {
      no: 7, title: 'Synthesis of Sentences', kind: 'Grammar',
      context: `Chapter 7 "Synthesis of Sentences" (Class 10 English Grammar, SEBA). Notes for the AI:
- Synthesis means combining two or more short sentences into one, as a simple, compound or complex sentence.
- Simple: use a participle (V-ing / V3), an infinitive (to + V1), a preposition + gerund, an appositive, or "too ... to" / "enough to". Example: He saw the tiger. He ran away. -> Seeing the tiger, he ran away.
- Compound: join with and, but, or, so, yet, not only ... but also, either ... or, neither ... nor.
- Complex: use a subordinate clause with because, since, as, if, unless, when, while, although, that, who, whom, whose, which. Example: I know the boy. He won the prize. -> I know the boy who won the prize.
- "so ... that" for result: He was so tired that he could not walk. "Not only ... but also" must be followed by parallel structures.
Answer style: give the combined sentence first, then name the method (participle, infinitive, relative pronoun, etc.) in one short line.`,
      sections: [
        sec('Combine the sentences', 'Combining sentences into simple, compound and complex sentences (participles, infinitives, conjunctions, relative pronouns, too...to, so...that, not only...but also)', 'g10c7-s', [
          'Combine into one sentence using a participle: She opened the box. She found a gold ring.',
          'Combine into one simple sentence using an infinitive: He went to the market. He wanted to buy vegetables.',
          'Combine into one compound sentence: The boy was poor. He was honest.',
          'Combine into one complex sentence using "because": He could not attend school. He was ill.',
          'Combine into one complex sentence using a relative pronoun: This is the man. He helped me yesterday.',
          'Combine using "too ... to": The tea was very hot. I could not drink it.',
          'Combine using "so ... that": She was very tired. She could not walk any further.',
          'Combine using "not only ... but also": Rina is intelligent. Rina is hardworking.',
          'Combine using "if": Work hard. You will succeed.',
          'Combine using "although": He was poor. He was happy.'
        ])
      ]
    },
    {
      no: 8, title: 'Verb Phrases (Phrasal Verbs)', kind: 'Grammar',
      context: `Chapter 8 "Verb Phrases" (Class 10 English Grammar, SEBA). Notes for the AI:
- A phrasal verb is a verb + a particle (preposition/adverb) that has a new meaning, often different from the separate words.
- Common ones with meanings: give up (stop / surrender), look after (take care of), put off (postpone), call off (cancel), carry on (continue), turn down (refuse), look up to (respect), run out of (finish the supply), bring up (raise a child), break down (stop working), get over (recover from), take after (resemble), set off (start a journey), make out (understand), put up with (tolerate), look into (investigate), pass away (die), take off (leave the ground / remove), look forward to (wait eagerly), hold on (wait).
- Use the right tense/form of the verb when filling a blank (put off -> put off, gave up, giving up).
Answer style: give the correct phrasal verb or meaning first, then use it in one short example sentence.`,
      sections: [
        sec('Fill in the blanks with a suitable phrasal verb', 'Meaning and use of common phrasal verbs (give up, look after, put off, call off, carry on, turn down, look up to, run out of, break down, take after, put up with, look forward to)', 'g10c8-p', [
          'Fill in the blank with a suitable phrasal verb: The match was ______ because of heavy rain. (cancelled)',
          'Fill in the blank with a suitable phrasal verb: Rina ______ her younger brother while her mother is away. (takes care of)',
          'Fill in the blank with a suitable phrasal verb: Never ______ hope, however hard the situation is. (stop trying)',
          'Fill in the blank with a suitable phrasal verb: We should ______ our elders. (respect)',
          'Fill in the blank with a suitable phrasal verb: The car ______ on the way to Shillong. (stopped working)',
          'Fill in the blank with a suitable phrasal verb: Do not ______ today\'s work till tomorrow. (postpone)',
          'Fill in the blank with a suitable phrasal verb: He ______ his father in looks and nature. (resembles)',
          'Fill in the blank with a suitable phrasal verb: I am ______ meeting you again. (waiting eagerly)'
        ]),
        sec('Meanings of phrasal verbs', 'Meaning of phrasal verbs and using them in sentences', 'g10c8-m', [
          'Write the meaning of the phrasal verb and use it in a sentence: carry on',
          'Write the meaning of the phrasal verb and use it in a sentence: turn down',
          'Write the meaning of the phrasal verb and use it in a sentence: run out of',
          'Write the meaning of the phrasal verb and use it in a sentence: put up with'
        ])
      ]
    },
    {
      no: 9, title: 'Vocabulary', kind: 'Grammar',
      context: `Chapter 9 "Vocabulary" (Class 10 English Grammar, SEBA). Notes for the AI:
- Synonyms (same meaning): brave = courageous, huge = enormous, rapid = quick, ancient = old, begin = commence, help = assist.
- Antonyms (opposite meaning): ancient - modern, victory - defeat, generous - selfish, expand - contract, accept - reject, rapid - slow.
- One-word substitutes: a person who knows many languages = polyglot; one who loves mankind = philanthropist; a person who does not believe in God = atheist; a place where books are kept = library; a person who cannot be defeated = invincible; speaking without preparation = extempore; killing of a king = regicide; that which cannot be read = illegible; a government by the people = democracy.
- Idioms: a piece of cake (very easy), break the ice (start a conversation), once in a blue moon (rarely), a blessing in disguise (a good thing that seemed bad), burn the midnight oil (study/work late), cry over spilt milk (regret what cannot be changed), hit the nail on the head (say exactly the right thing).
- Confused words: affect (verb) / effect (noun), principal / principle, stationary / stationery, ensure / insure, accept / except, advice (noun) / advise (verb), lose / loose, quiet / quite, site / sight / cite.
Answer style: give the answer first, then a very short explanation or example sentence.`,
      sections: [
        sec('Synonyms and antonyms', 'Synonyms and antonyms of common words', 'g10c9-a', [
          'Write a synonym of: courageous',
          'Write a synonym of: enormous',
          'Write a synonym of: commence',
          'Write an antonym of: generous',
          'Write an antonym of: victory',
          'Write an antonym of: ancient'
        ]),
        sec('One-word substitutes, idioms and confused words', 'One-word substitutes, meanings of idioms and phrases, and words often confused', 'g10c9-o', [
          'Write one word for: a person who loves mankind',
          'Write one word for: a person who knows many languages',
          'Write one word for: that which cannot be read',
          'Write the meaning of the idiom and use it in a sentence: a blessing in disguise',
          'Write the meaning of the idiom and use it in a sentence: once in a blue moon',
          'Write the meaning of the idiom and use it in a sentence: burn the midnight oil',
          'Choose the correct word: The (principal / principle) of our school is very strict.',
          'Choose the correct word: Bad food can (affect / effect) your health.'
        ])
      ]
    },
    {
      no: 10, title: 'Sentence Correction', kind: 'Grammar',
      context: `Chapter 10 "Sentence Correction" (Class 10 English Grammar, SEBA). Notes for the AI:
- Common errors to check: subject-verb agreement (The list of items are -> is), wrong tense, wrong or missing article, wrong preposition, wrong pronoun case (between you and I -> me), wrong modal or modal + V2 (can went -> can go), double negatives, misplaced words, wrong degree of comparison (more better -> better), uncountable nouns used in plural (informations, furnitures, advices, luggages, scenerys), wrong use of "since/for", wrong order in questions.
- Rules: each/every/either/neither + singular verb; "one of the" + plural noun + singular verb; "the number of" + singular verb, "a number of" + plural verb; "if" clause with past -> would in the main clause; after "no sooner" use "than", after "hardly/scarcely" use "when".
- Clauses: noun clause (that/what/whether), adjective clause (who/which/that), adverb clause (because, when, if, although).
Answer style: give the corrected sentence first, then name the error and the rule in one short line.`,
      sections: [
        sec('Correct the errors', 'Correcting errors in tense, subject-verb agreement, articles, prepositions, pronouns, modals and common usage', 'g10c10-e', [
          'Correct the sentence: The list of items are on the table.',
          'Correct the sentence: Each of the students have submitted the form.',
          'Correct the sentence: She is more taller than her sister.',
          'Correct the sentence: He gave me many informations about the college.',
          'Correct the sentence: I have been living here from 2018.',
          'Correct the sentence: He can swims very fast.',
          'Correct the sentence: Between you and I, this plan will not work.',
          'Correct the sentence: No sooner did he reach the station when the train left.',
          'Correct the sentence: One of my friend is a doctor.',
          'Correct the sentence: I did not see nobody in the room.'
        ]),
        sec('Identify the clause', 'Noun, adjective and adverb clauses: identifying the clause and its type in a sentence', 'g10c10-c', [
          'Identify the subordinate clause and its type: I know that he is honest.',
          'Identify the subordinate clause and its type: The boy who won the race is my cousin.',
          'Identify the subordinate clause and its type: We stayed at home because it was raining.',
          'Identify the subordinate clause and its type: Tell me what you want.'
        ])
      ]
    }
  ]
};
