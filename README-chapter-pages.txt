Chapter pages (1203a): book button -> Videos / Practice / Test each open their own page (NAV.page chvideos / chpractice / chtest).
- Videos page: admin "Chapter video add karo" + Hatao at the top (public/chmenu.js videosAdminHTML), video list below.
- Practice page: sticky bar with "AI se sawaal banao" (BYOAK only, /api/practice, practice-core.js), one MCQ at a time, History in localStorage orbit.chprac.<uid> (last 50 per chapter), Chapter quiz card below.
- Test page: start card, then the timed test and result (public/chmenu.js testPageHTML).
- sw.js cache v133. Tests: node tests/practice.test.js, tests/chmenu-dom.test.js
