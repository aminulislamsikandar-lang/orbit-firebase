// scripts/export-quizzes.js - copies the APPROVED chapter quizzes from Firestore into seo-content/quizzes/ so build-seo.js can print them
// (with answers) as plain HTML on the chapter pages. Pending quizzes are never exported. Run it on your PC, then commit the files:
//   $env:FIREBASE_PROJECT_ID="<your project id>"; $env:FIREBASE_SERVICE_ACCOUNT=(Get-Content key.json -Raw); node scripts/export-quizzes.js
// (the same service account variable the server uses on Render; the key file must never be committed)
const fs = require('fs'), path = require('path');
const admin = require('firebase-admin');
const LIMITS = require('../limits-core'), QC = require('../seo-quiz-core');

(async () => {
  const sa = LIMITS.parseServiceAccount(process.env.FIREBASE_SERVICE_ACCOUNT);
  if (!sa) { console.error('FIREBASE_SERVICE_ACCOUNT is missing or not valid JSON/base64.'); process.exit(1); }
  admin.initializeApp({ projectId: process.env.FIREBASE_PROJECT_ID || sa.project_id, credential: admin.credential.cert(sa) });
  const snap = await admin.firestore().collection('quizzes').where('status', '==', 'approved').get();
  const files = QC.groupDocs(snap.docs.map(d => d.data()));
  const dir = path.join(__dirname, '..', 'seo-content', 'quizzes');
  fs.mkdirSync(dir, { recursive: true });
  let n = 0;
  for (const k of Object.keys(files).sort()) { fs.writeFileSync(path.join(dir, k + '.json'), JSON.stringify(files[k], null, 1) + '\n'); n += QC.count(files[k]); }
  console.log('approved quiz documents: ' + snap.size + ' -> ' + Object.keys(files).length + ' chapter files, ' + n + ' questions in seo-content/quizzes/');
  process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
