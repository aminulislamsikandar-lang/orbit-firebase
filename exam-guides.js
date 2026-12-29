// Eligibility, syllabus and job roles shown on /exam-updates/<slug>/. Checked against official notices; add an exam only with its source links.
const S = 'http://slrcg3.sebaonline.org/uploads/';
const COMMON = ['Indian citizen with a registration number in an Employment Exchange in Assam.', 'Age 18 to 40 on 1 January 2023. Upper age relaxation: SC/ST 5 years, OBC/MOBC 3, ex-servicemen 2, PwBD 10.', 'No application fee.'];
module.exports = {
  'adre-grade-3': { checked: '2026-12-29', basis: 'ADRE advertisement of 30 October 2023. A new advertisement may change these rules.',
    sections: [
      ['Eligibility', COMMON.concat('Graduate level: Bachelor’s degree; most posts also need a computer certificate or diploma of at least 6 months. Some need stenography or Library Science.', 'HSSLC level: Class 12 pass; some posts need Science.', 'Driver: HSLC (Class 10) pass with a valid LMV driving licence.')],
      ['Syllabus (pattern notice of July 2024; counts are approximate)', ['Graduate level, 150 questions, 175 marks: Social Studies 30, General Knowledge 35, Reasoning 20, Maths 30, English 10, Reading Comprehension 25 (2 marks each).', 'HSSLC level, 150 marks: Social Studies 30, GK 30, Reasoning 20, English 35, Maths 35.', 'Driver, 150 marks: Social Studies 20, GK 30, Reasoning 20, English 30, Maths 30, Road Transport 20.', '3 hours. One quarter of the marks is cut for a wrong answer.', 'Shortlisted candidates then take a 25-mark skill test (computer, stenography or driving).']],
      ['Job roles', ['Office and computer posts for graduates, stenographer and library posts.', 'Posts for Class 12 pass candidates, including some that need Science or computer skills.', 'Driver posts.', 'The exact post names and departments are in the vacancy list of each recruitment.']]],
    links: [['Advertisement, 30 October 2023', S + 'Class_III_Advertisement_1.pdf'], ['Pattern notice, 15 July 2024', S + 'SLRC_ClassIII_150724_Notice_Written_Exam.pdf']] },
  'adre-grade-4': { checked: '2026-12-29', basis: 'ADRE Class IV advertisement of 27 October 2023. A new advertisement may change these rules.',
    sections: [
      ['Eligibility', COMMON.concat('Depending on the post: read up to Class 8, or HSLC (Class 10) pass, or HSLC with an ITI certificate (wireman, electrician, fitter, welder, machinist or electronics mechanic).', 'Candidates with a qualification higher than HSSLC (Class 12) cannot apply.')],
      ['Syllabus', ['The selection has a written test and an interview.', 'The advertisement does not list the subjects. Follow the scheme notice published by the Commission before the exam.']],
      ['Job roles', ['Peon, Chowkidar, Mali, Cook, Bearer, Multi-Tasking Staff (MTS), Library Attendant and similar posts.', 'ITI-level technical posts in the trades listed above.']]],
    links: [['Advertisement, 27 October 2023', 'https://assam.gov.in/sites/default/files/2023-10/slrciv%20adv%202023-24%20final%20copy.pdf']] },
  'assam-police-si': { checked: '2026-12-29', basis: 'SLPRB advertisement of 12 December 2025 for Sub-Inspector (Unarmed Branch), 48 posts. Its last date is over; a new advertisement may change these rules.',
    sections: [
      ['Eligibility', ['Graduate in Arts, Science, Commerce or an equal stream.', 'Age 20 to 26 on 1 January 2026. Upper age relaxation: SC/ST 5 years, OBC/MOBC 3.', 'Indian citizen, permanent resident of Assam, registered with an Assam Employment Exchange, able to speak Assamese or another State language.', 'No application fee.']],
      ['Syllabus and selection', ['Written test: 100 multiple-choice questions, 100 marks, half a mark cut for each wrong answer: logical reasoning, aptitude, English comprehension, history and culture of Assam and India, general knowledge.', 'Physical Efficiency Test (40 marks): men 1600 m race and long jump, women 800 m race and long jump.', 'Then medical examination and physical standard test, viva voce (5 marks) and NCC weightage (up to 5 marks).']],
      ['Job roles', ['Police officer at a police station or unit: takes up complaints, investigates cases and helps keep law and order.']]],
    links: [['SLPRB Assam website', 'https://slprbassam.in/']] }
};
