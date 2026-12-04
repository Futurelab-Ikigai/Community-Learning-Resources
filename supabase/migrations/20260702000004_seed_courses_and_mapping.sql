-- Community Learning Resource Courses and Course-Competency Mapping
-- Seeds the 40 courses (14 mandatory + 26 elective) and their competency mappings

-- ============================================
-- 1. SEED MANDATORY COURSES (14 courses)
-- ============================================

-- Course 1: Gram Sabha
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M01-GRAM-SABHA', 
 'Facilitating Effective Gram Sabha',
 'Learn to conduct effective Gram Sabhas for participatory governance and community engagement.',
 'mandatory',
 'Participatory Governance',
 3,
 1)
ON CONFLICT (course_code) DO NOTHING;

-- Course 2: GPDP
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M02-GPDP', 
 'Gram Panchayat Development Plan (GPDP)',
 'Master the process of creating comprehensive Gram Panchayat Development Plans.',
 'mandatory',
 'Planning & Governance',
 4,
 2)
ON CONFLICT (course_code) DO NOTHING;

-- Course 3: Financial Management
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M03-FIN-MGMT', 
 'Financial Management in Gram Panchayats',
 'Understand financial planning, budgeting, and management for effective Panchayat governance.',
 'mandatory',
 'Financial Governance',
 4,
 3)
ON CONFLICT (course_code) DO NOTHING;

-- Course 4: Own Source Revenue
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M04-OSR', 
 'Own Source Revenue (OSR)',
 'Learn strategies to generate and manage own source revenue for Panchayat development.',
 'mandatory',
 'Financial Governance',
 3,
 4)
ON CONFLICT (course_code) DO NOTHING;

-- Course 5: Scheme Convergence
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M05-SCHEME-CONV', 
 'Scheme Convergence',
 'Master the art of converging multiple government schemes for maximum community impact.',
 'mandatory',
 'Governance & Coordination',
 3,
 5)
ON CONFLICT (course_code) DO NOTHING;

-- Course 6: Data-Based Decision Making
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M06-DATA-DECISION', 
 'Data-Based Decision Making',
 'Learn to use data and evidence for informed decision-making in Panchayat governance.',
 'mandatory',
 'Governance & Planning',
 3,
 6)
ON CONFLICT (course_code) DO NOTHING;

-- Course 7: Panchayat Advancement Index
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M07-PAI', 
 'Panchayat Advancement Index (PAI)',
 'Understand and utilize the PAI framework for tracking Panchayat development performance.',
 'mandatory',
 'Governance Performance',
 2,
 7)
ON CONFLICT (course_code) DO NOTHING;

-- Course 8: LSDGs
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M08-LSDG', 
 'Localised Sustainable Development Goals (LSDGs)',
 'Learn to localize and implement Sustainable Development Goals at the Panchayat level.',
 'mandatory',
 'Development Planning',
 3,
 8)
ON CONFLICT (course_code) DO NOTHING;

-- Course 9: Functioning of Committees
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M09-COMMITTEES', 
 'Functioning of Committees in Gram Panchayat',
 'Understand the role and functioning of various Panchayat committees for effective governance.',
 'mandatory',
 'Institutional Governance',
 3,
 9)
ON CONFLICT (course_code) DO NOTHING;

-- Course 10: Digital Tools
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M10-DIGITAL-TOOLS', 
 'Digital Tools for Panchayat Governance',
 'Master digital tools and platforms for efficient Panchayat administration and service delivery.',
 'mandatory',
 'Digital Governance',
 3,
 10)
ON CONFLICT (course_code) DO NOTHING;

-- Course 11: PESA Self-Governance
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M11-PESA', 
 'Enhancing Self-Governance in PESA Areas',
 'Learn about PESA provisions and enhancing self-governance in tribal areas.',
 'mandatory',
 'Inclusive Governance',
 3,
 11)
ON CONFLICT (course_code) DO NOTHING;

-- Course 12: Climate Resilient GP
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M12-CLIMATE', 
 'Climate Resilient Gram Panchayat',
 'Build knowledge on climate adaptation and creating resilient Panchayats.',
 'mandatory',
 'Climate & Resilience',
 3,
 12)
ON CONFLICT (course_code) DO NOTHING;

-- Course 13: Waste Management
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M13-WASTE-MGMT', 
 'Waste Management and Sanitation Governance',
 'Learn effective waste management and sanitation strategies for Panchayats.',
 'mandatory',
 'Service Delivery',
 2,
 13)
ON CONFLICT (course_code) DO NOTHING;

-- Course 14: Conflict Management
INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order)
VALUES 
('M14-CONFLICT', 
 'Conflict Management and Community Resolution',
 'Develop skills to manage and resolve community conflicts effectively.',
 'mandatory',
 'Community Engagement',
 2,
 14)
ON CONFLICT (course_code) DO NOTHING;

-- ============================================
-- 2. SEED ELECTIVE COURSES (26 courses)
-- ============================================

INSERT INTO public.courses (course_code, title_en, description_en, category, functional_area, duration_hours, display_order) VALUES
('E01-GROWTH-MINDSET', 'Growth Mindset for Panchayat Leadership and Development', 'Develop a growth mindset for effective leadership and continuous improvement.', 'elective', 'Leadership Development', 2, 15),
('E02-ETHICAL-LEAD', 'Ethical Leadership and Building Public Trust', 'Build ethical leadership practices and establish public trust.', 'elective', 'Ethical Governance', 3, 16),
('E03-LEAD-CHANGE', 'Leading Change for Panchayat Transformation', 'Learn to lead transformational change in Panchayat governance.', 'elective', 'Change Management', 3, 17),
('E04-RESILIENCE', 'Building Personal Resilience and Well-being as a Local Leader', 'Develop personal resilience and maintain well-being as a community leader.', 'elective', 'Leadership Development', 2, 18),
('E05-VISION', 'Creating a Vision for a Viksit Panchayat', 'Create and articulate a compelling vision for Panchayat development.', 'elective', 'Visioning & Leadership', 2, 19),
('E06-LISTENING', 'Active Listening for Participatory Governance', 'Master active listening skills for effective community engagement.', 'elective', 'Community Engagement', 2, 20),
('E07-INFLUENCE', 'Influence Without Authority in Local Governance', 'Learn to influence stakeholders without formal authority.', 'elective', 'Stakeholder Management', 2, 21),
('E08-NEGOTIATION', 'Negotiation and Consensus Building for Panchayat Leaders', 'Develop negotiation and consensus-building skills.', 'elective', 'Stakeholder Management', 3, 22),
('E09-MOBILISATION', 'Community Mobilisation for Development Outcomes', 'Learn strategies for mobilizing community participation in development.', 'elective', 'Community Leadership', 3, 23),
('E10-STAKEHOLDER', 'Stakeholder Engagement and Collaborative Governance', 'Master stakeholder engagement for collaborative governance.', 'elective', 'Governance & Partnerships', 3, 24),
('E11-PARTNERSHIPS', 'Building Partnerships for Panchayat Development', 'Build effective partnerships with government and non-government actors.', 'elective', 'Governance & Partnerships', 3, 25),
('E12-YOUTH-LEAD', 'Youth Leadership and Civic Participation in Panchayats', 'Engage youth in Panchayat governance and civic participation.', 'elective', 'Citizen Participation', 2, 26),
('E13-CITIZEN-NEEDS', 'Understanding Citizen Needs and Aspirations', 'Develop skills to understand and respond to citizen needs.', 'elective', 'Citizen-Centric Governance', 2, 27),
('E14-SERVICE-DELIVERY', 'Citizen-Centric Service Delivery and Responsive Governance', 'Build responsive, citizen-centric service delivery systems.', 'elective', 'Service Delivery', 3, 28),
('E15-GRIEVANCE', 'Grievance Redressal and Citizen Complaint Management', 'Learn effective grievance redressal mechanisms.', 'elective', 'Citizen Services', 2, 29),
('E16-SOCIAL-AUDIT', 'Social Audit and Community Accountability', 'Implement social audit processes for transparency and accountability.', 'elective', 'Accountability & Transparency', 3, 30),
('E17-GOOD-GOV', 'Transparency, Accountability and Good Governance Practices', 'Understand and implement good governance principles.', 'elective', 'Governance & Ethics', 3, 31),
('E18-AUDIT-READY', 'Audit Readiness and Financial Compliance for Panchayats', 'Prepare for audits and ensure financial compliance.', 'elective', 'Financial Governance', 3, 32),
('E19-EXPENDITURE', 'Public Expenditure Tracking and Financial Accountability', 'Track public expenditure and ensure financial accountability.', 'elective', 'Financial Governance', 2, 33),
('E20-RECORDS', 'Record Management and Documentation Excellence', 'Establish excellent record management and documentation systems.', 'elective', 'Administrative Management', 2, 34),
('E21-RESOURCE-MOB', 'Resource Mobilisation Beyond Government Funds', 'Learn to mobilize resources beyond government funding sources.', 'elective', 'Resource Mobilisation', 2, 35),
('E22-PUBLIC-WORKS', 'Monitoring Public Works and Community Assets', 'Monitor and manage public works and community assets effectively.', 'elective', 'Project Management', 2, 36),
('E23-QUALITY', 'Quality Assurance in Panchayat Development Projects', 'Ensure quality in Panchayat development project execution.', 'elective', 'Project Management', 2, 37),
('E24-ASSETS', 'Managing Panchayat Assets for Long-Term Community Benefit', 'Manage Panchayat assets for sustainable community benefit.', 'elective', 'Asset Management', 2, 38),
('E25-DISASTER', 'Disaster Preparedness and Resilient Panchayat Development', 'Build disaster preparedness and resilience in Panchayats.', 'elective', 'Disaster Management', 3, 39),
('E26-AI-DIGITAL', 'AI, Digital Innovation and Future-Ready Panchayat Governance', 'Explore AI and digital innovation for future-ready governance.', 'elective', 'Future Governance', 3, 40)
ON CONFLICT (course_code) DO NOTHING;

-- ============================================
-- 3. COURSE-TO-COMPETENCY MAPPING
-- ============================================

-- Function to map courses to competencies
CREATE OR REPLACE FUNCTION map_course_to_competency(
  p_course_code VARCHAR,
  p_competency_codes TEXT[]
)
RETURNS VOID
LANGUAGE plpgsql
AS $$
DECLARE
  v_course_id UUID;
  v_competency_code TEXT;
  v_competency_id UUID;
BEGIN
  -- Get course ID
  SELECT id INTO v_course_id FROM public.courses WHERE course_code = p_course_code;
  
  IF v_course_id IS NULL THEN
    RAISE NOTICE 'Course not found: %', p_course_code;
    RETURN;
  END IF;
  
  -- Map each competency
  FOREACH v_competency_code IN ARRAY p_competency_codes
  LOOP
    SELECT id INTO v_competency_id FROM public.competencies WHERE code = v_competency_code;
    
    IF v_competency_id IS NOT NULL THEN
      INSERT INTO public.course_competencies (course_id, competency_id, weight)
      VALUES (v_course_id, v_competency_id, 1.0)
      ON CONFLICT (course_id, competency_id) DO NOTHING;
    ELSE
      RAISE NOTICE 'Competency not found: %', v_competency_code;
    END IF;
  END LOOP;
END;
$$;

-- Map mandatory courses to competencies (based on PDF table)
SELECT map_course_to_competency('M01-GRAM-SABHA', ARRAY['communication', 'collaborative_leadership', 'service_orientation']);
SELECT map_course_to_competency('M02-GPDP', ARRAY['strategic_leadership', 'decision_making', 'project_management']);
SELECT map_course_to_competency('M03-FIN-MGMT', ARRAY['financial_management', 'decision_making']);
SELECT map_course_to_competency('M04-OSR', ARRAY['financial_management', 'strategic_leadership']);
SELECT map_course_to_competency('M05-SCHEME-CONV', ARRAY['collaborative_leadership', 'policy_implementation']);
SELECT map_course_to_competency('M06-DATA-DECISION', ARRAY['decision_making', 'strategic_leadership']);
SELECT map_course_to_competency('M07-PAI', ARRAY['strategic_leadership', 'decision_making']);
SELECT map_course_to_competency('M08-LSDG', ARRAY['strategic_leadership', 'project_management']);
SELECT map_course_to_competency('M09-COMMITTEES', ARRAY['collaborative_leadership', 'communication']);
SELECT map_course_to_competency('M10-DIGITAL-TOOLS', ARRAY['policy_implementation', 'decision_making']);
SELECT map_course_to_competency('M11-PESA', ARRAY['collaborative_leadership', 'communication']);
SELECT map_course_to_competency('M12-CLIMATE', ARRAY['strategic_leadership', 'project_management']);
SELECT map_course_to_competency('M13-WASTE-MGMT', ARRAY['project_management', 'service_orientation']);
SELECT map_course_to_competency('M14-CONFLICT', ARRAY['conflict_management', 'communication']);

-- Map elective courses to competencies
SELECT map_course_to_competency('E01-GROWTH-MINDSET', ARRAY['strategic_leadership', 'decision_making']);
SELECT map_course_to_competency('E02-ETHICAL-LEAD', ARRAY['service_orientation', 'strategic_leadership']);
SELECT map_course_to_competency('E03-LEAD-CHANGE', ARRAY['strategic_leadership', 'collaborative_leadership']);
SELECT map_course_to_competency('E04-RESILIENCE', ARRAY['strategic_leadership']);
SELECT map_course_to_competency('E05-VISION', ARRAY['strategic_leadership', 'decision_making']);
SELECT map_course_to_competency('E06-LISTENING', ARRAY['communication', 'service_orientation']);
SELECT map_course_to_competency('E07-INFLUENCE', ARRAY['influencing_negotiation', 'collaborative_leadership']);
SELECT map_course_to_competency('E08-NEGOTIATION', ARRAY['influencing_negotiation', 'conflict_management']);
SELECT map_course_to_competency('E09-MOBILISATION', ARRAY['communication', 'collaborative_leadership']);
SELECT map_course_to_competency('E10-STAKEHOLDER', ARRAY['collaborative_leadership', 'communication']);
SELECT map_course_to_competency('E11-PARTNERSHIPS', ARRAY['collaborative_leadership', 'influencing_negotiation']);
SELECT map_course_to_competency('E12-YOUTH-LEAD', ARRAY['communication', 'collaborative_leadership']);
SELECT map_course_to_competency('E13-CITIZEN-NEEDS', ARRAY['service_orientation', 'communication']);
SELECT map_course_to_competency('E14-SERVICE-DELIVERY', ARRAY['service_orientation', 'grievance_redressal']);
SELECT map_course_to_competency('E15-GRIEVANCE', ARRAY['grievance_redressal', 'service_orientation']);
SELECT map_course_to_competency('E16-SOCIAL-AUDIT', ARRAY['communication', 'collaborative_leadership']);
SELECT map_course_to_competency('E17-GOOD-GOV', ARRAY['service_orientation', 'strategic_leadership']);
SELECT map_course_to_competency('E18-AUDIT-READY', ARRAY['financial_management', 'policy_implementation']);
SELECT map_course_to_competency('E19-EXPENDITURE', ARRAY['financial_management', 'decision_making']);
SELECT map_course_to_competency('E20-RECORDS', ARRAY['policy_implementation', 'decision_making']);
SELECT map_course_to_competency('E21-RESOURCE-MOB', ARRAY['financial_management', 'influencing_negotiation']);
SELECT map_course_to_competency('E22-PUBLIC-WORKS', ARRAY['project_management', 'decision_making']);
SELECT map_course_to_competency('E23-QUALITY', ARRAY['project_management', 'decision_making']);
SELECT map_course_to_competency('E24-ASSETS', ARRAY['project_management', 'strategic_leadership']);
SELECT map_course_to_competency('E25-DISASTER', ARRAY['strategic_leadership', 'project_management']);
SELECT map_course_to_competency('E26-AI-DIGITAL', ARRAY['strategic_leadership', 'decision_making', 'policy_implementation']);

-- Drop the helper function
DROP FUNCTION map_course_to_competency(VARCHAR, TEXT[]);

-- ============================================
-- 4. VERIFICATION QUERY
-- ============================================

-- Verify the mapping
DO $$
DECLARE
  v_total_courses INTEGER;
  v_mandatory_courses INTEGER;
  v_elective_courses INTEGER;
  v_total_mappings INTEGER;
BEGIN
  SELECT COUNT(*) INTO v_total_courses FROM public.courses;
  SELECT COUNT(*) INTO v_mandatory_courses FROM public.courses WHERE category = 'mandatory';
  SELECT COUNT(*) INTO v_elective_courses FROM public.courses WHERE category = 'elective';
  SELECT COUNT(*) INTO v_total_mappings FROM public.course_competencies;
  
  RAISE NOTICE '========================================';
  RAISE NOTICE 'Community Learning Resource Course Setup Complete';
  RAISE NOTICE '========================================';
  RAISE NOTICE 'Total Courses: %', v_total_courses;
  RAISE NOTICE 'Mandatory Courses: %', v_mandatory_courses;
  RAISE NOTICE 'Elective Courses: %', v_elective_courses;
  RAISE NOTICE 'Course-Competency Mappings: %', v_total_mappings;
  RAISE NOTICE '========================================';
END $$;
