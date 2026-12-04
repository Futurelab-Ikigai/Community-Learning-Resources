-- Community Learning Resource Core Schema Migration
-- Creates tables for competency-based learning with multilingual support and geography tracking

-- ============================================
-- 1. GEOGRAPHY MASTER DATA
-- ============================================

CREATE TABLE IF NOT EXISTS public.states (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(2) UNIQUE NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  name_hi VARCHAR(100),
  name_gu VARCHAR(100),
  name_or VARCHAR(100),
  name_as VARCHAR(100),
  name_te VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.districts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  state_id UUID REFERENCES public.states(id) ON DELETE CASCADE NOT NULL,
  code VARCHAR(10) UNIQUE NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  name_hi VARCHAR(100),
  name_gu VARCHAR(100),
  name_or VARCHAR(100),
  name_as VARCHAR(100),
  name_te VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  district_id UUID REFERENCES public.districts(id) ON DELETE CASCADE NOT NULL,
  code VARCHAR(15) UNIQUE NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  name_hi VARCHAR(100),
  name_gu VARCHAR(100),
  name_or VARCHAR(100),
  name_as VARCHAR(100),
  name_te VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.panchayats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  block_id UUID REFERENCES public.blocks(id) ON DELETE CASCADE NOT NULL,
  code VARCHAR(20) UNIQUE NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  name_hi VARCHAR(100),
  name_gu VARCHAR(100),
  name_or VARCHAR(100),
  name_as VARCHAR(100),
  name_te VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Indexes for geography lookups
CREATE INDEX IF NOT EXISTS idx_districts_state_id ON public.districts(state_id);
CREATE INDEX IF NOT EXISTS idx_blocks_district_id ON public.blocks(district_id);
CREATE INDEX IF NOT EXISTS idx_panchayats_block_id ON public.panchayats(block_id);

-- ============================================
-- 2. EXTENDED USER PROFILES
-- ============================================

-- Extend existing profiles table with platform-specific fields
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS phone VARCHAR(15),
ADD COLUMN IF NOT EXISTS preferred_language VARCHAR(2) DEFAULT 'en' CHECK (preferred_language IN ('en', 'hi', 'gu', 'or', 'as', 'te')),
ADD COLUMN IF NOT EXISTS state_id UUID REFERENCES public.states(id),
ADD COLUMN IF NOT EXISTS district_id UUID REFERENCES public.districts(id),
ADD COLUMN IF NOT EXISTS block_id UUID REFERENCES public.blocks(id),
ADD COLUMN IF NOT EXISTS panchayat_id UUID REFERENCES public.panchayats(id),
ADD COLUMN IF NOT EXISTS designation VARCHAR(100),
ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS language_selected_at TIMESTAMP WITH TIME ZONE;

-- Index for geography-based queries
CREATE INDEX IF NOT EXISTS idx_profiles_state ON public.profiles(state_id);
CREATE INDEX IF NOT EXISTS idx_profiles_district ON public.profiles(district_id);
CREATE INDEX IF NOT EXISTS idx_profiles_block ON public.profiles(block_id);
CREATE INDEX IF NOT EXISTS idx_profiles_panchayat ON public.profiles(panchayat_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- ============================================
-- 3. COMPETENCIES
-- ============================================

CREATE TABLE IF NOT EXISTS public.competencies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(50) UNIQUE NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  name_hi VARCHAR(100),
  name_gu VARCHAR(100),
  name_or VARCHAR(100),
  name_as VARCHAR(100),
  name_te VARCHAR(100),
  description_en TEXT,
  description_hi TEXT,
  description_gu TEXT,
  description_or TEXT,
  description_as TEXT,
  description_te TEXT,
  category VARCHAR(50) CHECK (category IN ('leadership', 'governance', 'functional')) NOT NULL,
  icon_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ============================================
-- 4. COURSES
-- ============================================

CREATE TABLE IF NOT EXISTS public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_code VARCHAR(50) UNIQUE NOT NULL,
  title_en VARCHAR(200) NOT NULL,
  title_hi VARCHAR(200),
  title_gu VARCHAR(200),
  title_or VARCHAR(200),
  title_as VARCHAR(200),
  title_te VARCHAR(200),
  description_en TEXT,
  description_hi TEXT,
  description_gu TEXT,
  description_or TEXT,
  description_as TEXT,
  description_te TEXT,
  category VARCHAR(20) CHECK (category IN ('mandatory', 'elective')) NOT NULL,
  functional_area VARCHAR(100),
  duration_hours INTEGER DEFAULT 0,
  thumbnail_url TEXT,
  intro_video_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Index for course queries
CREATE INDEX IF NOT EXISTS idx_courses_category ON public.courses(category);
CREATE INDEX IF NOT EXISTS idx_courses_active ON public.courses(is_active);
CREATE INDEX IF NOT EXISTS idx_courses_display_order ON public.courses(display_order);

-- ============================================
-- 5. COURSE-COMPETENCY MAPPING
-- ============================================

CREATE TABLE IF NOT EXISTS public.course_competencies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
  competency_id UUID REFERENCES public.competencies(id) ON DELETE CASCADE NOT NULL,
  weight DECIMAL(3,2) DEFAULT 1.00 CHECK (weight > 0 AND weight <= 1),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(course_id, competency_id)
);

-- Indexes for mapping lookups
CREATE INDEX IF NOT EXISTS idx_course_competencies_course ON public.course_competencies(course_id);
CREATE INDEX IF NOT EXISTS idx_course_competencies_competency ON public.course_competencies(competency_id);

-- ============================================
-- 6. COURSE MODULES
-- ============================================

CREATE TABLE IF NOT EXISTS public.course_modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
  module_number INTEGER NOT NULL,
  title_en VARCHAR(200) NOT NULL,
  title_hi VARCHAR(200),
  title_gu VARCHAR(200),
  title_or VARCHAR(200),
  title_as VARCHAR(200),
  title_te VARCHAR(200),
  description_en TEXT,
  description_hi TEXT,
  description_gu TEXT,
  description_or TEXT,
  description_as TEXT,
  description_te TEXT,
  video_url TEXT,
  reading_material_url TEXT,
  podcast_url TEXT,
  additional_resources_json JSONB DEFAULT '[]',
  duration_minutes INTEGER DEFAULT 0,
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(course_id, module_number)
);

-- Index for module lookups
CREATE INDEX IF NOT EXISTS idx_course_modules_course ON public.course_modules(course_id, display_order);

-- ============================================
-- 7. ASSESSMENTS
-- ============================================

CREATE TABLE IF NOT EXISTS public.assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
  type VARCHAR(20) CHECK (type IN ('pre_test', 'post_test')) NOT NULL,
  title_en VARCHAR(200) NOT NULL,
  title_hi VARCHAR(200),
  title_gu VARCHAR(200),
  title_or VARCHAR(200),
  title_as VARCHAR(200),
  title_te VARCHAR(200),
  instructions_en TEXT,
  instructions_hi TEXT,
  instructions_gu TEXT,
  instructions_or TEXT,
  instructions_as TEXT,
  instructions_te TEXT,
  questions_json JSONB NOT NULL,
  passing_score INTEGER DEFAULT 70 CHECK (passing_score >= 0 AND passing_score <= 100),
  time_limit_minutes INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(course_id, type)
);

-- Index for assessment lookups
CREATE INDEX IF NOT EXISTS idx_assessments_course ON public.assessments(course_id);

-- ============================================
-- 8. USER COURSE PROGRESS
-- ============================================

CREATE TABLE IF NOT EXISTS public.user_course_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
  status VARCHAR(20) CHECK (status IN ('not_started', 'in_progress', 'completed')) DEFAULT 'not_started',
  pre_test_score INTEGER CHECK (pre_test_score >= 0 AND pre_test_score <= 100),
  pre_test_attempts INTEGER DEFAULT 0,
  pre_test_completed_at TIMESTAMP WITH TIME ZONE,
  post_test_score INTEGER CHECK (post_test_score >= 0 AND post_test_score <= 100),
  post_test_attempts INTEGER DEFAULT 0,
  post_test_completed_at TIMESTAMP WITH TIME ZONE,
  learning_time_minutes INTEGER DEFAULT 0,
  completion_date TIMESTAMP WITH TIME ZONE,
  certificate_url TEXT,
  certificate_generated_at TIMESTAMP WITH TIME ZONE,
  last_accessed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, course_id)
);

-- Indexes for progress tracking
CREATE INDEX IF NOT EXISTS idx_user_course_progress_user ON public.user_course_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_course_progress_course ON public.user_course_progress(course_id);
CREATE INDEX IF NOT EXISTS idx_user_course_progress_status ON public.user_course_progress(status);

-- ============================================
-- 9. USER MODULE PROGRESS
-- ============================================

CREATE TABLE IF NOT EXISTS public.user_module_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  module_id UUID REFERENCES public.course_modules(id) ON DELETE CASCADE NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  time_spent_minutes INTEGER DEFAULT 0,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, module_id)
);

-- Index for module progress
CREATE INDEX IF NOT EXISTS idx_user_module_progress_user ON public.user_module_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_module_progress_module ON public.user_module_progress(module_id);

-- ============================================
-- 10. USER COMPETENCY PROGRESS
-- ============================================

CREATE TABLE IF NOT EXISTS public.user_competencies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  competency_id UUID REFERENCES public.competencies(id) ON DELETE CASCADE NOT NULL,
  courses_completed INTEGER DEFAULT 0,
  courses_required INTEGER DEFAULT 0,
  progress_percentage DECIMAL(5,2) DEFAULT 0.00 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
  unlocked BOOLEAN DEFAULT FALSE,
  unlocked_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, competency_id)
);

-- Index for competency progress
CREATE INDEX IF NOT EXISTS idx_user_competencies_user ON public.user_competencies(user_id);
CREATE INDEX IF NOT EXISTS idx_user_competencies_competency ON public.user_competencies(competency_id);
CREATE INDEX IF NOT EXISTS idx_user_competencies_unlocked ON public.user_competencies(unlocked);

-- ============================================
-- 11. BADGES
-- ============================================

CREATE TABLE IF NOT EXISTS public.badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(50) UNIQUE NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  name_hi VARCHAR(100),
  name_gu VARCHAR(100),
  name_or VARCHAR(100),
  name_as VARCHAR(100),
  name_te VARCHAR(100),
  description_en TEXT,
  description_hi TEXT,
  description_gu TEXT,
  description_or TEXT,
  description_as TEXT,
  description_te TEXT,
  criteria_json JSONB NOT NULL,
  icon_url TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  badge_id UUID REFERENCES public.badges(id) ON DELETE CASCADE NOT NULL,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, badge_id)
);

-- Indexes for badges
CREATE INDEX IF NOT EXISTS idx_user_badges_user ON public.user_badges(user_id);
CREATE INDEX IF NOT EXISTS idx_user_badges_badge ON public.user_badges(badge_id);

-- ============================================
-- 12. LEARNING ANALYTICS
-- ============================================

CREATE TABLE IF NOT EXISTS public.user_learning_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  total_courses_completed INTEGER DEFAULT 0,
  mandatory_courses_completed INTEGER DEFAULT 0,
  elective_courses_completed INTEGER DEFAULT 0,
  total_learning_minutes INTEGER DEFAULT 0,
  competencies_unlocked INTEGER DEFAULT 0,
  badges_earned INTEGER DEFAULT 0,
  current_streak_days INTEGER DEFAULT 0,
  longest_streak_days INTEGER DEFAULT 0,
  last_activity_date DATE,
  average_assessment_score DECIMAL(5,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Index for analytics
CREATE INDEX IF NOT EXISTS idx_user_learning_analytics_user ON public.user_learning_analytics(user_id);

-- ============================================
-- 13. COURSE FEEDBACK
-- ============================================

CREATE TABLE IF NOT EXISTS public.course_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  feedback_text TEXT,
  would_recommend BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, course_id)
);

-- Index for feedback
CREATE INDEX IF NOT EXISTS idx_course_feedback_course ON public.course_feedback(course_id);

-- ============================================
-- 14. RLS POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE public.states ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.districts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.panchayats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.competencies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_competencies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_course_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_module_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_competencies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_learning_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_feedback ENABLE ROW LEVEL SECURITY;

-- Geography tables (read-only for authenticated users)
CREATE POLICY "Geography read access for authenticated users" ON public.states FOR SELECT TO authenticated USING (true);
CREATE POLICY "Geography read access for authenticated users" ON public.districts FOR SELECT TO authenticated USING (true);
CREATE POLICY "Geography read access for authenticated users" ON public.blocks FOR SELECT TO authenticated USING (true);
CREATE POLICY "Geography read access for authenticated users" ON public.panchayats FOR SELECT TO authenticated USING (true);

-- Competencies (read-only for authenticated users)
CREATE POLICY "Competencies read access" ON public.competencies FOR SELECT TO authenticated USING (true);

-- Courses (read-only for authenticated users)
CREATE POLICY "Courses read access" ON public.courses FOR SELECT TO authenticated USING (is_active = true);
CREATE POLICY "Course modules read access" ON public.course_modules FOR SELECT TO authenticated USING (true);
CREATE POLICY "Assessments read access" ON public.assessments FOR SELECT TO authenticated USING (true);
CREATE POLICY "Course competencies read access" ON public.course_competencies FOR SELECT TO authenticated USING (true);

-- User progress (users can only see their own)
CREATE POLICY "Users can view own course progress" ON public.user_course_progress FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own course progress" ON public.user_course_progress FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own course progress" ON public.user_course_progress FOR UPDATE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can view own module progress" ON public.user_module_progress FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own module progress" ON public.user_module_progress FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own module progress" ON public.user_module_progress FOR UPDATE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can view own competency progress" ON public.user_competencies FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can view own badges" ON public.user_badges FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can view own analytics" ON public.user_learning_analytics FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can view own feedback" ON public.course_feedback FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own feedback" ON public.course_feedback FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

-- Badges (read-only)
CREATE POLICY "Badges read access" ON public.badges FOR SELECT TO authenticated USING (is_active = true);

-- Admin policies (admins can see everything)
CREATE POLICY "Admins can view all course progress" ON public.user_course_progress FOR SELECT TO authenticated 
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can view all module progress" ON public.user_module_progress FOR SELECT TO authenticated 
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can view all competency progress" ON public.user_competencies FOR SELECT TO authenticated 
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can view all analytics" ON public.user_learning_analytics FOR SELECT TO authenticated 
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can view all feedback" ON public.course_feedback FOR SELECT TO authenticated 
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));
