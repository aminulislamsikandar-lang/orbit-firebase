Jonaki: admin "Chapter video add karo" (one-shot video for a whole chapter)
Built on orbit-firebase main 8dcd409. v2: Revision section (chapter 0) bhi chapter video le sakta hai; sw.js v132.

Files (copy over the repo, same paths): public/chmenu.js, public/qvideo.js, public/index.html, public/sw.js (v131),
tests/chapter-video-admin.test.js (new), tests/lang.test.js (cache version check now ">= 130").
No firestore.rules / server change needed (record has no qid; rules already allow that).

Use: Admin mode ON > chapter page > book button (next to EX) > "Is chapter ke liye" card > "Chapter video add karo".
Pick .mp4 / .html / .json, give a title, Upload. Students then see it in "Video lessons" and the card's Videos row.
Hatao button next to each chapter video removes it.
Deploy: git commit, push, then `firebase deploy --only hosting`.
