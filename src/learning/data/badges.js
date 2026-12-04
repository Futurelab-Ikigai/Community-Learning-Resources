// Gamification badges from the concept note (section 9).
// Each badge has a check(progressSummary) function evaluated by the progress store.

export const badges = [
  {
    code: 'first_course',
    name_en: 'First Course Completed',
    name_hi: 'पहला कोर्स पूरा',
    description_en: 'Complete your very first course on the platform.',
    description_hi: 'प्लेटफ़ॉर्म पर अपना पहला कोर्स पूरा करें।',
    accent: 'green',
    check: s => s.completedCount >= 1,
  },
  {
    code: 'foundation_champion',
    name_en: 'Foundation Champion',
    name_hi: 'बुनियादी कोर्स चैंपियन',
    description_en: 'Complete all 14 mandatory foundation courses.',
    description_hi: 'सभी 14 ज़रूरी बुनियादी कोर्स पूरे करें।',
    accent: 'purple',
    check: s => s.mandatoryCompleted >= 14,
  },
  {
    code: 'fast_learner',
    name_en: 'Fast Learner',
    name_hi: 'तेज़ सीखने वाले',
    description_en: 'Complete 3 courses within any 7-day period.',
    description_hi: 'किसी भी 7 दिनों में 3 कोर्स पूरे करें।',
    accent: 'blue',
    check: s => s.fastLearner,
  },
  {
    code: 'consistent_learner',
    name_en: 'Consistent Learner',
    name_hi: 'लगातार सीखने वाले',
    description_en: 'Maintain a learning streak of 7 days or more.',
    description_hi: '7 दिन या उससे ज़्यादा लगातार पढ़ाई करें।',
    accent: 'yellow',
    check: s => s.streak >= 7,
  },
  {
    code: 'competency_champion',
    name_en: 'Competency Champion',
    name_hi: 'क्षमता चैंपियन',
    description_en: 'Fully unlock any 3 competencies in your profile.',
    description_hi: 'अपनी प्रोफ़ाइल में किसी भी 3 क्षमताएँ पूरी तरह हासिल करें।',
    accent: 'pink',
    check: s => s.competenciesUnlocked >= 3,
  },
  {
    code: 'programme_graduate',
    name_en: 'Programme Graduate',
    name_hi: 'प्रोग्राम पास',
    description_en: 'Complete all mandatory courses and earn programme certification.',
    description_hi: 'सभी ज़रूरी कोर्स पूरे करके प्रोग्राम सर्टिफिकेट पाएँ।',
    accent: 'purple',
    check: s => s.programmeComplete,
  },
]
