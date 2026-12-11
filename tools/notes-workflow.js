export const meta = {
  name: 'stewart-notes-lean',
  description: 'Write Calculus Mastery notes for a batch of Stewart sections, token-lean (writer + script-driven coverage fix per section)',
  phases: [{ title: 'Write', detail: 'one writer per section' }, { title: 'Verify', detail: 'coverage script, then fix only what it flags' }],
}

const REPO = '/home/user/Calculuis_Mastery'
const PDF = REPO + '/Stewarts Calculus Series James James Stewart Stewart - Calculus_ Early Transcendentals 2007 Brooks Cole - libgenli.pdf'
const SCR = '/tmp/claude-0/s/259128776700/scratchpad/figs'

const SPEC = `Write study notes in ${REPO} for James Stewart, *Calculus: Early Transcendentals*, 6th ed.
Read ${REPO}/tools/NOTES_STYLE.md (the conventions; follow them exactly) and the comment block at the top of ${REPO}/assets/plot.js (the figure spec). Do not read other notes unless your assignment names one.

Sources (book PDF "${PDF}"; PDF page = book page + 28):
- Text: \`pdftotext -f <pdfFirst> -l <pdfLast> -layout "<PDF>" -\`. Math in the text layer is mangled; reconstruct it.
- Images, only for pages with figures, tables you cannot read, or math you cannot reconstruct: \`pdftoppm -f N -l N -r 60 -png "<PDF>" ${SCR}/<key>/p\` (mkdir first), then Read the PNG. Use -r 100 instead for a page whose graph you must read values from (grids in exercises), so plots match the book. Visuals matter as much as text: every figure gets a card, and a plot whenever drawable. Do not render pages twice.
- Be economical: read each page's text once, write each file once if you can, and avoid re-reading files you just wrote.

Content: every definition, theorem, example (full worked solution), note and figure in your range, in Stewart's order, with the commentary voice of the style guide; every exercise with Stewart's numbers, wording and badges. Hints for every [HINT] exercise go in your structured output (id = the unit id exactly, exercise = the number alone), not in hints.js. Edit nothing but your own files; do not commit.

Before finishing run \`cd ${REPO} && node tools/check-notes.js <prefix> --plots-only\` and \`node tools/coverage.js <firstBookPage> <lastBookPage> <prefix>\`, and fix what they report (coverage output is heuristic: a number from a neighbouring section is not yours).`

const WRITE_SCHEMA = {
  type: 'object',
  properties: {
    units: { type: 'array', items: { type: 'object', properties: { id: { type: 'string', description: 'path without .md' }, title: { type: 'string', description: 'short sidebar title' } }, required: ['id', 'title'] } },
    hints: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, exercise: { type: 'string' }, text: { type: 'string' } }, required: ['id', 'exercise', 'text'] } },
    notes: { type: 'string', description: 'brief: anything uncertain or skipped' },
  },
  required: ['units', 'hints', 'notes'],
}
const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    fixed: { type: 'array', items: { type: 'string' } },
    remaining: { type: 'array', items: { type: 'string' } },
    added_hints: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, exercise: { type: 'string' }, text: { type: 'string' } }, required: ['id', 'exercise', 'text'] } },
  },
  required: ['fixed', 'remaining', 'added_hints'],
}

const results = await pipeline(args.jobs,
  job => agent(`${SPEC}

Assignment: ${job.title}. Book pages ${job.book[0]}–${job.book[1]} (PDF ${job.book[0] + 28}–${job.book[1] + 28}); confirm where the section starts and ends and cover only it.
Files: ${job.files}
Prefix for the checks: ${job.prefix}. Scratch key: ${job.key}.
${job.extra || ''}`, { label: 'write ' + job.key, phase: 'Write', schema: WRITE_SCHEMA }),
  (w, job) => agent(`Check study notes against Stewart's *Calculus: Early Transcendentals* (6th ed.), cheaply.
Repo ${REPO}; book PDF "${PDF}" (PDF page = book page + 28). Section: ${job.title}, book pp. ${job.book[0]}–${job.book[1]}. Files: ${w.units.map(u => u.id + '.md').join(', ')}. Writer's note: ${w.notes || 'none'}.
1. Run \`cd ${REPO} && node tools/coverage.js ${job.book[0]} ${job.book[1]} ${job.prefix}\` and \`node tools/check-notes.js ${job.prefix} --plots-only\`.
2. For each reported gap that really belongs to this section (the script is heuristic), add the missing example, figure card (+ plot when drawable, spec at the top of ${REPO}/assets/plot.js) or exercise, reading only the pages needed (\`pdftotext -f A -l A -layout\`; a page image with \`pdftoppm -r 60\` into ${SCR}/${job.key}-v/ only when a figure or formula needs it). Conventions: ${REPO}/tools/NOTES_STYLE.md.
3. Spot-check one worked example's math against the text layer.
Do not otherwise rewrite the notes. If clean, change nothing and return empty lists. New [HINT] badges need a hint in added_hints.`, { label: 'verify ' + job.key, phase: 'Verify', schema: VERIFY_SCHEMA, effort: 'medium' })
    .then(v => ({ key: job.key, write: w, verify: v }), e => ({ key: job.key, write: w, verifyError: String(e) })),
)
return results
