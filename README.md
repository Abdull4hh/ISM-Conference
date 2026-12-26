# ISM-Conference

Conference website of the Iraqi Society for Microbiology: https://ism-conf.org (static HTML on GitHub Pages).

| Path | What it is |
|---|---|
| `index.html` | Home page: the upcoming conference first, then the archive |
| `assets/conferences.js` | The list of conferences, the only file the home page reads |
| `first-international-conference/` | Every page of the First International Conference |
| `contact.html` | One contact page for all conferences |
| `about.html`, `themes.html`, ... at the root | Redirects from the old addresses, keep them |

## إضافة مؤتمر جديد

1. انسخ مجلد `first-international-conference` وسمّ النسخة باسم المؤتمر، مثل `second-international-conference`.
2. في صفحات المجلد الجديد غيّر `data-conference="first-international-conference"` إلى اسم المجلد الجديد، و`data-phase="ended"` إلى `data-phase="open"`، ثم عدّل النصوص بالعربية والإنكليزية وروابط التقديم وتاريخ العد التنازلي في `index.html`. احذف محتوى `papers.html` والصور إلى أن ينتهي المؤتمر.
3. في `assets/conferences.js` انسخ كتلة المؤتمر الأول وضعها في الأعلى، وغيّر `slug` إلى اسم المجلد، ثم التواريخ والعنوان والمكان. اترك `result` و`stats` و`links` فارغة: `result: null, stats: [], links: []`.

يظهر المؤتمر على الواجهة مباشرة.

## بعد انتهاء المؤتمر

الانتقال إلى الأرشيف تلقائي: بعد آخر يوم (`end`) ينزل المؤتمر إلى الأرشيف وتختفي أزرار التقديم من صفحاته. أضف بعدها البحوث في `papers.html`، والصور والأرقام في `index.html` داخل المجلد، و`result` و`stats` و`links` في `conferences.js`.

## Adding a conference (English)

1. Copy `first-international-conference/` and name the copy after the new conference.
2. In its pages set `data-conference` to the folder name and `data-phase` to `open`, then edit the Arabic and English text, the submission links and the countdown date in `index.html`. Clear the papers and photos until the event is over.
3. In `assets/conferences.js` copy the first block to the top, set `slug` to the folder name, and change the dates, title and venue. Use `result: null, stats: [], links: []` until it ends.

The site moves a conference to the archive by itself the day after `end`. Blocks marked `data-show="open"`, `"closed"` or `"ended"` appear only in that phase. Preview one with `?phase=open`, `?phase=closed` or `?phase=ended` after a conference page's address.
