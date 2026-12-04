-- Sample course modules for initial draft (2 courses)

INSERT INTO public.course_modules (
  course_id, module_number, title_en, title_hi, description_en, duration_minutes, display_order
)
SELECT c.id, 1, 'Introduction', 'परिचय',
  'Overview of effective Gram Sabha facilitation for participatory governance.',
  20, 1
FROM public.courses c WHERE c.course_code = 'M01-GRAM-SABHA'
ON CONFLICT (course_id, module_number) DO NOTHING;

INSERT INTO public.course_modules (
  course_id, module_number, title_en, title_hi, description_en, duration_minutes, display_order
)
SELECT c.id, 2, 'Planning the Sabha', 'सभा की योजना',
  'Steps to plan and prepare for a productive Gram Sabha meeting.',
  25, 2
FROM public.courses c WHERE c.course_code = 'M01-GRAM-SABHA'
ON CONFLICT (course_id, module_number) DO NOTHING;

INSERT INTO public.course_modules (
  course_id, module_number, title_en, title_hi, description_en, duration_minutes, display_order
)
SELECT c.id, 1, 'GPDP Basics', 'जीपीडीपी की मूल बातें',
  'Understanding the Gram Panchayat Development Plan framework.',
  30, 1
FROM public.courses c WHERE c.course_code = 'M02-GPDP'
ON CONFLICT (course_id, module_number) DO NOTHING;

INSERT INTO public.course_modules (
  course_id, module_number, title_en, title_hi, description_en, duration_minutes, display_order
)
SELECT c.id, 2, 'Preparing the Plan', 'योजना की तैयारी',
  'How to prepare a comprehensive GPDP with community participation.',
  35, 2
FROM public.courses c WHERE c.course_code = 'M02-GPDP'
ON CONFLICT (course_id, module_number) DO NOTHING;

-- Sample assessments (pre/post test shells)
INSERT INTO public.assessments (course_id, type, title_en, questions_json, passing_score)
SELECT c.id, 'pre_test', 'Pre-Test',
  '{"questions":[{"id":1,"text_en":"What is the primary purpose of Gram Sabha?","options":[{"id":"a","text_en":"Budget approval only"},{"id":"b","text_en":"Participatory governance"},{"id":"c","text_en":"Election campaigning"}],"correct_option":"b"}]}'::jsonb,
  70
FROM public.courses c WHERE c.course_code = 'M01-GRAM-SABHA'
ON CONFLICT (course_id, type) DO NOTHING;

INSERT INTO public.assessments (course_id, type, title_en, questions_json, passing_score)
SELECT c.id, 'post_test', 'Post-Test',
  '{"questions":[{"id":1,"text_en":"Which is key to effective Gram Sabha?","options":[{"id":"a","text_en":"Community participation"},{"id":"b","text_en":"Skipping agenda"},{"id":"c","text_en":"One-way communication"}],"correct_option":"a"}]}'::jsonb,
  70
FROM public.courses c WHERE c.course_code = 'M01-GRAM-SABHA'
ON CONFLICT (course_id, type) DO NOTHING;
