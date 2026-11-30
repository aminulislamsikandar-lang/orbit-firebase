# Default language of the AI extras

The 3-dot menu under an AI answer (Mnemonic, Analogy, Explain like a kid, Key points, Common mistakes, Kahani, Example) is written in the student's **default language**, so nobody has to press Translate first:

| Course medium | Default language of the extras |
| --- | --- |
| Assamese | Assamese (Assamese script) |
| English (or no medium) | Hinglish (Hindi in Roman letters) |
| any other medium, or the student's own custom course | unchanged (the subject's own language) |

**Not changed on purpose:** the main AI answer, *Full marks answer* and *Practice MCQ* (they are written the way the exam wants them), and anything an admin shared or approved (it is shown as the admin wrote it). The student can still press Translate and pick any language.

**How it works** (`lang-core.js`, `/api/more` in `server.js`, the 3-dot menu in `public/index.html`)
- `/api/more` adds one language rule to the prompt and to the system text, puts the language in the cache key (an English copy is never served for a Hinglish request) and answers `{ text, lang }`.
- The app keeps the language with each extra. The first chip of the translate row is that language (for example *অসমীয়া*), the other chips are the remaining languages, "Sunao" reads it with the right voice, and translating an Assamese extra tells the server the source is Assamese.
- Extras saved on a device before this change have no language: the app drops them once, so the next tap makes them again in the default language (an admin-shared extra comes back free of charge).
- A later setting can send `{ lang: 'en' | 'hing' | 'as' | 'bn' }` to `/api/more` to override the default; the server already accepts it.
