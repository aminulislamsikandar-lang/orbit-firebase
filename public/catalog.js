// Boards, schools, classes, and which course ids each class has. ONE copy, used by the app (browser: window.ORBIT_CATALOG) and by server.js (Node: require).
// To add content later: put the course id into content[org][class]. A course's medium comes from the course itself (`medium`, English when missing).
// A student's course lock = { org, cls, med }, for example { org: 'seba', cls: 10, med: 'Assamese' }.
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.ORBIT_CATALOG = make();
})(typeof self !== 'undefined' ? self : this, function () {
  const EXAM_CLASS = 19;   // exam courses (ADRE) have no school class: they use this one pseudo class, shown as 'Exam'
  const groups = [
    { t: 'Boards', items: [{ id: 'seba', name: 'SEBA', sub: 'Assam board' }, { id: 'cbse', name: 'CBSE', sub: 'Central board' }, { id: 'ncert', name: 'NCERT', sub: 'NCERT books' }, { id: 'ajb', name: 'AJB', sub: 'Assam Jatiya Bidyalay' }] },
    { t: 'Schools', items: [{ id: 'nashib', name: 'Nashib Ali Academy' }, { id: 'popular', name: 'Popular Academy' }, { id: 'halimon', name: 'Halimon Nessa Academy' }, { id: 'adarsha', name: 'Adarsha Jatiya Bidiyaloy' }] },
    { t: 'Ready-made courses', inCustom: true, items: [{ id: 'adre', name: 'ADRE', sub: 'Assam recruitment exam' }, { id: 'ssc', name: 'SSC CGL', sub: 'All-India recruitment exam' }, { id: 'chsl', name: 'SSC CHSL', sub: 'Tier-I practice' }] }
  ];
  const classes = { seba: [9, 10], cbse: [9, 10], ncert: [11, 12], ajb: [1, 2, 3, 4, 5, 6, 7, 8], nashib: [2, 6, 7, 8, 9, 10], popular: [6, 7, 8, 9, 10], halimon: [3, 6, 7, 8, 9, 10], adarsha: [3], adre: [EXAM_CLASS], ssc: [EXAM_CLASS], chsl: [EXAM_CLASS] };
  const content = {
    seba: { 10: [['c10-science', 'General Science'], ['c10-maths', 'Mathematics'], ['c10-social', 'Social Science'], ['c10-science-as', 'General Science'], ['c10-english', 'First Flight'], ['c10-english-as', 'First Flight'], ['c10-grammar', 'English Grammar'], ['c10-grammar-as', 'English Grammar'], ['c10-maths-en', 'Mathematics'], ['c10-arabic-as', 'Arabic'], ['c10-assamese', 'Assamese'], ['c10-advmaths-en', 'Advanced Maths']], 9: [['c9-science-as', 'General Science'], ['c9-maths-as', 'Mathematics'], ['c9-social-as', 'Social Science'], ['c9-english', 'English'], ['c9-english-as', 'English'], ['c9-grammar', 'English Grammar'], ['c9-grammar-as', 'English Grammar'], ['c9-assamese-as', 'Assamese'], ['c9-arabic-as', 'Arabic'], ['c9-science', 'General Science'], ['c9-maths', 'Mathematics'], ['c9-advmaths-en', 'Advanced Maths'], ['c9-advmaths-as', 'Advanced Maths'], ['c9-social', 'Social Science']] },
    nashib: { 2: [['c2-assamese', 'Assamese']], 6: [['c6-english', 'English'], ['c6-grammar', 'English Grammar'], ['c6-social', 'Social Science'], ['c6-science', 'General Science'], ['c6-hindi', 'Hindi'], ['c6-assamese', 'Assamese'], ['c6-arabic', 'Arabic'], ['c6-maths']], 7: [['c7-english'], ['c7-english-as', 'English'], ['c7-grammar-as', 'English Grammar'], ['c7-maths'], ['c7-maths-as'], ['c7-science'], ['c7-science-as'], ['c7-hindi'], ['c7-assamese-as', 'Assamese'], ['c7-social-as', 'Social Science']] },
    popular: { 7: [['c7-english'], ['c7-english-as', 'English'], ['c7-grammar-as', 'English Grammar'], ['c7-maths'], ['c7-maths-as'], ['c7-science'], ['c7-science-as'], ['c7-hindi'], ['c7-assamese-as', 'Assamese'], ['c7-social-as', 'Social Science']] },
    halimon: { 3: [['c3-social-as', 'Social Science']], 7: [['c7-english'], ['c7-english-as', 'English'], ['c7-grammar-as', 'English Grammar'], ['c7-maths'], ['c7-maths-as'], ['c7-science'], ['c7-science-as'], ['c7-hindi'], ['c7-assamese-as', 'Assamese'], ['c7-social-as', 'Social Science']], 8: [['c8-english'], ['c8-social-as', 'Social Science']] },
    adarsha: { 3: [['c3-computer', 'Computer']] },
    adre: { 19: [['adre-gk', 'General Knowledge'], ['adre-maths', 'Mathematics'], ['adre-reasoning', 'Reasoning'], ['adre-english', 'English Language'], ['adre-as-gk', 'General Knowledge'], ['adre-as-maths', 'Mathematics'], ['adre-as-reasoning', 'Reasoning'], ['adre-as-english', 'English Language'], ['adre-bn-gk', 'General Knowledge'], ['adre-bn-maths', 'Mathematics'], ['adre-bn-reasoning', 'Reasoning'], ['adre-bn-english', 'English Language']] },
    ssc: { 19: [['ssc-cgl-maths', 'Quantitative Aptitude'], ['ssc-cgl-reasoning', 'Reasoning'], ['ssc-cgl-gk', 'General Awareness']] },
    chsl: { 19: [['chsl-gi', 'General Intelligence'], ['chsl-ga', 'General Awareness'], ['chsl-qa', 'Quantitative Aptitude'], ['chsl-en', 'English Language']] },
    ncert: { 11: [['c11-chemistry', 'Chemistry'], ['c11-biology', 'Biology'], ['c11-physics', 'Physics'], ['c11-maths', 'Mathematics'], ['c11-polsci-as', 'Political Science'], ['c11-history-as', 'History'], ['c11-geography-as', 'Geography'], ['c11-geography-india-as', 'Indian Geography'], ['c11-logic-as', 'Logic and Philosophy'], ['c11-sociology-as', 'Sociology'], ['c11-society-as', 'Understanding Society']], 12: [['c12-chemistry', 'Chemistry'], ['c12-biology', 'Biology'], ['c12-english', 'English']] },
    ajb: { 7: [['c7-english-as', 'English'], ['c7-grammar-as', 'English Grammar'], ['c7-maths-as'], ['c7-science-as'], ['c7-hindi'], ['c7-assamese-as', 'Assamese'], ['c7-social-as', 'Social Science']], 8: [['c8-maths-ajb', 'Mathematics'], ['c8-science-ajb', 'General Science'], ['c8-social-ajb', 'Social Science']] }
  };
  const mediums = ['Assamese', 'English'];
  const orgMediums = { adre: ['English', 'Assamese', 'Bengali'], ssc: ['English'], chsl: ['English'] };   // exam courses also come in Bengali; school boards keep the two above
  const mediumsOf = org => orgMediums[org] || mediums;
  // Class numbers: 1-12 = school classes. 13-18 = college / university years (only for courses a student adds themselves).
  const MAX_CLASS = 18;
  const isCollege = n => Number.isInteger(n) && n >= 13 && n <= MAX_CLASS;
  const classLabel = n => (n === EXAM_CLASS ? 'Exam' : n >= 1 && n <= 12 ? 'Class ' + n : n >= 13 && n <= 16 ? 'College Year ' + (n - 12) : n === 17 ? "Master's Year 1" : n === 18 ? "Master's Year 2" : 'Class ' + n);
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const orgIds = () => groups.flatMap(g => g.items.map(o => o.id));
  const orgName = id => { const o = groups.flatMap(g => g.items).find(x => x.id === id); return o ? o.name : ''; };
  // A lock is valid only when the school/board, the class and the medium all exist in this catalog.
  // { own: true } = "my school or college is not in the list": the student adds their own course(s) with Add course instead of choosing from the catalog.
  const isOwn = l => !!l && l.own === true;
  const isKid = l => !!l && l.kid === true;   // { kid: true } = Kid mode: the account sees only the Bolo page (the phone's role, kid or parent, is kept on that phone)
  function validLock(l) {
    if (isOwn(l) || isKid(l)) return true;
    return !!l && typeof l.org === 'string' && orgIds().includes(l.org) && Number.isInteger(l.cls) && (classes[l.org] || []).includes(l.cls) && mediumsOf(l.org).includes(l.med);
  }
  // A course with `both: true` has the same textbook in both school mediums and is listed for both. Its own `medium` stays as it is (AI answer language).
  const inMedium = (c, med) => (c.medium || 'English') === med || (c.both === true && mediums.includes(med));
  // Course ids a student with this lock may use. `courses` = [{ id, medium }] (the real course list), because the medium is a property of each course.
  function idsFor(lock, courses) {
    if (!validLock(lock) || !has(content, lock.org)) return [];
    return (content[lock.org][lock.cls] || []).map(r => r[0]).filter(id => {
      const c = (courses || []).find(x => x.id === id);
      return !!c && inMedium(c, lock.med);
    });
  }
  const labelOf = l => isKid(l) ? 'Kid mode' : isOwn(l) ? 'Mere apne courses' : orgName(l.org) + ' · ' + classLabel(l.cls) + ' · ' + l.med + ' medium';
  return { groups, classes, content, inMedium, mediums, mediumsOf, EXAM_CLASS, MAX_CLASS, isCollege, classLabel, isOwn, isKid, orgIds, orgName, validLock, idsFor, labelOf };
});
