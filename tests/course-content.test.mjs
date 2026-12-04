import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { coursePodcasts, programmeContent, resourcesForCourse } from '../src/learning/data/courseContent.js'
import { courses } from '../src/learning/data/courses.js'
import { additionalCourseQuestionBanks } from '../src/learning/data/additionalCourseAssessments.js'

const sources = new Set(courses.map(course => course.contentSource))
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const scripts = {
  hi: /[\u0900-\u097F]/,
  gu: /[\u0A80-\u0AFF]/,
  or: /[\u0B00-\u0B7F]/,
  as: /[\u0980-\u09FF]/,
  te: /[\u0C00-\u0C7F]/,
}

test('every mapped document has matching local content in the correct language', () => {
  for (const [courseCode, languages] of Object.entries(programmeContent)) {
    for (const [language, files] of Object.entries(languages)) {
      if (files.remoteOnly) continue
      for (const kind of ['about', 'slm']) {
        if (!files[kind]) continue
        const filePath = path.join(root, 'public', 'course-content', `${courseCode}-${language}-${kind}.json`)
        assert.equal(fs.existsSync(filePath), true, `Missing ${filePath}`)
        const payload = JSON.parse(fs.readFileSync(filePath, 'utf8'))
        assert.equal(payload.sourceId, files[kind], `Wrong source mapping for ${filePath}`)
        assert.ok(payload.content.length > 100, `Incomplete content in ${filePath}`)
        if (language !== 'en') assert.match(payload.content, scripts[language], `Wrong language content in ${filePath}`)
      }
    }
  }
})

test('course detail does not fall back to Hindi resources', () => {
  const source = fs.readFileSync(path.join(root, 'src', 'learning', 'pages', 'CourseDetail.jsx'), 'utf8')
  assert.doesNotMatch(source, /resourcesByLanguage\?\.hi|resourcesByLanguage\.hi/)
  assert.doesNotMatch(source, /Open the document from Drive/, 'Drive documents should render inline instead of showing a placeholder')
})

test('every course uses the standard 30-minute video and additional-reading structure', () => {
  for (const course of courses) {
    assert.equal(course.durationMinutes, 30, `${course.code} must be labelled as a 30-minute course`)
    assert.deepEqual(course.modules.map(module => module.type), ['video', 'reading'], `${course.code} has the wrong learning sequence`)
    assert.deepEqual(course.modules.map(module => module.durationMin), [20, 10], `${course.code} learning time must total 30 minutes`)
  }
})

test('every delivered YouTube link uses its embed', () => {
  // Mirrors the delivered video sheet, row by row.
  const expected = {
    'M01-gu': 'hSr0-MByWIw',
    'M01-as': '-Vt1Y-PTFZ4',
    'M01-or': 'CRUQzxC0eQ4',
    'M01-te': 'GKBOqacSbpk',
    'M01-hi': 'UiliT1_l_GQ',
    'M02-gu': '5deswHntAc8',
    'M02-as': 'fLeQ784PjwE',
    'M02-or': 'C9PoWN7txG0',
    'M02-te': 'bP-e6Slj84c',
    'M02-hi': 'DQJuKTcFsDM',
    'M03-gu': 'NSfLTXz1suY',
    'M03-as': 'G3qdIdb8bI0',
    'M03-or': 'KttQXYvxe30',
    'M03-te': '3DCidQN_-Kw',
    'M03-hi': '-eX55PmIkL0',
    'M04-gu': 'Fr2KUpK6dGE',
    'M04-as': 's6WOn7HVoQQ',
    'M04-or': 'JT_jOrNYvWE',
    'M04-te': 'q9PymbPI0V8',
    'M05-gu': 'aQcjRa5gLwg',
    'M05-as': '2UzZd-4SGgY',
    'M05-or': 'eLIlwFhnS5c',
    'M05-te': 'gnYmRGKp6Vg',
    'M05-hi': 'FtitS9awApc',
    'M06-gu': 'hQrGc1iQECA',
    'M06-as': 'irWJtWJMMzI',
    'M06-or': 'kJgn1Z-pKaU',
    'M06-te': 'Dwm1fOIAGqE',
    'M06-hi': 'v5FedCjj_GA',
    'M07-gu': 'a7voimS20j8',
    'M07-as': 'q1GK-phsvPo',
    'M07-or': 'GPT9iRglup0',
    'M07-te': 'j5VZXuD3BgQ',
    'M07-hi': 'FVVhRh6Y4pg',
    'M08-gu': 'wayF-BlNbcI',
    'M08-as': 'YhDEtjFsKHQ',
    'M08-or': '2CSBOvTdeI4',
    'M08-te': 'dfGqNGXlJns',
    'M08-hi': '7dZrEmbWd3A',
    'M09-gu': 'LC2Yk6uq0M0',
    'M09-as': 'PvtSmjDc2uE',
    'M09-or': 'Ub5rdTRlr4s',
    'M09-te': 'UQ4G-zRoWcY',
    'M09-hi': 'zi_xIku6fXw',
    'M10-gu': 'ar1yvfD8BdU',
    'M10-as': 'iinJSMhU570',
    'M10-or': 'xtKotkQxOqw',
    'M10-te': 'uRomyr19S7M',
    'M10-hi': 'sIYFwTe-l4Y',
    'M11-gu': 'QXEidUdaew4',
    'M11-as': 'Jc4ovPpr-Iw',
    'M11-or': 'bFkAWY1DG-U',
    'M11-te': 'KRlQ2gznboM',
    'M11-hi': 'LiDnQwbE2ZU',
    'M12-gu': 'bRqzkzoZL-Q',
    'M12-as': 'bn6ijhuLk9s',
    'M12-or': 'UFsYrfpoO0U',
    'M12-te': 'cre6jNFosoM',
    'M13-gu': 'KSEVz6B6DOA',
    'M13-as': 'MASG-nALoHQ',
    'M13-or': 'Iti7b0FSKpU',
    'M13-te': 'EmJMX8Pou0A',
    'M13-hi': 'UV8nySwsmbA',
    'M14-gu': 'nr0iJVnNFiE',
    'M14-as': 'MCCER2haSko',
    'M14-or': 'RHVT2HotLiA',
    'M14-te': 'fmlpMM8Gfp8',
    'M14-hi': 'cbdZd6S26mE',
    'E01-gu': 'u5d9BoeFq_I',
    'E01-or': 'th3U_Mj4G1o',
    'E01-te': '1XTmUEy0G74',
    'E01-hi': 'PiUk7pFu3xo',
    'E01-en': 'EhG8jyKrqBc',
    'E02-gu': 'eqMmr5fFJ5Q',
    'E02-or': 'ZWCVtofGHHs',
    'E02-te': '9hixQp1-NWs',
    'E02-hi': 'nJbsUHd_xOg',
    'E02-en': 'ORZ0ig9bpIY',
    'E03-gu': '6Cw44b9jYMY',
    'E03-or': '2t_UE2w1W08',
    'E03-te': 'ckiLWoCM0ro',
    'E03-hi': 'ayn9tOcTQVw',
    'E03-en': 'N8IZb56q3NQ',
    'E04-gu': '2k6-c87nyno',
    'E04-or': 'UmUZGjKewPY',
    'E04-te': 'roMyaG5i5Js',
    'E04-hi': 'ruGt25KQLmQ',
    'E04-en': 'PXLDImaniIs',
    'E05-gu': 'L1cehQlhZXs',
    'E05-or': 'nOB3zdCOh_4',
    'E05-te': 'nvbWhGm7vps',
    'E05-hi': 'Zy7GredzRXc',
    'E05-en': '9QWpnCYVrt0',
    'E06-gu': 'YuLDCx-t748',
    'E06-or': '5ks7G2RjbMY',
    'E06-te': 'NVgAJJpkRZI',
    'E06-hi': 'oV0_bhQ-Q4A',
    'E06-en': 'wEOPmA0-hpg',
    'E07-gu': '_-2c5LmDrCs',
    'E07-or': 'brXAmzcD6pI',
    'E07-te': 'zCWDWnKNyxk',
    'E07-hi': 'BQJoIoYM9WM',
    'E07-en': '74gk8QNasRg',
    'E08-gu': 'kAETu7i7BGo',
    'E08-or': 'bpAslZi62K8',
    'E08-te': 'leKdSwlosjE',
    'E08-hi': '-qaHYD3JdlY',
    'E08-en': 'DhsPwN4ptcA',
    'E09-gu': 'iKtgU-DXzGc',
    'E09-or': 'gFNZFsvAFbY',
    'E09-te': '8qHYKiihMDA',
    'E09-hi': 'rf7ykGqhAi8',
    'E09-en': '23-J9p7sXMA',
    'E10-gu': '_rgKkDLvr5Y',
    'E10-or': 'UGWfPhi5LBo',
    'E10-te': 'v8V0pAnXcX8',
    'E10-hi': 'XoQsNiw6628',
    'E10-en': 'SdbLigX-K-g',
    'E11-gu': '1irEwz1JJOM',
    'E11-or': 'W6cGojPq_pI',
    'E11-te': 'OyyEvDubYkA',
    'E11-hi': 'dJzYrMC5mPw',
    'E11-en': 'tpdwiOpN_gM',
    'E12-gu': 'PId-ol3lNGM',
    'E12-or': 'pNlvJuaCYWU',
    'E12-te': 'rRg_dk0R-Ac',
    'E12-hi': '9jGM0vk3inw',
    'E12-en': 'bMumzlaDCpc',
    'E13-gu': '7gVrdBsRpZM',
    'E13-or': 'muuchanh5Tw',
    'E13-te': 'fr1wO1vnVC8',
    'E13-hi': '6nD4Z4bJQpE',
    'E13-en': 's2hIzsnBtz4',
    'E14-gu': '4PuKIh45XuE',
    'E14-or': 'GayHVviVBNc',
    'E14-te': 'd4ZSnhJNPTU',
    'E14-hi': 'jX4uJ_KvXNE',
    'E14-en': 'dZnmsa_ZcvA',
    'E15-gu': 'Vzdp88Glwbk',
    'E15-or': 'oeir8kUuslc',
    'E15-te': 'OkRstb814rc',
    'E15-hi': 'y0WDjIaaeHE',
    'E15-en': '8rfWeOa5gCE',
    'E16-gu': '1HQI8FW81Mg',
    'E16-or': 'fJ7ZwZ3JiW0',
    'E16-te': 'qPgQFOrJKcs',
    'E16-hi': 't2L-dDDE1cQ',
    'E16-en': '2x0ATI631hI',
    'E17-gu': 'vARoxSUZrS8',
    'E17-or': 'QDRng-0g6AE',
    'E17-te': '6JcKHiBRtQQ',
    'E17-hi': 'bIB9GncLSUk',
    'E17-en': '8KMt59OyPRI',
    'E18-gu': '3rl9yapunFQ',
    'E18-or': 'N5embFqLR9w',
    'E18-te': '-lfc7hd_VBQ',
    'E18-hi': 'jKID5-6ZOv8',
    'E18-en': 'uEwOmuwUWqg',
    'E19-gu': 'V_kYeKyPyf8',
    'E19-or': 'dU16b0TYTSI',
    'E19-te': 'RurX2Aq1fCU',
    'E19-hi': 'uMOPBkK1Ol8',
    'E19-en': 'xDjAyTFosbc',
    'E20-gu': 'b-tPjVXaCYE',
    'E20-or': 'DUq4VVz2Zxk',
    'E20-te': 'aDnqKwLUHcQ',
    'E20-hi': 'o5N2CWEcDrI',
    'E20-en': 'A-TeaSq-Ung',
    'E21-gu': 'KdjC_MYmtSQ',
    'E21-or': 'tQEDI5TCFcQ',
    'E21-te': 'Si8h_WmgQtk',
    'E21-hi': 'aEjDz_DjaKs',
    'E21-en': 'AvTEWA4Qqhc',
    'E22-gu': 'g_37-kFBedU',
    'E22-or': 'B9SNh58_QJA',
    'E22-te': 'Nb9AAiT52LU',
    'E22-hi': 'D_IFPOm_i60',
    'E22-en': 'iY2mSKbRjqQ',
    'E23-gu': 'HUGXbDNU4Mg',
    'E23-or': 'fj5FeGTc3gA',
    'E23-te': 'a44k4uTQV7E',
    'E23-hi': '8KG4PsNU6A8',
    'E23-en': 'maFEjPeRXaU',
    'E24-gu': 'XkCjjJJC3nc',
    'E24-or': 'XmJPasDDltY',
    'E24-te': 'jv9Jt59QIuE',
    'E24-hi': '-XMJtmqVk2Q',
    'E24-en': '88lXk6jhJ5U',
    'E25-gu': 'YSOxLAF-VWI',
    'E25-or': 'hY7MA1AjqG8',
    'E25-te': 'SK8eM6HpwXg',
    'E25-hi': 'h-bxpX31b6U',
    'E25-en': 'YIuYXbuPOcc',
    'E26-gu': 'Ile5__88Enc',
    'E26-or': 'Fw657-kP6bQ',
    'E26-te': 'giHv4zZ27jg',
    'E26-hi': 'DszrkpHtQZA',
    'E26-en': 'KcTup4EKSPU',
  }

  for (const [packageKey, videoId] of Object.entries(expected)) {
    const [courseCode, language] = packageKey.split('-')
    if (!sources.has(courseCode)) continue
    const video = resourcesForCourse(courseCode, language).find(resource => resource.kind === 'video')
    assert.equal(video?.href, `https://youtu.be/${videoId}`, `${packageKey} has the wrong YouTube link`)
    assert.equal(video?.viewerHref, `https://www.youtube.com/embed/${videoId}`, `${packageKey} has the wrong YouTube embed`)
  }
})

test('every course uses the same ten questions in its pre-test and post-test', () => {
  for (const course of courses) {
    assert.equal(course.preTest.questions.length, 10, `${course.code} pre-test must contain ten questions`)
    assert.equal(course.postTest.questions.length, 10, `${course.code} post-test must contain ten questions`)
    assert.deepEqual(
      course.postTest.questions,
      course.preTest.questions,
      `${course.code} pre-test and post-test must use the identical question bank`,
    )
  }
})

test('course detail presents the required seven-step flow in order', () => {
  const source = fs.readFileSync(path.join(root, 'src', 'learning', 'pages', 'CourseDetail.jsx'), 'utf8')
  const labels = ['Objective', 'Competency', 'Pre-test', 'Video', 'Post-test', 'Additional reading', 'Certificate']
  const positions = labels.map((label, index) => source.toLowerCase().indexOf(`/* ${index + 1}. ${label.toLowerCase()} */`))
  positions.forEach((position, index) => assert.ok(position >= 0, `Missing flow step: ${labels[index]}`))
  for (let index = 1; index < positions.length; index += 1) {
    assert.ok(positions[index] > positions[index - 1], `${labels[index]} must appear after ${labels[index - 1]}`)
  }
})

test('course detail includes a dedicated About the Course section before the learning steps', () => {
  const source = fs.readFileSync(path.join(root, 'src', 'learning', 'pages', 'CourseDetail.jsx'), 'utf8')
  const aboutPosition = source.indexOf('{/* About the course */}')
  const objectivePosition = source.indexOf('{/* 1. Objective */}')

  assert.ok(aboutPosition >= 0, 'Missing the dedicated About the Course section')
  assert.ok(aboutPosition < objectivePosition, 'About the Course must appear before Objective')
  assert.match(source, /aria-labelledby="about-course-heading"/)
  assert.match(source, /getUIText\('about_course', language\)/)
  assert.match(source, /getTranslated\(course, 'description', language\)/)
})

test('the catalogue holds 21 leadership and management courses with no Panchayat topics', () => {
  assert.equal(courses.length, 21)
  assert.equal(courses.filter(course => course.category === 'mandatory').length, 8)
  assert.equal(courses.filter(course => course.category === 'elective').length, 13)
  assert.equal(sources.size, 21, 'each course must use its own delivered content')
  for (const course of courses) {
    const text = [course.title_en, course.title_hi, course.description_en, course.functionalArea].join(' ')
    assert.doesNotMatch(text, /panchayat|gram sabha|sarpanch|gpdp|pesa|पंचायत|ग्राम/i, `${course.code} still names a Panchayat topic`)
  }
})

test('every course uses a local, text-free course-card image', () => {
  for (const course of courses) {
    assert.match(course.thumbnail ?? '', /^\/course-assets\/.+\.webp$/, `${course.code} must use a local WebP course card`)
    assert.equal(fs.existsSync(path.join(root, 'public', course.thumbnail)), true, `Missing local course card for ${course.code}`)
  }
})

test('every course surfaces an overview and a video in at least one language', () => {
  for (const course of courses) {
    const kinds = Object.values(course.resourcesByLanguage).flat().map(resource => resource.kind)
    assert.ok(kinds.includes('doc'), `${course.code} has no overview`)
    assert.ok(kinds.includes('video') || kinds.includes('audio'), `${course.code} has no video or podcast`)
  }
})

test('every podcast a course links to is bundled with the site', () => {
  for (const course of courses) {
    for (const resources of Object.values(course.resourcesByLanguage)) {
      for (const podcast of resources.filter(resource => resource.kind === 'audio')) {
        assert.ok(fs.existsSync(path.join(root, 'public', podcast.href)), `${course.code} podcast missing: ${podcast.href}`)
      }
    }
  }
  for (const code of Object.keys(coursePodcasts)) assert.ok(sources.has(code), `${code} podcasts belong to a removed course`)
})

test('every course uses delivered pre/post-test questions with readable English', () => {
  for (const course of courses) {
    assert.ok(additionalCourseQuestionBanks[course.contentSource], `${course.code} has no delivered question bank`)
    assert.equal(course.preTest.questions.length, 10, `${course.code} pre-test`)
    for (const [index, question] of course.preTest.questions.entries()) {
      assert.ok(question.q_en && !/[ऀ-෿]/.test(question.q_en), `${course.code} Q${index + 1} needs English text`)
      assert.equal(question.options_en?.length, 4, `${course.code} Q${index + 1} needs four English options`)
    }
  }
})

test('English course text speaks to community leaders, not Panchayats', () => {
  const pattern = /panchayat|sarpanch|gram sabha|gpdp/i
  for (const course of courses) {
    for (const question of course.preTest.questions) {
      assert.doesNotMatch([question.q_en, ...question.options_en].join(' '), pattern, `${course.code}: ${question.q_en}`)
    }
  }
  for (const file of fs.readdirSync(path.join(root, 'public', 'course-content')).filter(name => name.includes('-en-'))) {
    const payload = fs.readFileSync(path.join(root, 'public', 'course-content', file), 'utf8')
    assert.doesNotMatch(payload, pattern, `${file} still mentions Panchayats`)
  }
})

test('podcasts are surfaced and local AI cards take priority over Drive language thumbnails', () => {
  const detailSource = fs.readFileSync(path.join(root, 'src', 'learning', 'pages', 'CourseDetail.jsx'), 'utf8')
  const coursesSource = fs.readFileSync(path.join(root, 'src', 'learning', 'pages', 'Courses.jsx'), 'utf8')
  assert.match(detailSource, /resource\.role === 'reading' \|\| resource\.kind === 'audio'/)
  assert.match(coursesSource, /course\.thumbnail \?\? course\.thumbnailsByLanguage\?\.\[language\]/)
})

test('every delivered language renders native objectives and language-matched assessments', () => {
  for (const course of courses) {
    const code = course.contentSource
    for (const language of Object.keys(programmeContent[code] ?? {})) {
      const overview = resourcesForCourse(code, language).find(resource => resource.role === 'overview')
      if (!overview?.contentHref) continue
      const payload = JSON.parse(fs.readFileSync(path.join(root, 'public', overview.contentHref), 'utf8'))
      assert.ok(payload.objectives?.length, `${code}/${language} has no objectives`)
      if (language !== 'en') assert.match(payload.objectives.join(' '), scripts[language], `${code}/${language} objectives use the wrong language`)
      for (const question of additionalCourseQuestionBanks[code]) {
        assert.ok(question[`q_${language}`], `${code}/${language} is missing a localized question`)
        assert.equal(question[`options_${language}`]?.length, 4, `${code}/${language} must provide four localized options`)
      }
    }
  }
})

test('Additional Reading is never empty: it falls back to another language like the video does', () => {
  const detailSource = fs.readFileSync(path.join(root, 'src', 'learning', 'pages', 'CourseDetail.jsx'), 'utf8')
  assert.match(detailSource, /const readingLanguage = \[language, 'hi', 'gu', 'or', 'te', 'as', 'en'\]/)
  assert.match(detailSource, /getUIText\('no_additional_reading', language\)/)
  const isReading = resource => resource.role === 'reading' || resource.kind === 'audio'
  for (const course of courses) {
    const hasReading = Object.values(course.resourcesByLanguage).some(resources => resources.some(isReading))
    assert.ok(hasReading, `${course.code} has no podcast or reading in any language`)
  }
})
