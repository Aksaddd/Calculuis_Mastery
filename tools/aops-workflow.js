export const meta = {
  name: 'aops-reader',
  description: 'Transcribe Art of Problem Solving chapters from page images into the interactive Reader, then re-solve and check every answer',
  phases: [{ title: 'Write', detail: 'one writer per chapter, reading page images' }, { title: 'Verify', detail: 're-solve every answer, spot-check pages and figures' }],
}

const ROOT = '/home/user/eureka'
const PDF = ROOT + '/aops1/archive/files/The Art of Problem Solving Volume 1 - Lehoczky and Rusczyk.pdf'
const SCR = '/tmp/claude-0/s/259128776700/scratchpad/aops'

const SPEC = `You are transcribing *The Art of Problem Solving, Volume 1* (Lehoczky and Rusczyk) into an interactive web Reader for a class that owns the book.
Read ${ROOT}/tools/aops/STYLE.md and follow it exactly. Also read the comment block at the top of ${ROOT}/aops1/notes/assets/geo.js (the figure spec) and the header of ${ROOT}/aops1/notes/assets/exercise.js (the exercise block). Read ${ROOT}/aops1/notes/assets/plot.js's header only if you need a static graph.
Book PDF: "${PDF}" (PDF page = book page + 14).
Work page by page: render each page with \`pdftoppm -f N -l N -r 100 -png "<PDF>" ${SCR}/<key>/p\` (mkdir -p first) and Read the image; the text layer (\`pdftotext -f N -l N -layout "<PDF>" -\`) may help with prose but its math is wrong. Look at the margins for the eye, needle and bomb marks.
Be economical with tokens: render each page once, write each file once if you can, and do not re-read files you just wrote.
Edit only your own files under ${ROOT}/aops1/notes/; do not commit; do not touch toc.js.`

const WRITE_SCHEMA = {
  type: 'object',
  properties: {
    units: { type: 'array', items: { type: 'object', properties: { id: { type: 'string', description: 'path under aops1/notes without .md, e.g. ch01/01_integer_exponents' }, section: { type: 'string', description: 'e.g. "1.1 Integer Exponents" or "Problems to Solve"' }, title: { type: 'string', description: 'short sidebar title' } }, required: ['id', 'section', 'title'] } },
    counts: { type: 'object', properties: { examples: { type: 'number' }, exercises: { type: 'number' }, problems: { type: 'number' }, figures: { type: 'number' }, marks: { type: 'number' } }, required: ['examples', 'exercises', 'problems', 'figures', 'marks'] },
    notes: { type: 'string', description: 'brief: anything uncertain or skipped' },
  },
  required: ['units', 'counts', 'notes'],
}
const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    answers_checked: { type: 'number' },
    answers_fixed: { type: 'array', items: { type: 'string', description: 'label: old answer -> new answer, one line why' } },
    other_fixes: { type: 'array', items: { type: 'string' } },
    unsure: { type: 'array', items: { type: 'string' } },
  },
  required: ['answers_checked', 'answers_fixed', 'other_fixes', 'unsure'],
}

const results = await pipeline(args.jobs,
  job => agent(`${SPEC}

Assignment: ${job.title}. Book pages ${job.book[0]} to ${job.book[1]} (PDF ${job.book[0] + 14} to ${job.book[1] + 14}). Confirm on the images where your part starts and ends; transcribe exactly that, including the chapter's "Problems to Solve" if they fall in your pages.
Scratch key: ${job.key}.
${job.extra || ''}
When done, run \`cd ${ROOT} && node tools/aops/check.js ${job.dirs.join(' ')}\` and fix everything it reports.`, { label: 'write ' + job.key, phase: 'Write', schema: WRITE_SCHEMA }),
  (w, job) => agent(`Verify part of an interactive Reader for *The Art of Problem Solving, Volume 1*. Conventions: ${ROOT}/tools/aops/STYLE.md. Files: ${w.units.map(u => ROOT + '/aops1/notes/' + u.id + '.md').join(', ')}. Book pages ${job.book[0]} to ${job.book[1]} (PDF = book + 14; PDF "${PDF}"). Writer's note: ${w.notes || 'none'}.

1. Answers matter most: the book prints no answers, so the writer worked them out. For EVERY exercise and problem block (not examples), solve the question yourself from its prompt BEFORE looking at its answer line, then compare. Where they differ, decide carefully which is right (redo it a second way) and fix the answer, hints and solution. Make sure the kind fits (list for "find all", text for points and intervals, choice for lettered options) and that the solution's final value matches the answer.
2. Spot-check the transcription: render two pages that hold the most math (\`pdftoppm -f N -l N -r 100 -png "<PDF>" ${SCR}/${job.key}-v/p\`) and compare them with the files; fix wrong symbols, missing passages, missing margin marks.
3. Look at every geo figure spec: the points must make the book's picture, draggable points must keep the property the text is about, and the caption must say what to try. Fix any that do not.
4. Run \`cd ${ROOT} && node tools/aops/check.js ${job.dirs.join(' ')}\` until it reports 0 problems.
Do not rewrite text that is already right. Do not commit.`, { label: 'verify ' + job.key, phase: 'Verify', schema: VERIFY_SCHEMA })
    .then(v => ({ key: job.key, write: w, verify: v }), e => ({ key: job.key, write: w, verifyError: String(e) })),
)
return results
