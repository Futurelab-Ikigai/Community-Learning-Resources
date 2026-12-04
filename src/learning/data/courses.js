// The 40 courses of the Community Learning Resource:
// 14 mandatory (foundation) + 26 elective, each mapped to competencies
// exactly as per the programme's course-to-competency mapping.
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
  // ── Mandatory / Foundation courses ────────────────────────────────
  ['M01', 'Facilitating Effective Gram Sabha', 'ग्राम सभा अच्छे से कैसे चलाएँ', M, 'Participatory Governance', 3, ['communication', 'collaborative_leadership', 'service_orientation'],
    'Learn to plan, convene and facilitate Gram Sabha meetings that give every citizen a voice in local decisions.'],
  ['M02', 'Gram Panchayat Development Plan (GPDP)', 'ग्राम पंचायत विकास योजना (GPDP)', M, 'Planning & Governance', 4, ['strategic_leadership', 'decision_making', 'project_management'],
    'Master the participatory process of preparing, approving and implementing a comprehensive GPDP.'],
  ['M03', 'Financial Management in Gram Panchayats', 'पंचायत के पैसे कैसे संभालें', M, 'Financial Governance', 4, ['financial_management', 'decision_making'],
    'Understand budgeting, fund flows, accounting and financial controls for sound Panchayat governance.'],
  ['M04', 'Own Source Revenue (OSR)', 'पंचायत की अपनी आमदनी (OSR)', M, 'Financial Governance', 3, ['financial_management', 'strategic_leadership'],
    'Explore strategies to identify, generate and manage the Panchayat\u2019s own sources of revenue.'],
  ['M05', 'Scheme Convergence', 'कई योजनाओं को एक साथ कैसे चलाएँ', M, 'Governance & Coordination', 3, ['collaborative_leadership', 'policy_implementation'],
    'Learn to converge multiple government schemes for maximum impact on community priorities.'],
  ['M06', 'Data-Based Decision Making', 'डेटा देखकर सही फैसले लें', M, 'Governance & Planning', 3, ['decision_making', 'strategic_leadership'],
    'Use data and evidence to plan, prioritise and monitor development in your Panchayat.'],
  ['M07', 'Panchayat Advancement Index (PAI)', 'पंचायत उन्नति सूचकांक (PAI) समझें', M, 'Governance Performance', 2, ['strategic_leadership', 'decision_making'],
    'Understand the PAI framework and use it to benchmark and improve Panchayat performance.'],
  ['M08', 'Localised Sustainable Development Goals (LSDGs)', 'गाँव में सतत विकास लक्ष्य (LSDGs)', M, 'Development Planning', 3, ['strategic_leadership', 'project_management'],
    'Localise the Sustainable Development Goals into themes and actions at the Panchayat level.'],
  ['M09', 'Functioning of Committees in Gram Panchayat', 'पंचायत की समितियाँ कैसे चलाएँ', M, 'Institutional Governance', 3, ['collaborative_leadership', 'communication'],
    'Strengthen standing committees so responsibilities are shared and governance is institutional.'],
  ['M10', 'Digital Tools for Panchayat Governance', 'पंचायत के लिए डिजिटल टूल्स', M, 'Digital Governance', 3, ['policy_implementation', 'decision_making'],
    'Adopt digital platforms and e-governance tools for efficient administration and service delivery.'],
  ['M11', 'Enhancing Self-Governance in PESA Areas', 'PESA इलाकों में बेहतर स्वशासन', M, 'Inclusive Governance', 3, ['collaborative_leadership', 'communication'],
    'Understand PESA provisions and strengthen inclusive self-governance in Scheduled Areas.'],
  ['M12', 'Climate Resilient Gram Panchayat', 'मौसम के हिसाब से तैयार ग्राम पंचायत', M, 'Climate & Resilience', 3, ['strategic_leadership', 'project_management'],
    'Plan climate adaptation and build a resilient Gram Panchayat for future generations.'],
  ['M13', 'Waste Management and Sanitation Governance', 'कूड़ा और स्वच्छता — गाँव में कैसे करें', M, 'Service Delivery', 2, ['project_management', 'service_orientation'],
    'Design and run effective solid and liquid waste management and sanitation systems.'],
  ['M14', 'Conflict Management and Community Resolution', 'गाँव में झगड़े कैसे सुलझाएँ', M, 'Community Engagement', 2, ['conflict_management', 'communication'],
    'Develop practical skills to mediate disputes and maintain harmony in the community.'],

  // ── Elective courses ──────────────────────────────────────────────
  ['E01', 'Growth Mindset for Panchayat Leadership and Development', 'पंचायत नेता के लिए सीखने का नज़रिया', E, 'Leadership Development', 2, ['strategic_leadership', 'decision_making'],
    'Develop a growth mindset for continuous learning and effective local leadership.'],
  ['E02', 'Ethical Leadership and Building Public Trust', 'ईमानदार नेतृत्व और लोगों का भरोसा', E, 'Ethical Governance', 3, ['service_orientation', 'strategic_leadership'],
    'Practise ethical leadership that earns and sustains the trust of citizens.'],
  ['E03', 'Leading Change for Panchayat Transformation', 'पंचायत बदलाव के लिए नेतृत्व', E, 'Change Management', 3, ['strategic_leadership', 'collaborative_leadership'],
    'Lead transformational change initiatives in Panchayat governance.'],
  ['E04', 'Building Personal Resilience and Well-being as a Local Leader', 'नेता के तौर पर खुद को संभालना', E, 'Leadership Development', 2, ['strategic_leadership'],
    'Build personal resilience and maintain well-being while serving your community.'],
  ['E05', 'Creating a Vision for a Viksit Panchayat', 'विकसित पंचायत का सपना कैसे बनाएँ', E, 'Visioning & Leadership', 2, ['strategic_leadership', 'decision_making'],
    'Craft and communicate a compelling long-term vision for your Panchayat.'],
  ['E06', 'Active Listening for Participatory Governance', 'लोगों की बात ध्यान से सुनना', E, 'Community Engagement', 2, ['communication', 'service_orientation'],
    'Master active listening to truly understand citizens and act on their voices.'],
  ['E07', 'Influence Without Authority in Local Governance', 'बिना बड़े पद के भी प्रभाव डालें', E, 'Stakeholder Management', 2, ['influencing_negotiation', 'collaborative_leadership'],
    'Influence officials, partners and citizens even without formal authority.'],
  ['E08', 'Negotiation and Consensus Building for Panchayat Leaders', 'बातचीत और सहमति बनाना', E, 'Stakeholder Management', 3, ['influencing_negotiation', 'conflict_management'],
    'Negotiate effectively and build consensus across diverse interests.'],
  ['E09', 'Community Mobilisation for Development Outcomes', 'गाँव वालों को विकास में जोड़ना', E, 'Community Leadership', 3, ['communication', 'collaborative_leadership'],
    'Mobilise community participation and ownership of development outcomes.'],
  ['E10', 'Stakeholder Engagement and Collaborative Governance', 'साथ मिलकर शासन चलाना', E, 'Governance & Partnerships', 3, ['collaborative_leadership', 'communication'],
    'Engage stakeholders systematically for collaborative governance.'],
  ['E11', 'Building Partnerships for Panchayat Development', 'पंचायत विकास के लिए साझेदारी', E, 'Governance & Partnerships', 3, ['collaborative_leadership', 'influencing_negotiation'],
    'Build partnerships with government, civil society and private actors.'],
  ['E12', 'Youth Leadership and Civic Participation in Panchayats', 'युवा नेतृत्व और नागरिक भागीदारी', E, 'Citizen Participation', 2, ['communication', 'collaborative_leadership'],
    'Engage youth as leaders and active participants in Panchayat governance.'],
  ['E13', 'Understanding Citizen Needs and Aspirations', 'गाँव वालों की ज़रूरतें समझना', E, 'Citizen-Centric Governance', 2, ['service_orientation', 'communication'],
    'Systematically understand and respond to citizen needs and aspirations.'],
  ['E14', 'Citizen-Centric Service Delivery and Responsive Governance', 'लोगों के हिसाब से सेवा दें', E, 'Service Delivery', 3, ['service_orientation', 'grievance_redressal'],
    'Build responsive, citizen-centric service delivery systems.'],
  ['E15', 'Grievance Redressal and Citizen Complaint Management', 'शिकायतें कैसे सुनें और निपटाएँ', E, 'Citizen Services', 2, ['grievance_redressal', 'service_orientation'],
    'Set up prompt and transparent grievance redressal mechanisms.'],
  ['E16', 'Social Audit and Community Accountability', 'सामाजिक ऑडिट और जवाबदेही', E, 'Accountability & Transparency', 3, ['communication', 'collaborative_leadership'],
    'Run social audits that make Panchayat work transparent and accountable.'],
  ['E17', 'Transparency, Accountability and Good Governance Practices', 'पारदर्शिता और अच्छा शासन', E, 'Governance & Ethics', 3, ['service_orientation', 'strategic_leadership'],
    'Embed transparency and accountability in everyday governance.'],
  ['E18', 'Audit Readiness and Financial Compliance for Panchayats', 'ऑडिट के लिए तैयार रहें', E, 'Financial Governance', 3, ['financial_management', 'policy_implementation'],
    'Keep records and processes audit-ready and financially compliant.'],
  ['E19', 'Public Expenditure Tracking and Financial Accountability', 'सार्वजनिक खर्च पर नज़र रखें', E, 'Financial Governance', 2, ['financial_management', 'decision_making'],
    'Track public expenditure and strengthen financial accountability.'],
  ['E20', 'Record Management and Documentation Excellence', 'फाइलें और रिकॉर्ड ठीक से रखें', E, 'Administrative Management', 2, ['policy_implementation', 'decision_making'],
    'Establish excellent record management and documentation systems.'],
  ['E21', 'Resource Mobilisation Beyond Government Funds', 'सरकारी पैसे के अलावा भी संसाधन जुटाएँ', E, 'Resource Mobilisation', 2, ['financial_management', 'influencing_negotiation'],
    'Mobilise resources beyond government funding for local development.'],
  ['E22', 'Monitoring Public Works and Community Assets', 'सरकारी काम और गाँव की संपत्ति की निगरानी', E, 'Project Management', 2, ['project_management', 'decision_making'],
    'Monitor public works and community assets for quality and longevity.'],
  ['E23', 'Quality Assurance in Panchayat Development Projects', 'विकास के काम में गुणवत्ता सुनिश्चित करें', E, 'Project Management', 2, ['project_management', 'decision_making'],
    'Ensure quality in the execution of Panchayat development projects.'],
  ['E24', 'Managing Panchayat Assets for Long-Term Community Benefit', 'पंचायत की संपत्ति का सही इस्तेमाल', E, 'Asset Management', 2, ['project_management', 'strategic_leadership'],
    'Manage Panchayat assets for sustainable long-term community benefit.'],
  ['E25', 'Disaster Preparedness and Resilient Panchayat Development', 'आपदा से बचाव और तैयार पंचायत', E, 'Disaster Management', 3, ['strategic_leadership', 'project_management'],
    'Prepare your Panchayat for disasters and build lasting resilience.'],
  ['E26', 'AI, Digital Innovation and Future-Ready Panchayat Governance', 'AI और डिजिटल नवाचार — आगे की पंचायत', E, 'Future Governance', 3, ['strategic_leadership', 'decision_making', 'policy_implementation'],
    'Explore AI and digital innovation for a future-ready Panchayat.'],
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
  M01: { thumbnail: '/course-assets/gram-sabha-thumbnail.webp' },
  M02: {
    thumbnail: '/course-assets/gpdp-thumbnail.webp',
    downloads: [
      {
        id: 'm02-about-course-hi',
        label: 'About Course (Hindi)',
        kind: 'doc',
        href: '/course-assets/gpdp/hindi/about-course-hindi-gpdp.docx',
        viewerHref: '/course-assets/gpdp/hindi/about-course-hindi-gpdp.html',
      },
      {
        id: 'm02-slm-hi',
        label: 'GPDP SLM (Hindi)',
        kind: 'doc',
        href: '/course-assets/gpdp/hindi/gpdp-slm-hindi.docx',
        viewerHref: '/course-assets/gpdp/hindi/gpdp-slm-hindi.html',
      },
      {
        id: 'm02-podcast-hi',
        label: 'GPDP Podcast (Hindi)',
        kind: 'audio',
        href: '/course-assets/gpdp/hindi/gpdp-podcast.m4a',
      },
    ],
    modules: [
      {
        title_en: 'Course Introduction & Learning Objectives',
        title_hi: 'कोर्स की शुरुआत — आप क्या सीखेंगे',
        type: 'reading',
        durationMin: 20,
        summary_en: 'Overview of the GPDP course, its purpose, and what learners will take away.',
        resources: [
          {
            label: 'Open About Course (Hindi)',
            kind: 'doc',
            href: '/course-assets/gpdp/hindi/about-course-hindi-gpdp.docx',
            viewerHref: '/course-assets/gpdp/hindi/about-course-hindi-gpdp.html',
          },
        ],
      },
      {
        title_en: 'GPDP Video Lesson',
        title_hi: 'GPDP वीडियो पाठ',
        type: 'video',
        durationMin: 60,
        summary_en: 'Full video course for GPDP, connected to the selected-language lesson source.',
        note_en: 'Video is catalogued in the shared content inventory and will be connected to its YouTube streaming URL when provided.',
      },
      {
        title_en: 'Reading Material & SLM',
        title_hi: 'पढ़ने की सामग्री और SLM',
        type: 'reading',
        durationMin: 35,
        summary_en: 'Detailed self-learning material for the GPDP module in the selected language.',
        resources: [
          {
            label: 'Open GPDP SLM (Hindi)',
            kind: 'doc',
            href: '/course-assets/gpdp/hindi/gpdp-slm-hindi.docx',
            viewerHref: '/course-assets/gpdp/hindi/gpdp-slm-hindi.html',
          },
        ],
      },
      {
        title_en: 'Podcast: Voices from the Field',
        title_hi: 'पॉडकास्ट: मैदान की बातें',
        type: 'podcast',
        durationMin: 25,
        summary_en: 'GPDP podcast for audio-first learning when available in the selected language.',
        resources: [
          {
            label: 'Play GPDP Podcast (Hindi)',
            kind: 'audio',
            href: '/course-assets/gpdp/hindi/gpdp-podcast.m4a',
          },
        ],
      },
      {
        title_en: 'Apply It: Action Plan for Your Panchayat',
        title_hi: 'अपनाएँ: अपनी पंचायत के लिए योजना',
        type: 'activity',
        durationMin: 25,
        summary_en: 'Learners reflect on how to adapt the GPDP process inside their own Panchayat.',
      },
    ],
  },
  M03: { thumbnail: '/course-assets/financial-management-thumbnail.webp' },
  M04: { thumbnail: '/course-assets/osr-thumbnail.webp' },
  M05: { thumbnail: '/course-assets/scheme-convergence-thumbnail.webp' },
  M06: { thumbnail: '/course-assets/data-based-decision-making-thumbnail.webp' },
  M07: { thumbnail: '/course-assets/panchayat-advancement-index-thumbnail.webp' },
  M08: { thumbnail: '/course-assets/lsdg-thumbnail.webp' },
  M09: { thumbnail: '/course-assets/panchayat-committees-thumbnail.webp' },
  M10: { thumbnail: '/course-assets/digital-tools-thumbnail.webp' },
  M11: { thumbnail: '/course-assets/pesa-thumbnail.webp' },
  M12: { thumbnail: '/course-assets/climate-resilience-thumbnail.webp' },
  M13: { thumbnail: '/course-assets/waste-management-sanitation-thumbnail.webp' },
  M14: { thumbnail: '/course-assets/conflict-management-thumbnail.webp' },
  E01: { thumbnail: '/course-assets/growth-mindset-thumbnail.webp' },
  E02: { thumbnail: '/course-assets/ethical-leadership-thumbnail.webp' },
  E03: { thumbnail: '/course-assets/leading-change-thumbnail.webp' },
  E04: { thumbnail: '/course-assets/personal-resilience-thumbnail.webp' },
  E05: { thumbnail: '/course-assets/viksit-panchayat-vision-thumbnail.webp' },
  E06: { thumbnail: '/course-assets/active-listening-thumbnail.webp' },
  E07: { thumbnail: '/course-assets/influence-without-authority-thumbnail.webp' },
  E08: { thumbnail: '/course-assets/negotiation-consensus-thumbnail.webp' },
  E09: { thumbnail: '/course-assets/community-mobilisation-thumbnail.webp' },
  E10: { thumbnail: '/course-assets/stakeholder-engagement-thumbnail.webp' },
  E11: { thumbnail: '/course-assets/panchayat-partnerships-thumbnail.webp' },
  E12: { thumbnail: '/course-assets/youth-leadership-thumbnail.webp' },
  E13: { thumbnail: '/course-assets/citizen-needs-aspirations-thumbnail.webp' },
  E14: { thumbnail: '/course-assets/citizen-service-delivery-thumbnail.webp' },
  E15: { thumbnail: '/course-assets/grievance-redressal-thumbnail.webp' },
  E16: { thumbnail: '/course-assets/social-audit-thumbnail.webp' },
  E17: { thumbnail: '/course-assets/good-governance-thumbnail.webp' },
  E18: { thumbnail: '/course-assets/audit-readiness-thumbnail.webp' },
  E19: { thumbnail: '/course-assets/public-expenditure-tracking-thumbnail.webp' },
  E20: { thumbnail: '/course-assets/record-management-thumbnail.webp' },
  E21: { thumbnail: '/course-assets/resource-mobilisation-thumbnail.webp' },
  E22: { thumbnail: '/course-assets/monitoring-public-works-thumbnail.webp' },
  E23: { thumbnail: '/course-assets/quality-assurance-thumbnail.webp' },
  E24: { thumbnail: '/course-assets/panchayat-asset-management-thumbnail.webp' },
  E25: { thumbnail: '/course-assets/disaster-preparedness-thumbnail.webp' },
  E26: { thumbnail: '/course-assets/ai-digital-governance-thumbnail.webp' },
}

// Pre- and post-tests intentionally use the same ten questions so the learner's
// score change measures learning against an identical baseline.
function buildGenericAssessmentQuestions(title) {
  return [
    {
      q_en: `Which of the following best describes the main purpose of "${title}"?`,
      options_en: [
        'Strengthening this area of Panchayat governance for community benefit',
        'Replacing the role of the Gram Sabha entirely',
        'Transferring all responsibilities to district officials',
        'Reducing citizen participation in local decisions',
      ],
      answer: 0,
    },
    {
      q_en: 'Who is primarily responsible for applying this competency at the Gram Panchayat level?',
      options_en: [
        'Only the central government',
        'Elected representatives and Panchayat functionaries together',
        'Private contractors',
        'No one — it happens automatically',
      ],
      answer: 1,
    },
    {
      q_en: 'What is the best first step when introducing this practice in your Panchayat?',
      options_en: [
        'Wait for instructions and take no action',
        'Implement changes without informing anyone',
        'Assess the current situation and involve the community in planning',
        'Outsource the entire responsibility',
      ],
      answer: 2,
    },
    {
      q_en: 'How should progress in this area be tracked?',
      options_en: [
        'It should not be tracked',
        'Only through informal conversations',
        'Once every five years',
        'With clear indicators, regular reviews and community feedback',
      ],
      answer: 3,
    },
    {
      q_en: 'Which value is most central to this course\u2019s approach to governance?',
      options_en: [
        'Transparency and putting citizens first',
        'Secrecy in decision-making',
        'Avoiding accountability',
        'Centralising all power',
      ],
      answer: 0,
    },
    {
      q_en: 'Why should citizens be involved when this practice is implemented?',
      options_en: [
        'To build ownership and ensure decisions reflect community needs',
        'To transfer all Panchayat responsibilities to citizens',
        'To avoid maintaining official records',
        'To remove elected representatives from decision-making',
      ],
      answer: 0,
    },
    {
      q_en: 'Which approach best supports inclusive Panchayat governance?',
      options_en: [
        'Consulting only the most influential residents',
        'Ensuring women, marginalised groups and other stakeholders can participate',
        'Making every decision privately',
        'Avoiding discussion when opinions differ',
      ],
      answer: 1,
    },
    {
      q_en: 'What should Panchayat representatives do when implementation challenges arise?',
      options_en: [
        'Stop the initiative permanently',
        'Hide the challenges from the community',
        'Review the evidence, consult stakeholders and adapt the plan',
        'Wait until the next election',
      ],
      answer: 2,
    },
    {
      q_en: 'What is the most reliable way to demonstrate accountability?',
      options_en: [
        'Relying on verbal assurances alone',
        'Keeping decisions confidential',
        'Avoiding reviews of completed work',
        'Maintaining records and openly reporting actions and results',
      ],
      answer: 3,
    },
    {
      q_en: 'What indicates that learning from this course has been applied successfully?',
      options_en: [
        'The relevant practice is used consistently and improves community outcomes',
        'The course certificate is printed',
        'No community member asks a question',
        'All decisions are moved to a higher authority',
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

function buildAssessment(code, title, kind) {
  const focus = kind === 'pre' ? 'What do you already know?' : 'Check what you learned'
  const sourceQuestions = additionalCourseQuestionBanks[code]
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

export const courses = defs.map(([code, title_en, title_hi, category, functionalArea, hours, comps, description_en], i) => {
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
    thumbnailsByLanguage: Object.fromEntries(
      resourceLanguagesForCourse(code)
        .map(lang => [lang, thumbnailForCourseLanguage(code, lang)])
        .filter(([, thumbnail]) => thumbnail),
    ),
    modules,
    downloads: override.downloads ?? [],
    contentByLanguage: contentForCourse(code),
    resourcesByLanguage: Object.fromEntries(resourceLanguagesForCourse(code).map(lang => [lang, resourcesForCourse(code, lang)])),
    videoReferences: Object.fromEntries(resourceLanguagesForCourse(code).map(lang => [lang, videoReferenceForCourse(code, lang)])),
    preTest: buildAssessment(code, title_en, 'pre'),
    postTest: buildAssessment(code, title_en, 'post'),
  }
})

export const courseById = Object.fromEntries(courses.map(c => [c.id, c]))
export const mandatoryCourses = courses.filter(c => c.category === 'mandatory')
export const electiveCourses = courses.filter(c => c.category === 'elective')

// Competency → linked courses (derived from the mapping above)
export function coursesForCompetency(code) {
  return courses.filter(c => c.competencies.includes(code))
}
