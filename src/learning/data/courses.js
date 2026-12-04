// The 21 courses of the Community Learning Resource, on leadership and
// management for community leaders: 8 foundation + 13 elective, each mapped
// to competencies.
//
// Every course follows the programme's standard 30-minute structure:
// Objective → Competency → Pre-Test → Video → Post-Test →
// Additional Reading → Certificate.
// Detailed content will be supplied by the programme team; the entries
// below carry the structure the platform renders.

import {
  resourcesForCourse,
  contentForCourse,
  resourceLanguagesForCourse,
  videoReferenceForCourse,
  thumbnailForCourseLanguage,
} from './courseContent.js'
import { additionalCourseQuestionBanks } from './additionalCourseAssessments.js'

const M = 'mandatory'
const E = 'elective'

const defs = [
  // [code, content source, title_en, title_hi, category, functional area, hours, competencies, description_en]
  // The content source is the delivered course whose videos, readings,
  // podcasts and tests this course uses.

  // ── Foundation courses ────────────────────────────────────────────
  ['F01', 'E02', 'Ethical Leadership and Building Trust', 'नैतिक नेतृत्व और लोगों का भरोसा', M, 'Leadership Foundations', 3, ['service_orientation', 'strategic_leadership'],
    'Lead with integrity and earn the lasting trust of the people you serve.'],
  ['F02', 'E05', 'Creating a Shared Vision for Your Community', 'अपने समुदाय के लिए साझा सपना बनाना', M, 'Vision & Strategy', 2, ['strategic_leadership', 'decision_making'],
    'Shape a long-term vision with your community and turn it into clear priorities.'],
  ['F03', 'E03', 'Leading Change in Your Community', 'अपने समुदाय में बदलाव का नेतृत्व', M, 'Change Leadership', 3, ['strategic_leadership', 'collaborative_leadership'],
    'Plan and lead change that people understand, support and keep going.'],
  ['F04', 'E06', 'Active Listening for Community Leaders', 'लोगों की बात ध्यान से सुनना', M, 'Communication', 2, ['communication', 'service_orientation'],
    'Listen so people feel heard, then act on what they tell you.'],
  ['F05', 'M14', 'Conflict Management and Community Resolution', 'झगड़े सुलझाना और मेल-जोल बनाना', M, 'Conflict & Mediation', 2, ['conflict_management', 'communication'],
    'Mediate disputes fairly and keep the community working together.'],
  ['F06', 'M06', 'Data-Based Decision Making', 'डेटा देखकर सही फैसले लें', M, 'Management Essentials', 3, ['decision_making', 'strategic_leadership'],
    'Use data and evidence to set priorities, make decisions and track progress.'],
  ['F07', 'E09', 'Community Mobilisation for Shared Goals', 'लोगों को साझा लक्ष्यों के लिए जोड़ना', M, 'Community Leadership', 3, ['communication', 'collaborative_leadership'],
    'Bring people together and build shared ownership of community goals.'],
  ['F08', 'E10', 'Stakeholder Engagement and Collaboration', 'सबको साथ लेकर काम करना', M, 'Partnerships', 3, ['collaborative_leadership', 'communication'],
    'Identify the people who matter to your work and engage them step by step.'],

  // ── Elective courses ──────────────────────────────────────────────
  ['S01', 'E01', 'Growth Mindset for Community Leaders', 'समुदाय के नेताओं के लिए सीखने का नज़रिया', E, 'Personal Leadership', 2, ['strategic_leadership', 'decision_making'],
    'Build a habit of learning that keeps you and your team improving.'],
  ['S02', 'E04', 'Personal Resilience and Well-being for Leaders', 'नेता के तौर पर खुद को संभालना', E, 'Personal Leadership', 2, ['strategic_leadership'],
    'Stay steady under pressure and look after your own well-being while you serve others.'],
  ['S03', 'E07', 'Influence Without Authority', 'बिना बड़े पद के भी प्रभाव डालें', E, 'Influence & Negotiation', 2, ['influencing_negotiation', 'collaborative_leadership'],
    'Win support from officials, partners and neighbours without formal power.'],
  ['S04', 'E08', 'Negotiation and Consensus Building', 'बातचीत और सहमति बनाना', E, 'Influence & Negotiation', 3, ['influencing_negotiation', 'conflict_management'],
    'Negotiate fairly and reach agreements that different groups can stand behind.'],
  ['S05', 'E11', 'Building Partnerships for Community Development', 'समुदाय के विकास के लिए साझेदारी', E, 'Partnerships', 3, ['collaborative_leadership', 'influencing_negotiation'],
    'Build partnerships with government, NGOs and businesses that deliver results.'],
  ['S06', 'E12', 'Youth Leadership and Civic Participation', 'युवा नेतृत्व और नागरिक भागीदारी', E, 'Community Leadership', 2, ['communication', 'collaborative_leadership'],
    'Bring young people in as leaders and active participants in community life.'],
  ['S07', 'E13', 'Understanding Community Needs and Aspirations', 'लोगों की ज़रूरतें और उम्मीदें समझना', E, 'Community Insight', 2, ['service_orientation', 'communication'],
    'Find out what people need and hope for, and plan around it.'],
  ['S08', 'E15', 'Handling Complaints and Feedback', 'शिकायतें और सुझाव कैसे संभालें', E, 'Service & Accountability', 2, ['grievance_redressal', 'service_orientation'],
    'Set up a fair, open way to receive complaints and resolve them.'],
  ['S09', 'E20', 'Record Keeping and Documentation', 'फाइलें और रिकॉर्ड ठीक से रखें', E, 'Management Essentials', 2, ['policy_implementation', 'decision_making'],
    'Keep clear records so decisions, money and work can be traced and trusted.'],
  ['S10', 'E21', 'Raising Resources for Community Work', 'सामुदायिक काम के लिए संसाधन जुटाना', E, 'Resources & Finance', 2, ['financial_management', 'influencing_negotiation'],
    'Raise money, materials and volunteer time from more than one source.'],
  ['S11', 'E22', 'Monitoring Projects and Community Assets', 'कामों और सामुदायिक संपत्ति की निगरानी', E, 'Project Management', 2, ['project_management', 'decision_making'],
    'Track work as it happens so projects finish well and assets last.'],
  ['S12', 'E24', 'Managing Community Assets for the Long Term', 'सामुदायिक संपत्ति की लंबे समय तक देखभाल', E, 'Project Management', 2, ['project_management', 'strategic_leadership'],
    'Look after shared assets so they keep serving people for years.'],
  ['S13', 'E26', 'AI and Digital Tools for Community Leaders', 'समुदाय के नेताओं के लिए AI और डिजिटल टूल्स', E, 'Digital Skills', 3, ['strategic_leadership', 'decision_making', 'policy_implementation'],
    'Use AI and simple digital tools to plan, communicate and track your work.'],
]

// Standard learning modules generated from the common course structure.
// Real multilingual content (videos, readings, podcasts) is plugged in per course
// by the programme team; the structure below is what the platform renders.
function buildModules(code, title) {
  return [
    {
      id: `${code}-m1`,
      title_en: 'Video',
      title_hi: 'वीडियो',
      title_gu: 'વિડિયો',
      title_or: 'ଭିଡିଓ',
      title_as: "ভিডিঅ'",
      title_te: 'వీడియో',
      type: 'video',
      durationMin: 20,
      summary_en: `Video lesson covering the essential concepts and practical application of "${title}".`,
      summary_hi: 'इस पाठ्यक्रम की मुख्य अवधारणाओं और उनके व्यावहारिक उपयोग को समझाने वाला वीडियो पाठ।',
      summary_gu: 'આ અભ્યાસક્રમના મુખ્ય ખ્યાલો અને તેમના વ્યવહારુ ઉપયોગને સમજાવતો વિડિયો પાઠ.',
      summary_or: 'ଏହି ପାଠ୍ୟକ୍ରମର ମୁଖ୍ୟ ଧାରଣା ଏବଂ ସେଗୁଡ଼ିକର ବ୍ୟବହାରିକ ପ୍ରୟୋଗ ବିଷୟରେ ଭିଡିଓ ପାଠ।',
      summary_as: "এই পাঠ্যক্ৰমৰ মূল ধাৰণা আৰু সেইবোৰৰ ব্যৱহাৰিক প্ৰয়োগ ব্যাখ্যা কৰা ভিডিঅ' পাঠ।",
      summary_te: 'ఈ కోర్సులోని ముఖ్య భావనలు మరియు వాటి ఆచరణాత్మక అనువర్తనాన్ని వివరించే వీడియో పాఠం.',
    },
    {
      id: `${code}-m2`,
      title_en: 'Additional Reading',
      title_hi: 'अतिरिक्त अध्ययन सामग्री',
      title_gu: 'વધારાનું વાંચન',
      title_or: 'ଅତିରିକ୍ତ ପଠନ ସାମଗ୍ରୀ',
      title_as: 'অতিৰিক্ত পঠন সামগ্ৰী',
      title_te: 'అదనపు పఠన సామగ్రి',
      type: 'reading',
      durationMin: 10,
      summary_en: 'Supporting self-learning material and reference content for deeper understanding.',
      summary_hi: 'बेहतर समझ के लिए सहायक स्व-अध्ययन और संदर्भ सामग्री।',
      summary_gu: 'વધુ સારી સમજ માટે સહાયક સ્વ-અભ્યાસ અને સંદર્ભ સામગ્રી.',
      summary_or: 'ଅଧିକ ଭଲ ବୁଝାମଣା ପାଇଁ ସହାୟକ ସ୍ୱ-ଅଧ୍ୟୟନ ଏବଂ ସନ୍ଦର୍ଭ ସାମଗ୍ରୀ।',
      summary_as: 'অধিক ভালদৰে বুজিবলৈ সহায়ক স্ব-শিক্ষণ আৰু প্ৰসংগ সামগ্ৰী।',
      summary_te: 'మరింత మెరుగైన అవగాహన కోసం సహాయక స్వీయ అభ్యాస మరియు సూచన సామగ్రి.',
    },
  ]
}

const courseOverrides = {
  F01: { thumbnail: '/course-assets/ethical-leadership-thumbnail.webp' },
  F02: { thumbnail: '/course-assets/shared-vision-thumbnail.webp' },
  F03: { thumbnail: '/course-assets/leading-change-thumbnail.webp' },
  F04: { thumbnail: '/course-assets/active-listening-thumbnail.webp' },
  F05: { thumbnail: '/course-assets/conflict-management-thumbnail.webp' },
  F06: { thumbnail: '/course-assets/data-based-decision-making-thumbnail.webp' },
  F07: { thumbnail: '/course-assets/community-mobilisation-thumbnail.webp' },
  F08: { thumbnail: '/course-assets/stakeholder-engagement-thumbnail.webp' },
  S01: { thumbnail: '/course-assets/growth-mindset-thumbnail.webp' },
  S02: { thumbnail: '/course-assets/personal-resilience-thumbnail.webp' },
  S03: { thumbnail: '/course-assets/influence-without-authority-thumbnail.webp' },
  S04: { thumbnail: '/course-assets/negotiation-consensus-thumbnail.webp' },
  S05: { thumbnail: '/course-assets/partnerships-thumbnail.webp' },
  S06: { thumbnail: '/course-assets/youth-leadership-thumbnail.webp' },
  S07: { thumbnail: '/course-assets/citizen-needs-aspirations-thumbnail.webp' },
  S08: { thumbnail: '/course-assets/grievance-redressal-thumbnail.webp' },
  S09: { thumbnail: '/course-assets/record-management-thumbnail.webp' },
  S10: { thumbnail: '/course-assets/resource-mobilisation-thumbnail.webp' },
  S11: { thumbnail: '/course-assets/monitoring-public-works-thumbnail.webp' },
  S12: { thumbnail: '/course-assets/asset-management-thumbnail.webp' },
  S13: { thumbnail: '/course-assets/ai-digital-governance-thumbnail.webp' },
}

// Pre- and post-tests intentionally use the same ten questions so the learner's
// score change measures learning against an identical baseline.
function buildGenericAssessmentQuestions(title) {
  return [
    {
      q_en: `Which of the following best describes the main purpose of "${title}"?`,
      options_en: [
        'Strengthening this area of community leadership for everyone\u2019s benefit',
        'Letting one person make every decision alone',
        'Handing all responsibility to outside officials',
        'Reducing people\u2019s say in local decisions',
      ],
      answer: 0,
    },
    {
      q_en: 'Who is responsible for putting this skill into practice in a community?',
      options_en: [
        'Only the government',
        'Leaders, volunteers and community members working together',
        'Private contractors',
        'No one \u2014 it happens on its own',
      ],
      answer: 1,
    },
    {
      q_en: 'What is the best first step when introducing this practice in your community?',
      options_en: [
        'Wait for instructions and take no action',
        'Make changes without telling anyone',
        'Understand the current situation and involve people in planning',
        'Hand the whole task to someone else',
      ],
      answer: 2,
    },
    {
      q_en: 'How should progress in this area be tracked?',
      options_en: [
        'It should not be tracked',
        'Only through informal conversations',
        'Once every five years',
        'With clear indicators, regular reviews and feedback from people',
      ],
      answer: 3,
    },
    {
      q_en: 'Which value is most central to this course\u2019s approach to leadership?',
      options_en: [
        'Openness and putting people first',
        'Keeping decisions secret',
        'Avoiding accountability',
        'Holding all power in one place',
      ],
      answer: 0,
    },
    {
      q_en: 'Why should community members be involved when this practice is put in place?',
      options_en: [
        'To build ownership and make sure decisions reflect real needs',
        'To pass every responsibility on to them',
        'To avoid keeping records',
        'To remove leaders from decisions',
      ],
      answer: 0,
    },
    {
      q_en: 'Which approach best supports inclusive leadership?',
      options_en: [
        'Consulting only the most influential people',
        'Making sure women, marginalised groups and others can take part',
        'Making every decision privately',
        'Avoiding discussion when opinions differ',
      ],
      answer: 1,
    },
    {
      q_en: 'What should a leader do when problems come up during implementation?',
      options_en: [
        'Stop the work permanently',
        'Hide the problems from people',
        'Review the evidence, consult others and adapt the plan',
        'Wait and hope it resolves itself',
      ],
      answer: 2,
    },
    {
      q_en: 'What is the most reliable way to show accountability?',
      options_en: [
        'Relying on spoken promises alone',
        'Keeping decisions confidential',
        'Never reviewing finished work',
        'Keeping records and reporting actions and results openly',
      ],
      answer: 3,
    },
    {
      q_en: 'What shows that learning from this course has been applied successfully?',
      options_en: [
        'The practice is used consistently and improves outcomes for people',
        'The course certificate is printed',
        'No one asks any questions',
        'All decisions are passed to a higher authority',
      ],
      answer: 0,
    },
  ]
}

// A question with no English text would render blank (no options to pick, so
// "Next Question" never enables). Fall back to the first delivered language.
function withEnglishFallback(question) {
  if (question.q_en && question.options_en?.length) return question
  const lang = ['hi', 'gu', 'or', 'as', 'te'].find(l => question[`q_${l}`] && question[`options_${l}`]?.length)
  if (!lang) return question
  return { ...question, q_en: question[`q_${lang}`], options_en: question[`options_${lang}`] }
}

function buildAssessment(code, source, title, kind) {
  const focus = kind === 'pre' ? 'What do you already know?' : 'Check what you learned'
  const sourceQuestions = additionalCourseQuestionBanks[source]
  const questions = (sourceQuestions?.slice(0, 10) ?? buildGenericAssessmentQuestions(title))
    .map(withEnglishFallback)
  return {
    id: `${code}-${kind}`,
    type: kind === 'pre' ? 'pre_test' : 'post_test',
    title_en: kind === 'pre' ? 'Pre-Test' : 'Post-Test',
    subtitle_en: focus,
    passPercent: kind === 'pre' ? 0 : 60,
    questions,
  }
}

export const courses = defs.map(([code, source, title_en, title_hi, category, functionalArea, hours, comps, description_en], i) => {
  const override = courseOverrides[code] ?? {}
  const baseModules = buildModules(code, title_en)
  const modules = baseModules.map((module, moduleIndex) => ({
    id: module.id ?? `${code}-m${moduleIndex + 1}`,
    ...module,
  }))

  return {
    id: code,
    code,
    title_en,
    title_hi,
    description_en,
    category,
    functionalArea,
    durationMinutes: 30,
    hours,
    displayOrder: i + 1,
    competencies: comps,
    thumbnail: override.thumbnail,
    contentSource: source,
    thumbnailsByLanguage: Object.fromEntries(
      resourceLanguagesForCourse(source)
        .map(lang => [lang, thumbnailForCourseLanguage(source, lang)])
        .filter(([, thumbnail]) => thumbnail),
    ),
    modules,
    downloads: override.downloads ?? [],
    contentByLanguage: contentForCourse(source),
    resourcesByLanguage: Object.fromEntries(resourceLanguagesForCourse(source).map(lang => [lang, resourcesForCourse(source, lang)])),
    videoReferences: Object.fromEntries(resourceLanguagesForCourse(source).map(lang => [lang, videoReferenceForCourse(source, lang)])),
    preTest: buildAssessment(code, source, title_en, 'pre'),
    postTest: buildAssessment(code, source, title_en, 'post'),
  }
})

export const courseById = Object.fromEntries(courses.map(c => [c.id, c]))
export const mandatoryCourses = courses.filter(c => c.category === 'mandatory')
export const electiveCourses = courses.filter(c => c.category === 'elective')

// Competency → linked courses (derived from the mapping above)
export function coursesForCompetency(code) {
  return courses.filter(c => c.competencies.includes(code))
}
