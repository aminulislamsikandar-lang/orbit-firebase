// Assam exams shown on /exam-updates/ (hub) and /exam-updates/<slug>/ (one page per exam). Built by build-seo.js.
// To add an exam: add a row below. Names and conducting bodies are shown to students, so keep them factual.
// Updates live in seo-content/exam-updates.json (an array, newest first or any order):
//   { "exam": "<slug>", "category": "Results|Admit card|Date sheet|Notification|Apply", "title": "…",
//     "keyDate": "Exam: 12 Feb" (optional), "sourceUrl": "https://official-site/…", "sourceName": "sebaonline.org", "publishedAt": "2027-01-17" }
// Rows without exam, title, an https sourceUrl or a known category are dropped. An exam page with no updates is noindex and not in the sitemap (thin pages hurt).
const CATEGORIES = ['Results', 'Admit card', 'Date sheet', 'Notification', 'Apply'];
const GROUPS = [
  { name: 'School boards', blurb: 'Board exam notices, routines, admit cards and results.', exams: [
    { slug: 'hslc-class-10', name: 'HSLC (Class 10)', body: 'ASSEB (SEBA)', note: 'Routine, admit card, results', desc: 'Latest HSLC (Class 10) notices from ASSEB (formerly SEBA): exam routine, admit card, results and other official announcements.' },
    { slug: 'hs-class-12', name: 'HS (Class 12)', body: 'ASSEB (AHSEC)', note: 'Routine, admit card, results', desc: 'Latest HS (Class 12) notices from ASSEB (formerly AHSEC): exam routine, admit card, results and other official announcements.' } ] },
  { name: 'Government jobs', blurb: 'Recruitment exams run by Assam departments and boards.', exams: [
    { slug: 'apsc-cce', name: 'APSC CCE', body: 'Assam Public Service Commission', note: 'Combined Competitive Exam', desc: 'Latest APSC Combined Competitive Examination (CCE) notices: notification, exam dates, admit card and results.' },
    { slug: 'apsc-other-posts', name: 'APSC other posts', body: 'Assam Public Service Commission', note: 'JAA, JDO, Forest Ranger and more', desc: 'Latest APSC recruitment notices for posts such as Junior Administrative Assistant, Junior Development Officer and Forest Ranger.' },
    { slug: 'adre-grade-3', name: 'ADRE Grade III', body: 'Assam Direct Recruitment', note: 'Notification, exam, results', desc: 'Latest Assam Direct Recruitment Examination (ADRE) Grade III notices: notification, exam dates, admit card and results.' },
    { slug: 'adre-grade-4', name: 'ADRE Grade IV', body: 'Assam Direct Recruitment', note: 'Notification, exam, results', desc: 'Latest Assam Direct Recruitment Examination (ADRE) Grade IV notices: notification, exam dates, admit card and results.' },
    { slug: 'assam-police-constable', name: 'Police Constable', body: 'SLPRB Assam', note: 'Unarmed and Armed Branch', desc: 'Latest SLPRB Assam Police Constable notices for the Unarmed and Armed Branch: notification, admit card and results.' },
    { slug: 'assam-police-si', name: 'Police SI', body: 'SLPRB Assam', note: 'Sub-Inspector recruitment', desc: 'Latest SLPRB Assam Police Sub-Inspector (SI) notices: notification, exam dates, admit card and results.' },
    { slug: 'forest-and-home-guard', name: 'Forest and Home Guard', body: 'APSC and BTC', note: 'Forest Guard, Forester, Home Guard', desc: 'Latest notices for Forest Guard, Forester and Home Guard recruitment in Assam.' },
    { slug: 'gauhati-high-court', name: 'Gauhati High Court', body: 'High Court recruitment', note: 'MTS and Computer Assistant', desc: 'Latest Gauhati High Court recruitment notices, including MTS and Computer Assistant posts.' },
    { slug: 'dme-assam', name: 'DME Assam', body: 'Directorate of Medical Education', note: 'Grade III technical and non-technical', desc: 'Latest Directorate of Medical Education (DME) Assam recruitment notices for Grade III technical and non-technical posts.' },
    { slug: 'btr-grade-3-4', name: 'BTR Grade III and IV', body: 'Bodoland Territorial Region', note: 'Notification, syllabus, results', desc: 'Latest Bodoland Territorial Region (BTR) Grade III and Grade IV recruitment notices.' },
    { slug: 'assam-cooperative-bank', name: 'Assam Cooperative Bank', body: 'Apex Bank recruitment', note: 'Notification and merit lists', desc: 'Latest Assam Cooperative Apex Bank recruitment notices and merit lists.' },
    { slug: 'dhs-assam', name: 'DHS Assam', body: 'Directorate of Health Services', note: 'Syllabus and previous papers', desc: 'Directorate of Health Services (DHS) Assam recruitment: notices, syllabus and previous year questions.' },
    { slug: 'anganwadi-assam', name: 'Anganwadi Worker and Helper', body: 'Women and Child Development, Assam', note: 'Local jobs', desc: 'Anganwadi Worker and Helper recruitment in Assam: notices, eligibility and syllabus.' } ] },
  { name: 'Teaching and entrance', blurb: 'Eligibility tests and admission exams.', exams: [
    { slug: 'assam-tet', name: 'Assam TET', body: 'Teacher Eligibility Test', note: 'Eligibility for teaching posts', desc: 'Latest Assam Teacher Eligibility Test (TET) notices: notification, exam dates, admit card and results.' },
    { slug: 'assam-cee', name: 'Assam CEE', body: 'Assam Science and Technology University', note: 'B.Tech admission in Assam', desc: 'Latest Assam Combined Entrance Examination (CEE) notices from ASTU: application, exam dates, admit card and results for B.Tech admission in Assam.' },
    { slug: 'assam-pat', name: 'Polytechnic (PAT)', body: 'Directorate of Technical Education, Assam', note: 'Polytechnic diploma admission', desc: 'Latest Assam Polytechnic Admission Test (PAT) notices for diploma admission: application, exam date, admit card and results.' },
    { slug: 'assam-iti', name: 'ITI Admission', body: 'Industrial Training Institutes, Assam', note: 'ITI trade admission', desc: 'Latest Assam ITI admission notices: application, merit list, seat allotment and counselling.' } ] },
  { name: 'Universities', blurb: 'Semester exams, routines and results.', exams: [
    { slug: 'gauhati-university', name: 'Gauhati University', body: 'Exam routine and results', note: 'Semester and annual exams', desc: 'Latest Gauhati University exam routines, notices and results.' },
    { slug: 'dibrugarh-university', name: 'Dibrugarh University', body: 'Exam routine and results', note: 'Semester and annual exams', desc: 'Latest Dibrugarh University exam routines, notices and results.' } ] }
];
module.exports = { CATEGORIES, GROUPS };
