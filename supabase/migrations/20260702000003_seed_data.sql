-- Community Learning Resource Seed Data
-- Inserts initial competencies, badges, and sample geography data

-- ============================================
-- 1. SEED COMPETENCIES (from PDF document)
-- ============================================

INSERT INTO public.competencies (code, name_en, description_en, category) VALUES
('strategic_leadership', 'Strategic Leadership', 'Ability to provide vision, direction, and long-term planning for Panchayat development', 'leadership'),
('decision_making', 'Decision Making', 'Capacity to make informed, data-driven decisions for effective governance', 'governance'),
('communication', 'Communication', 'Skills to effectively communicate with stakeholders, community members, and government officials', 'functional'),
('collaborative_leadership', 'Collaborative Leadership', 'Ability to work with diverse stakeholders and build consensus', 'leadership'),
('project_management', 'Project Management', 'Skills to plan, execute, and monitor development projects effectively', 'functional'),
('financial_management', 'Financial Management', 'Competence in managing Panchayat finances, budgets, and audits', 'governance'),
('service_orientation', 'Service Orientation', 'Commitment to citizen-centric service delivery and community welfare', 'governance'),
('policy_implementation', 'Policy Implementation', 'Ability to understand and implement government policies and schemes effectively', 'governance'),
('influencing_negotiation', 'Influencing & Negotiation', 'Skills to influence stakeholders and negotiate for resources and support', 'functional'),
('conflict_management', 'Conflict Management', 'Ability to resolve disputes and manage conflicts within the community', 'functional'),
('grievance_redressal', 'Grievance Redressal', 'Skills to address and resolve citizen complaints and grievances effectively', 'functional')
ON CONFLICT (code) DO NOTHING;

-- Add Hindi translations (sample - full translations needed for production)
UPDATE public.competencies SET
  name_hi = CASE code
    WHEN 'strategic_leadership' THEN 'रणनीतिक नेतृत्व'
    WHEN 'decision_making' THEN 'निर्णय लेना'
    WHEN 'communication' THEN 'संचार'
    WHEN 'collaborative_leadership' THEN 'सहयोगी नेतृत्व'
    WHEN 'project_management' THEN 'परियोजना प्रबंधन'
    WHEN 'financial_management' THEN 'वित्तीय प्रबंधन'
    WHEN 'service_orientation' THEN 'सेवा उन्मुखता'
    WHEN 'policy_implementation' THEN 'नीति कार्यान्वयन'
    WHEN 'influencing_negotiation' THEN 'प्रभाव और बातचीत'
    WHEN 'conflict_management' THEN 'संघर्ष प्रबंधन'
    WHEN 'grievance_redressal' THEN 'शिकायत निवारण'
  END,
  description_hi = CASE code
    WHEN 'strategic_leadership' THEN 'पंचायत विकास के लिए दृष्टि, दिशा और दीर्घकालिक योजना प्रदान करने की क्षमता'
    WHEN 'decision_making' THEN 'प्रभावी शासन के लिए सूचित, डेटा-संचालित निर्णय लेने की क्षमता'
    WHEN 'communication' THEN 'हितधारकों, समुदाय के सदस्यों और सरकारी अधिकारियों के साथ प्रभावी ढंग से संवाद करने का कौशल'
    ELSE description_en
  END
WHERE code IN ('strategic_leadership', 'decision_making', 'communication');

-- ============================================
-- 2. SEED BADGES
-- ============================================

INSERT INTO public.badges (code, name_en, description_en, criteria_json, display_order) VALUES
('first_course', 
 'First Course Completed', 
 'Congratulations on completing your first course on the Community Learning Resource!',
 '{"type": "course_count", "threshold": 1}'::jsonb,
 1),

('foundation_champion', 
 'Foundation Champion', 
 'You have completed all 14 mandatory foundation courses. You are now a foundation champion!',
 '{"type": "mandatory_courses", "threshold": 14}'::jsonb,
 2),

('fast_learner', 
 'Fast Learner', 
 'You completed 5 courses in just one week! Your dedication is impressive.',
 '{"type": "courses_in_timeframe", "threshold": 5, "days": 7}'::jsonb,
 3),

('consistent_learner', 
 'Consistent Learner', 
 'You have maintained a 7-day learning streak. Consistency is key to mastery!',
 '{"type": "streak_days", "threshold": 7}'::jsonb,
 4),

('competency_champion', 
 'Competency Champion', 
 'You have unlocked 5 competencies. You are building a strong leadership profile!',
 '{"type": "competencies_unlocked", "threshold": 5}'::jsonb,
 5),

('programme_graduate', 
 'Programme Graduate', 
 'You have completed all mandatory courses and at least 5 elective courses. Congratulations, Graduate!',
 '{"type": "programme_completion", "mandatory": 14, "elective": 5}'::jsonb,
 6)
ON CONFLICT (code) DO NOTHING;

-- Add Hindi translations for badges
UPDATE public.badges SET
  name_hi = CASE code
    WHEN 'first_course' THEN 'पहला पाठ्यक्रम पूरा'
    WHEN 'foundation_champion' THEN 'नींव चैंपियन'
    WHEN 'fast_learner' THEN 'तेज सीखने वाला'
    WHEN 'consistent_learner' THEN 'नियमित शिक्षार्थी'
    WHEN 'competency_champion' THEN 'दक्षता चैंपियन'
    WHEN 'programme_graduate' THEN 'कार्यक्रम स्नातक'
  END,
  description_hi = CASE code
    WHEN 'first_course' THEN 'विकसित पंचायत पहल में अपना पहला पाठ्यक्रम पूरा करने पर बधाई!'
    WHEN 'foundation_champion' THEN 'आपने सभी 14 अनिवार्य नींव पाठ्यक्रम पूरे कर लिए हैं। अब आप एक नींव चैंपियन हैं!'
    WHEN 'fast_learner' THEN 'आपने केवल एक सप्ताह में 5 पाठ्यक्रम पूरे किए! आपका समर्पण प्रभावशाली है।'
    WHEN 'consistent_learner' THEN 'आपने 7 दिन की सीखने की लकीर बनाए रखी है। सफलता की कुंजी निरंतरता है!'
    WHEN 'competency_champion' THEN 'आपने 5 दक्षताएं अनलॉक की हैं। आप एक मजबूत नेतृत्व प्रोफ़ाइल बना रहे हैं!'
    WHEN 'programme_graduate' THEN 'आपने सभी अनिवार्य पाठ्यक्रम और कम से कम 5 वैकल्पिक पाठ्यक्रम पूरे कर लिए हैं। बधाई, स्नातक!'
  END
WHERE code IN ('first_course', 'foundation_champion', 'fast_learner', 'consistent_learner', 'competency_champion', 'programme_graduate');

-- ============================================
-- 3. SAMPLE GEOGRAPHY DATA (for testing)
-- ============================================

-- Insert sample states
INSERT INTO public.states (code, name_en, name_hi) VALUES
('DL', 'Delhi', 'दिल्ली'),
('HR', 'Haryana', 'हरियाणा'),
('UP', 'Uttar Pradesh', 'उत्तर प्रदेश'),
('RJ', 'Rajasthan', 'राजस्थान'),
('MH', 'Maharashtra', 'महाराष्ट्र'),
('GJ', 'Gujarat', 'गुजरात'),
('OR', 'Odisha', 'ओडिशा'),
('AS', 'Assam', 'असम'),
('AP', 'Andhra Pradesh', 'आंध्र प्रदेश'),
('TS', 'Telangana', 'तेलंगाना')
ON CONFLICT (code) DO NOTHING;

-- Insert sample districts for Delhi (for testing)
INSERT INTO public.districts (state_id, code, name_en, name_hi)
SELECT 
  s.id,
  'DL-' || ROW_NUMBER() OVER (),
  district_name,
  district_name_hi
FROM public.states s
CROSS JOIN (VALUES 
  ('North Delhi', 'उत्तर दिल्ली'),
  ('South Delhi', 'दक्षिण दिल्ली'),
  ('East Delhi', 'पूर्व दिल्ली'),
  ('West Delhi', 'पश्चिम दिल्ली'),
  ('Central Delhi', 'मध्य दिल्ली')
) AS districts(district_name, district_name_hi)
WHERE s.code = 'DL'
ON CONFLICT (code) DO NOTHING;

-- Insert sample blocks for North Delhi (for testing)
INSERT INTO public.blocks (district_id, code, name_en)
SELECT 
  d.id,
  'DL-ND-' || ROW_NUMBER() OVER (),
  block_name
FROM public.districts d
CROSS JOIN (VALUES 
  ('Narela'),
  ('Alipur'),
  ('Badli')
) AS blocks(block_name)
WHERE d.name_en = 'North Delhi'
ON CONFLICT (code) DO NOTHING;

-- Insert sample panchayats for Narela block (for testing)
INSERT INTO public.panchayats (block_id, code, name_en)
SELECT 
  b.id,
  'DL-ND-NRL-' || ROW_NUMBER() OVER (),
  panchayat_name
FROM public.blocks b
CROSS JOIN (VALUES 
  ('Narela Village'),
  ('Holambi Kalan'),
  ('Bankner')
) AS panchayats(panchayat_name)
WHERE b.name_en = 'Narela'
ON CONFLICT (code) DO NOTHING;

-- Note: In production, the client will provide complete geography data for all India
-- This is just sample data for development and testing
