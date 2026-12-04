import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const contentDirectory = path.join(root, 'public', 'course-content')
const outputPath = path.join(root, 'src', 'learning', 'data', 'localizedCourseAssessments.js')

function parseQuestions(content, fileName) {
  const lines = content
    .replace(/\r/g, '')
    .split('\n')
    .map(line => line.replace(/\u00a0/g, ' ').trim())
    .filter(Boolean)

  const starts = []
  for (let questionNumber = 1; questionNumber <= 10; questionNumber += 1) {
    const afterPrevious = starts.length ? starts.at(-1) + 1 : 0
    const index = lines.findIndex(
      (line, lineIndex) => (
        lineIndex >= afterPrevious
        && line.length < 32
        && new RegExp(`(?:^|\\s)Q?${questionNumber}[.)]?$`, 'i').test(line)
      ),
    )
    if (index < 0) throw new Error(`${fileName}: could not find question ${questionNumber}`)
    starts.push(index)
  }

  return starts.map((start, questionIndex) => {
    const end = starts[questionIndex + 1] ?? lines.length
    const segment = lines.slice(start + 1, end)
    const answerLineIndex = segment.findLastIndex(line => /^[A-D]$/i.test(line))
    if (answerLineIndex < 0) throw new Error(`${fileName}: missing answer for question ${questionIndex + 1}`)

    const answer = segment[answerLineIndex].toUpperCase().charCodeAt(0) - 65
    const body = segment.slice(0, answerLineIndex).join(' ').replace(/\s+/g, ' ').trim()
    const markers = [...body.matchAll(/(?:\(([A-D])\)|([A-D])[\.\):])\s*/g)]
    // A few source documents contain a mislabeled option marker (for example,
    // B/B/C/D). Preserve the four options in their authored order; the answer
    // key is reconciled across the available language versions below.
    // Prefer markers that run A, B, C, D in order, so text inside an option
    // such as "(GeoMGNREGA)" is not read as a new option "A)".
    const inOrder = []
    for (const letter of ['A', 'B', 'C', 'D']) {
      const after = inOrder.at(-1)?.index ?? -1
      const next = markers.find(m => m.index > after && (m[1] ?? m[2]) === letter)
      if (next) inOrder.push(next)
    }
    const firstFour = inOrder.length === 4 ? inOrder : markers.slice(0, 4)

    if (firstFour.length !== 4) {
      throw new Error(`${fileName}: expected four options for question ${questionIndex + 1}`)
    }

    const question = body.slice(0, firstFour[0].index).trim()
    const options = firstFour.map((marker, optionIndex) => {
      const optionStart = marker.index + marker[0].length
      const optionEnd = firstFour[optionIndex + 1]?.index ?? body.length
      return body.slice(optionStart, optionEnd).trim()
    })

    if (!question || options.some(option => !option)) {
      throw new Error(`${fileName}: incomplete question ${questionIndex + 1}`)
    }

    return { answer, question, options }
  })
}

const files = fs.readdirSync(contentDirectory)
  .filter(fileName => /^[A-Z]\d{2}-(?:en|hi|gu|or|as|te)-about\.json$/.test(fileName))
  .sort()

const parsed = new Map()
for (const fileName of files) {
  const [, code, language] = fileName.match(/^([A-Z]\d{2})-([a-z]{2})-about\.json$/)
  const payload = JSON.parse(fs.readFileSync(path.join(contentDirectory, fileName), 'utf8'))
  if (payload.assessmentSource === false) continue
  const questions = parseQuestions(payload.content, fileName)
  if (!parsed.has(code)) parsed.set(code, new Map())
  parsed.get(code).set(language, questions)
}

const banks = {}
for (const [code, languages] of parsed) {
  banks[code] = Array.from({ length: 10 }, (_, questionIndex) => {
    const answers = [...languages.values()].map(questions => questions[questionIndex].answer)
    const answerCounts = answers.reduce((counts, answer) => {
      counts[answer] = (counts[answer] ?? 0) + 1
      return counts
    }, {})
    const answer = Number(Object.entries(answerCounts).sort((a, b) => b[1] - a[1])[0][0])
    const question = { answer }

    for (const [language, questions] of languages) {
      question[`q_${language}`] = questions[questionIndex].question
      question[`options_${language}`] = questions[questionIndex].options
    }
    return question
  })
}

const source = `// Generated from the embedded multilingual course-overview files.
// These source questions are used for both pre-tests and post-tests.
export const localizedCourseQuestionBanks = ${JSON.stringify(banks, null, 2)}
`

fs.writeFileSync(outputPath, source)
console.log(`Generated ${outputPath} from ${files.length} localized overview files.`)
