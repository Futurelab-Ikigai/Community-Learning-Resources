import { localizedCourseQuestionBanks } from './localizedCourseAssessments.js'
import { manualLocalizedAssessmentOverrides } from './manualLocalizedAssessmentOverrides.js'

const q = (question, options, answer) => ({ q_en: question, options_en: options, answer })

const baseAdditionalCourseQuestionBanks = {
  // English versions of the M06 and M14 questions. Their delivered packages
  // have no English file; these follow the Hindi source option-for-option.
  M06: [
    q('What is the main purpose of data-based decision making in communities?', ['Making decisions based on guesses', 'Evidence-based planning', 'Increasing paperwork', 'Avoiding the community meeting'], 1),
    q('In which document is local data mainly used to plan development activities?', ['Birth certificate', 'Community development plan', 'Ration card', 'Aadhaar card'], 1),
    q('Which of the following is an example of a reliable data source for the community?', ['Personal opinion', 'Government records', 'Rumours', 'Social media messages'], 1),
    q('Data helps communities to identify which of the following?', ['Personal preferences', 'Development gaps and priorities', 'Political views', 'Festival dates'], 1),
    q('Which digital platform helps with community planning and monitoring?', ['eGramSwaraj', 'WhatsApp', 'YouTube', 'Gmail'], 0),
    q('Why should data be discussed in the community meeting?', ['To verify local information and ensure public participation', 'To reduce attendance', 'To delay planning', 'To avoid making decisions'], 0),
    q('Which of the following is an example of an indicator?', ['Number of households with tap water connections', 'Colour of the community building', 'Number of people at a festival', 'Election symbol'], 0),
    q('Data-based monitoring helps communities with what?', ['Ignoring progress', 'Tracking implementation and improving performance', 'Reducing transparency', 'Increasing disputes'], 1),
    q('Using correct and accurate data in governance strengthens which principle?', ['Secrecy', 'Transparency and accountability', 'Bias', 'Partisanship'], 1),
    q('How do communities benefit from evidence-based decision making?', ['Better planning and effective use of resources', 'More paperwork', 'Delays in implementation', 'Irregular allocation of funds'], 0),
  ],
  M14: [
    q('What is conflict?', ['Agreement between people', 'Differences in views or interests', 'A government order', 'A financial plan'], 1),
    q('Which of the following is a common cause of conflict in communities?', ['Transparent communication', 'Selection of beneficiaries', 'Community cooperation', 'Timely meetings'], 1),
    q('Which skill is most important for understanding the other person’s point of view during a conflict?', ['Active listening', 'Public speaking', 'Preparing a budget', 'Report writing'], 0),
    q('What is the main objective of conflict management?', ['Punishing one party', 'Delaying decisions', 'Finding a solution acceptable to all parties', 'Avoiding dialogue'], 2),
    q('Which forum provides a space for collective discussion and resolution of many community level issues?', ['Community meeting', 'Bank', 'Police station', 'Market committee'], 0),
    q('Which of the following helps prevent a conflict from escalating?', ['Ignoring the problem', 'Transparent communication and timely discussion', 'Spreading rumours', 'Taking one-sided decisions'], 1),
    q('What should be the main role of a community representative during mediation?', ['Supporting one party', 'Acting as a neutral facilitator', 'Playing the role of a judge', 'Becoming the complainant'], 1),
    q('Which of the following helps prevent conflict in the long term?', ['Keeping community members out of decision-making', 'Transparent decision-making and public participation', 'Causing unnecessary delays in meetings', 'Keeping information confidential'], 1),
    q('What does consensus building mean?', ['One person making the decision', 'The majority imposing a decision on others', 'All stakeholders working together towards an acceptable solution', 'Avoiding discussion'], 2),
    q('What is the end result of effective conflict management?', ['Delays in development work', 'More disputes', 'Promoting trust, cooperation and effective local governance', 'Less community participation'], 2),
  ],
  E01: [
    q('What is a growth mindset?', ['Believing abilities cannot change', 'Believing abilities can improve through learning and effort', 'Avoiding difficult situations', 'Depending only on others'], 1),
    q('A growth-oriented leader receives criticism about a project. What should they do?', ['Ignore it', 'Stop the work', 'Learn from the feedback and improve the project', 'Blame others'], 2),
    q('Which statement reflects a growth mindset?', ['I cannot learn new digital tools', 'I will improve my skills with practice and training', 'I already know everything', 'Mistakes must always be avoided'], 1),
    q('When a new government scheme is introduced, what will a growth-oriented community leader do?', ['Ignore it because it is new', 'Wait for others', 'Learn about it and apply it for the community', 'Assume it is too difficult'], 2),
    q('How should a community leader view mistakes?', ['As failure', 'As opportunities to learn and improve', 'As something to hide', 'As a reason to stop trying'], 1),
    q('Which behaviour demonstrates continuous learning?', ['Attending training and applying new knowledge', 'Refusing capacity-building', 'Depending only on past experience', 'Avoiding discussions'], 0),
    q('How should a difficult community challenge be viewed?', ['A reason to give up', 'An opportunity to develop solutions and leadership skills', 'Someone else’s responsibility', 'An impossible task'], 1),
    q('Which statement shows a positive attitude to learning?', ['I failed once, so I cannot succeed', 'Learning stops after becoming community leader', 'Every challenge helps me become a better leader', 'Only experienced people solve problems'], 2),
    q('Why is a growth mindset important for a community leader?', ['It avoids responsibility', 'It encourages learning, innovation and better service delivery', 'It reduces community work', 'It removes every governance challenge'], 1),
    q('Which example combines resilience with a growth mindset?', ['Quitting after a setback', 'Learning from setbacks and trying a better approach', 'Avoiding difficult decisions', 'Waiting for others'], 1),
  ],
  E06: [
    q('What is active listening?', ['Hearing without attention', 'Listening to understand facts and feelings before responding', 'Interrupting to give advice', 'Listening only to interesting topics'], 1),
    q('Which behaviour demonstrates active listening in a community meeting?', ['Interrupting villagers', 'Looking at a phone', 'Paying full attention, clarifying and responding respectfully', 'Speaking most of the time'], 2),
    q('Why is active listening important for a community leader?', ['It avoids citizen interaction', 'It builds trust, improves decisions and strengthens participation', 'It reduces community meeting meetings', 'It allows decisions without discussion'], 1),
    q('A villager raises a complaint. What should an active listener do first?', ['Dismiss it', 'Listen patiently, understand and clarify', 'Blame another department', 'Change the topic'], 1),
    q('Which is not a characteristic of active listening?', ['Maintaining eye contact', 'Interrupting frequently', 'Paying full attention', 'Showing empathy'], 1),
    q('Why ask clarifying questions?', ['To challenge the speaker', 'To confirm the message was understood correctly', 'To end the conversation', 'To show greater knowledge'], 1),
    q('How does active listening help during conflict?', ['By taking sides', 'By understanding different perspectives before deciding', 'By ignoring both groups', 'By delaying indefinitely'], 1),
    q('Which action reflects empathy?', ['Ignoring emotions', 'Respectfully acknowledging the speaker’s feelings', 'Offering solutions before listening', 'Changing the subject'], 1),
    q('Which statement best reflects active listening?', ['I already know what you will say', 'Please continue; I want to understand your concern fully', 'Let me interrupt and explain', 'Your opinion is not important'], 1),
    q('How does active listening contribute to good governance?', ['It discourages participation', 'It promotes transparent communication, trust and better decisions', 'It reduces accountability', 'It removes public consultation'], 1),
  ],
  E07: [
    q('What does influence without authority mean?', ['Giving orders to everyone', 'Inspiring and motivating people without formal power', 'Depending only on officials', 'Ignoring community opinions'], 1),
    q('Which quality helps a community leader influence others effectively?', ['Trust and credibility', 'Fear', 'Strict control', 'Political pressure'], 0),
    q('How can a community leader influence villagers to join a cleanliness drive?', ['Threaten penalties', 'Explain the benefits and motivate the community', 'Wait for orders', 'Ignore participation'], 1),
    q('Why is relationship-building important for a community leader?', ['Only for popularity', 'To encourage cooperation and collective action', 'To avoid community meeting meetings', 'To reduce transparency'], 1),
    q('Which behaviour reflects influence through collaboration?', ['Deciding alone', 'Listening and involving stakeholders in decisions', 'Ignoring different opinions', 'Giving instructions without discussion'], 1),
    q('A frontline worker is reluctant to support a campaign. What should the community leader do first?', ['Complain immediately', 'Understand the concerns and discuss solutions', 'Ignore the worker', 'Replace the worker'], 1),
    q('What is the main purpose of influencing without authority?', ['Controlling people', 'Building voluntary commitment to common goals', 'Avoiding responsibility', 'Increasing political power'], 1),
    q('Which communication skill strengthens influence?', ['Interrupting', 'Active listening and respectful communication', 'Speaking loudly', 'Avoiding feedback'], 1),
    q('A successful community leader mainly influences people through what?', ['Trust, integrity and shared vision', 'Fear of punishment', 'Personal authority', 'Financial incentives alone'], 0),
    q('Which example shows effective influence without authority?', ['Building support for water conservation through awareness and dialogue', 'Ordering villagers to attend', 'Ignoring concerns', 'Waiting for others'], 0),
  ],
  E04: [
    q('Why is personal resilience important for a local leader?', ['It helps avoid all challenges', 'It enables leaders to cope effectively with difficulties and continue serving the community', 'It reduces the need for teamwork', 'It eliminates the need for planning'], 1),
    q('Which of the following is a common sign of prolonged stress?', ['Increased energy every day', 'Better concentration at all times', 'Fatigue, irritability, and difficulty concentrating', 'Improved memory without effort'], 1),
    q('Which practice best supports personal well-being?', ['Ignoring personal health while working', 'Regular exercise, adequate sleep, and healthy eating', 'Working continuously without breaks', 'Avoiding communication with others'], 1),
    q('Emotional intelligence primarily helps a leader to:', ['Win every argument', 'Understand and manage emotions while interacting effectively with others', 'Complete paperwork faster', 'Avoid community meetings'], 1),
    q('Maintaining a healthy work-life balance helps a local leader to:', ['Reduce long-term stress and improve effectiveness', 'Avoid public responsibilities', 'Spend less time with the community', 'Ignore urgent issues'], 0),
    q('Which of the following is an effective stress management technique?', ['Ignoring problems', 'Practicing deep breathing, time management, and seeking support when needed', 'Working without rest', 'Avoiding all responsibilities'], 1),
    q('A resilient leader responds to setbacks by:', ['Giving up immediately', 'Learning from the experience and adapting', 'Blaming others', 'Avoiding future responsibilities'], 1),
    q('Self-care for local leaders includes:', ['Taking care of physical, mental, and emotional health', 'Avoiding interaction with citizens', 'Working without holidays', 'Ignoring signs of stress'], 0),
    q('Why is seeking support from colleagues or family important? B. It shows weakness B. It helps manage stress and improves emotional well-being C. It reduces leadership authority D. It delays decision-making. B 10 Which quality best reflects a resilient local leader?', ['It shows weakness', 'It helps manage stress and improves emotional well-being', 'It reduces leadership authority', 'It delays decision-making'], 1),
    q('Which quality best reflects a resilient local leader?', ['Remaining calm, adaptable, and optimistic during challenges', 'Avoiding difficult decisions', 'Ignoring community concerns', 'Refusing feedback'], 0),
  ],
  E05: [
    q('What is the primary purpose of creating a vision for a thriving community?', ['To increase tax collection only', 'To guide long-term inclusive development of the community', 'To conduct elections', 'To prepare financial statements'], 1),
    q('A community vision should primarily reflect whose aspirations?', ['Government officials only', 'Contractors', 'The entire community and stakeholders', 'Political leaders only'], 2),
    q('Which planning document translates the community vision into annual development activities?', ['Community development plan', 'Election Manifesto', 'Audit Report', 'Census Report'], 0),
    q('Which approach is most suitable while developing a community vision?', ['Individual decision by community leader', 'Participatory planning involving citizens', 'Decisions by external consultants only', 'Random selection of projects'], 1),
    q('Which of the following is an important feature of a thriving community?', ['Inclusive and sustainable development', 'Limited citizen participation', 'Focus on one sector only', 'Development without planning'], 0),
    q('Why is it important to assess the current status of the village before preparing a vision?', ['To identify strengths, gaps, and priorities', 'To reduce community meeting meetings', 'To avoid community participation', 'To increase paperwork'], 0),
    q('Which national initiative provides a long-term development direction that community vision can align with?', ['A developed India @2047', 'Digital Census only', 'MPLADS', 'National Highway Programme'], 0),
    q('Which stakeholders should participate in developing the community vision?', ['Only leaders', 'Only government officials', 'Citizens, SHGs, youth, frontline workers, community institutions, and leaders', 'Contractors only'], 2),
    q('Which practice helps ensure successful implementation of the community vision?', ['Regular monitoring and community review', 'Ignoring progress reports', 'Frequent changes in priorities without consultation', 'Working independently without coordination'], 0),
    q('A well-defined community vision helps achieve which of the following?', ['Better coordination, resource convergence, and sustainable development', 'Higher administrative delays', 'Reduced community participation', 'Unplanned development'], 0),
  ],
  E08: [
    q('What is the primary objective of negotiation in community governance?', ['To defeat the opposing party', 'To impose decisions quickly', 'To reach mutually acceptable solutions', 'To avoid discussions'], 2),
    q('Consensus building refers to:', ['Majority voting only', 'Forcing everyone to agree', 'Working towards a solution acceptable to all stakeholders', 'Ignoring minority opinions'], 2),
    q('Which communication skill is most important during negotiation?', ['Interrupting frequently', 'Active listening', 'Speaking loudly', 'Giving lengthy speeches'], 1),
    q('Which of the following is an example of interest-based negotiation?', ['Focusing only on demands', 'Understanding the needs behind stakeholders\' positions', 'Rejecting all alternatives', 'Avoiding discussions'], 1),
    q('Which forum provides an opportunity for community consensus on village development?', ['Community meeting', 'Private meetings only', 'Political rallies', 'Social media groups'], 0),
    q('Why should community leaders encourage participation from marginalized groups?', ['To complete formalities', 'To ensure inclusive and equitable decision-making', 'To increase meeting duration', 'To reduce transparency'], 1),
    q('During a disagreement, the first step for a community leader should be:', ['Ignore the issue', 'Listen to all concerned stakeholders', 'Take immediate sides', 'Delay all decisions indefinitely'], 1),
    q('Which quality helps build trust during negotiations?', ['Bias and favoritism', 'Transparency and fairness', 'Secrecy', 'Dominating discussions'], 1),
    q('A successful negotiation generally results in:', ['One winner and one loser', 'Increased conflict', 'Mutually beneficial outcomes', 'Delayed development'], 2),
    q('Consensus-based decision-making helps communities by:', ['Increasing community ownership and cooperation', 'Eliminating all disagreements permanently', 'Reducing citizen participation', 'Allowing only officials to decide'], 0),
  ],
  E09: [
    q('What is the primary purpose of community mobilization?', ['Collect taxes only', 'Encourage collective participation for village development', 'Increase government expenditure', 'Conduct elections'], 1),
    q('Which platform provides citizens an opportunity to participate in village decision-making?', ['Community meeting', 'Police Station', 'District Court', 'Bank'], 0),
    q('Which of the following is an important principle of community mobilization?', ['Exclusion of vulnerable groups', 'Transparency and participation', 'Individual decision-making', 'Political influence'], 1),
    q('Which stakeholder group can significantly contribute to village development?', ['Self-Help Groups (SHGs)', 'Youth Clubs', 'Schools and Community Organizations', 'All of the above'], 3),
    q('Why is community ownership important for development projects?', ['It increases dependence on external agencies', 'It ensures sustainability and long-term success', 'It reduces citizen participation', 'It delays implementation'], 1),
    q('Which communication approach is most effective in mobilizing communities?', ['One-way communication', 'Participatory dialogue and consultation', 'Rumours and assumptions', 'Written notices only'], 1),
    q('Which group should receive special attention to ensure inclusive participation?', ['Women and marginalized communities', 'Contractors only', 'Government officials only', 'Political leaders only'], 0),
    q('What is the role of a community leader in community mobilization?', ['Make all decisions alone', 'Facilitate participation and collective action', 'Work only with government officials', 'Avoid citizen engagement'], 1),
    q('Which of the following can strengthen community participation?', ['Regular community meeting meetings', 'Awareness campaigns', 'Local volunteer groups', 'All of the above'], 3),
    q('Successful community mobilization ultimately leads to:', ['Increased conflicts', 'Sustainable and inclusive village development', 'Reduced public participation', 'Delayed implementation of schemes'], 1),
  ],
  E11: [
    q('Why are partnerships important for communities?', ['To replace leaders', 'To increase political influence', 'To mobilise additional resources and expertise for development', 'To avoid community meeting meetings'], 2),
    q('Which of the following can be a potential development partner for a community?', ['Self Help Groups (SHGs)', 'NGOs', 'Government Departments', 'All of the above'], 3),
    q('Before approaching a potential partner, the community should first:', ['Prepare a village needs assessment', 'Print publicity materials', 'Conduct elections', 'Open a new bank account'], 0),
    q('Which principle is most important while building partnerships?', ['Confidential decision-making', 'Transparency and mutual trust', 'Political affiliation', 'Personal relationships'], 1),
    q('Community participation in partnerships helps to:', ['Reduce accountability', 'Improve ownership and sustainability', 'Increase administrative delays', 'Eliminate government schemes'], 1),
    q('Corporate Social Responsibility (CSR) initiatives can primarily support communities by:', ['Conducting elections', 'Providing additional financial and technical support for development', 'Replacing local officials', 'Preparing land records'], 1),
    q('Which document helps define the roles and responsibilities of partners in a collaborative initiative?', ['Ration Card', 'Memorandum of Understanding (MoU) or agreed partnership plan', 'Birth Certificate', 'Property Tax Register'], 1),
    q('Which of the following is NOT a characteristic of a good partnership?', ['Mutual respect', 'Shared objectives', 'Transparency', 'Hidden decision-making'], 3),
    q('Monitoring partnerships is necessary because it helps to:', ['Increase paperwork only', 'Track progress, resolve issues and improve results', 'Reduce community participation', 'Delay project implementation'], 1),
    q('The ultimate purpose of building partnerships in community development is to:', ['Increase administrative workload', 'Achieve sustainable and inclusive village development', 'Conduct more meetings', 'Reduce citizen participation'], 1),
  ]
}

const allCourseCodes = new Set([
  ...Object.keys(baseAdditionalCourseQuestionBanks),
  ...Object.keys(localizedCourseQuestionBanks),
])

// Keep the existing English banks where a delivered package has no English
// overview, while overlaying every language that is present in the source.
export const additionalCourseQuestionBanks = Object.fromEntries(
  [...allCourseCodes].map(code => {
    const baseQuestions = baseAdditionalCourseQuestionBanks[code] ?? []
    const localizedQuestions = localizedCourseQuestionBanks[code] ?? []
    const questionCount = Math.max(baseQuestions.length, localizedQuestions.length)
    return [
      code,
      Array.from({ length: questionCount }, (_, index) => ({
        ...(baseQuestions[index] ?? {}),
        ...(localizedQuestions[index] ?? {}),
        ...(manualLocalizedAssessmentOverrides[code]?.[index] ?? {}),
      })),
    ]
  }),
)
