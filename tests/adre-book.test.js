// The ADRE guide book: a static page, shown inside the app under Exam > Book (ADRE course only) and linked from the Govt exams menus.
const fs = require('fs'), path = require('path');
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m) } };
const root = path.join(__dirname, '..'), pub = f => fs.readFileSync(path.join(root, 'public', f), 'utf8');
const shelf = pub('adre-book.html'), idx = pub('index.html');
for (const [f, title] of [['adre-book-maths.html', 'Jonaki ADRE Maths Guide Book'], ['adre-book-gk.html', 'Jonaki ADRE General Knowledge Guide Book'], ['adre-book-complete.html', 'Jonaki ADRE Complete Guide Book'], ['police-si-book.html', 'Jonaki Police SI Guide Book'], ['adre-book-assamese.html', 'Jonaki ADRE Guide Book (Assamese)']]) {
  const b = pub(f);
  ok(b.includes('<title>' + title + '</title>') && !/rototype/.test(b), f + ': title and no "prototype" label');
  ok(!/https?:\/\//.test(b.replace(/https:\/\/jonakiai\.in/g, '').replace(/http:\/\/www\.w3\.org\/2000\/svg/g, '')), f + ': needs no outside file (works offline)');
  ok(b.includes('orbittutorial.') && b.includes('jonakiai.in'), f + ': old host redirects to jonakiai.in');
  ok(b.includes('href="/adre-book.html"'), f + ': link back to all books');
  ok(shelf.includes('href="/' + f + '"'), f + ': on the shelf page');
}
ok(!/<script(?![^>]*>if\(location)/.test(shelf) && /orbittutorial\./.test(shelf), 'shelf page has no script besides the old-host redirect');
ok(/\['daily','Daily challenge'\],\['book','Book'\]/.test(idx), 'Exam tabs list has Book');
ok(/COURSE&&COURSE\.org==='adre'/.test(idx) && /g0\.filter\(x=>x\[0\]!=='book'\|\|hasBook\(\)\)/.test(idx), 'Book tab only in the ADRE course');
ok(/VIEW==='book'\)body=hasBook\(\)\?/.test(idx) && idx.includes('src="/adre-book.html"'), 'Book view opens the book in a frame');
ok(/'daily','book'\]\)/.test(idx), 'Exam menu item stays marked while on Book');
ok((idx.match(/<a href="\/adre-book\.html">ADRE guide book<\/a>/g) || []).length === 2, 'landing Govt exams menu links the book (both headers)');
ok(fs.readFileSync(path.join(root, 'seo-theme.js'), 'utf8').includes("'/adre-book.html'"), 'content pages menu links the book');
console.log(pass + ' passed, ' + fail + ' failed'); if (fail) process.exit(1);
