-- Community Learning Resource Database Functions and Triggers
-- Handles automatic competency progress calculation and analytics updates

-- ============================================
-- 1. FUNCTION: Calculate Competency Progress
-- ============================================

CREATE OR REPLACE FUNCTION public.calculate_competency_progress(p_user_id UUID, p_competency_id UUID)
RETURNS TABLE (
  courses_completed INTEGER,
  courses_required INTEGER,
  progress_percentage DECIMAL(5,2),
  unlocked BOOLEAN
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_courses_required INTEGER;
  v_courses_completed INTEGER;
  v_progress DECIMAL(5,2);
  v_unlocked BOOLEAN;
BEGIN
  -- Count total courses required for this competency
  SELECT COUNT(DISTINCT cc.course_id)
  INTO v_courses_required
  FROM public.course_competencies cc
  WHERE cc.competency_id = p_competency_id;

  -- Count completed courses for this competency by this user
  SELECT COUNT(DISTINCT cc.course_id)
  INTO v_courses_completed
  FROM public.course_competencies cc
  INNER JOIN public.user_course_progress ucp ON cc.course_id = ucp.course_id
  WHERE cc.competency_id = p_competency_id
    AND ucp.user_id = p_user_id
    AND ucp.status = 'completed';

  -- Calculate progress percentage
  IF v_courses_required > 0 THEN
    v_progress := (v_courses_completed::DECIMAL / v_courses_required::DECIMAL) * 100;
  ELSE
    v_progress := 0;
  END IF;

  -- Check if unlocked (100% complete)
  v_unlocked := (v_progress >= 100);

  RETURN QUERY SELECT v_courses_completed, v_courses_required, v_progress, v_unlocked;
END;
$$;

-- ============================================
-- 2. FUNCTION: Update User Competency Progress
-- ============================================

CREATE OR REPLACE FUNCTION public.update_user_competency_progress(p_user_id UUID, p_course_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_competency_id UUID;
  v_result RECORD;
BEGIN
  -- Loop through all competencies linked to this course
  FOR v_competency_id IN 
    SELECT competency_id FROM public.course_competencies WHERE course_id = p_course_id
  LOOP
    -- Calculate progress for this competency
    SELECT * INTO v_result FROM public.calculate_competency_progress(p_user_id, v_competency_id);
    
    -- Upsert user competency record
    INSERT INTO public.user_competencies (
      user_id, 
      competency_id, 
      courses_completed, 
      courses_required, 
      progress_percentage, 
      unlocked,
      unlocked_at,
      updated_at
    )
    VALUES (
      p_user_id,
      v_competency_id,
      v_result.courses_completed,
      v_result.courses_required,
      v_result.progress_percentage,
      v_result.unlocked,
      CASE WHEN v_result.unlocked THEN timezone('utc'::text, now()) ELSE NULL END,
      timezone('utc'::text, now())
    )
    ON CONFLICT (user_id, competency_id) 
    DO UPDATE SET
      courses_completed = EXCLUDED.courses_completed,
      courses_required = EXCLUDED.courses_required,
      progress_percentage = EXCLUDED.progress_percentage,
      unlocked = EXCLUDED.unlocked,
      unlocked_at = CASE 
        WHEN EXCLUDED.unlocked AND public.user_competencies.unlocked_at IS NULL 
        THEN timezone('utc'::text, now())
        ELSE public.user_competencies.unlocked_at
      END,
      updated_at = timezone('utc'::text, now());
  END LOOP;
END;
$$;

-- ============================================
-- 3. FUNCTION: Update User Learning Analytics
-- ============================================

CREATE OR REPLACE FUNCTION public.update_user_learning_analytics(p_user_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_total_courses INTEGER;
  v_mandatory_courses INTEGER;
  v_elective_courses INTEGER;
  v_total_minutes INTEGER;
  v_competencies_unlocked INTEGER;
  v_badges_earned INTEGER;
  v_avg_score DECIMAL(5,2);
BEGIN
  -- Count total completed courses
  SELECT COUNT(*)
  INTO v_total_courses
  FROM public.user_course_progress
  WHERE user_id = p_user_id AND status = 'completed';

  -- Count mandatory courses completed
  SELECT COUNT(*)
  INTO v_mandatory_courses
  FROM public.user_course_progress ucp
  INNER JOIN public.courses c ON ucp.course_id = c.id
  WHERE ucp.user_id = p_user_id 
    AND ucp.status = 'completed'
    AND c.category = 'mandatory';

  -- Count elective courses completed
  SELECT COUNT(*)
  INTO v_elective_courses
  FROM public.user_course_progress ucp
  INNER JOIN public.courses c ON ucp.course_id = c.id
  WHERE ucp.user_id = p_user_id 
    AND ucp.status = 'completed'
    AND c.category = 'elective';

  -- Sum total learning time
  SELECT COALESCE(SUM(learning_time_minutes), 0)
  INTO v_total_minutes
  FROM public.user_course_progress
  WHERE user_id = p_user_id;

  -- Count unlocked competencies
  SELECT COUNT(*)
  INTO v_competencies_unlocked
  FROM public.user_competencies
  WHERE user_id = p_user_id AND unlocked = true;

  -- Count earned badges
  SELECT COUNT(*)
  INTO v_badges_earned
  FROM public.user_badges
  WHERE user_id = p_user_id;

  -- Calculate average assessment score (post-test)
  SELECT AVG(post_test_score)
  INTO v_avg_score
  FROM public.user_course_progress
  WHERE user_id = p_user_id AND post_test_score IS NOT NULL;

  -- Upsert analytics record
  INSERT INTO public.user_learning_analytics (
    user_id,
    total_courses_completed,
    mandatory_courses_completed,
    elective_courses_completed,
    total_learning_minutes,
    competencies_unlocked,
    badges_earned,
    average_assessment_score,
    last_activity_date,
    updated_at
  )
  VALUES (
    p_user_id,
    v_total_courses,
    v_mandatory_courses,
    v_elective_courses,
    v_total_minutes,
    v_competencies_unlocked,
    v_badges_earned,
    v_avg_score,
    CURRENT_DATE,
    timezone('utc'::text, now())
  )
  ON CONFLICT (user_id)
  DO UPDATE SET
    total_courses_completed = EXCLUDED.total_courses_completed,
    mandatory_courses_completed = EXCLUDED.mandatory_courses_completed,
    elective_courses_completed = EXCLUDED.elective_courses_completed,
    total_learning_minutes = EXCLUDED.total_learning_minutes,
    competencies_unlocked = EXCLUDED.competencies_unlocked,
    badges_earned = EXCLUDED.badges_earned,
    average_assessment_score = EXCLUDED.average_assessment_score,
    last_activity_date = EXCLUDED.last_activity_date,
    updated_at = timezone('utc'::text, now());
END;
$$;

-- ============================================
-- 4. FUNCTION: Check and Award Badges
-- ============================================

CREATE OR REPLACE FUNCTION public.check_and_award_badges(p_user_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_badge RECORD;
  v_criteria JSONB;
  v_should_award BOOLEAN;
  v_completed_courses INTEGER;
  v_mandatory_completed INTEGER;
  v_competencies_unlocked INTEGER;
  v_streak_days INTEGER;
BEGIN
  -- Get user stats for badge checking
  SELECT 
    total_courses_completed,
    mandatory_courses_completed,
    competencies_unlocked,
    current_streak_days
  INTO 
    v_completed_courses,
    v_mandatory_completed,
    v_competencies_unlocked,
    v_streak_days
  FROM public.user_learning_analytics
  WHERE user_id = p_user_id;

  -- Loop through all active badges
  FOR v_badge IN SELECT * FROM public.badges WHERE is_active = true
  LOOP
    v_criteria := v_badge.criteria_json;
    v_should_award := false;

    -- Check badge criteria
    CASE v_badge.code
      WHEN 'first_course' THEN
        v_should_award := (v_completed_courses >= 1);
      WHEN 'foundation_champion' THEN
        v_should_award := (v_mandatory_completed >= 14);
      WHEN 'fast_learner' THEN
        -- Check if user completed 5 courses in last 7 days
        v_should_award := (
          SELECT COUNT(*) >= 5
          FROM public.user_course_progress
          WHERE user_id = p_user_id 
            AND status = 'completed'
            AND completion_date >= timezone('utc'::text, now()) - INTERVAL '7 days'
        );
      WHEN 'consistent_learner' THEN
        v_should_award := (v_streak_days >= 7);
      WHEN 'competency_champion' THEN
        v_should_award := (v_competencies_unlocked >= 5);
      WHEN 'programme_graduate' THEN
        -- Check mandatory + at least 5 elective
        v_should_award := (
          v_mandatory_completed >= 14 AND
          (SELECT COUNT(*) FROM public.user_course_progress ucp
           INNER JOIN public.courses c ON ucp.course_id = c.id
           WHERE ucp.user_id = p_user_id 
             AND ucp.status = 'completed'
             AND c.category = 'elective') >= 5
        );
      ELSE
        v_should_award := false;
    END CASE;

    -- Award badge if criteria met and not already awarded
    IF v_should_award THEN
      INSERT INTO public.user_badges (user_id, badge_id)
      VALUES (p_user_id, v_badge.id)
      ON CONFLICT (user_id, badge_id) DO NOTHING;
    END IF;
  END LOOP;
END;
$$;

-- ============================================
-- 5. TRIGGER: Auto-update Competencies on Course Completion
-- ============================================

CREATE OR REPLACE FUNCTION public.trigger_update_competencies()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Only trigger when status changes to 'completed'
  IF NEW.status = 'completed' AND (OLD.status IS NULL OR OLD.status != 'completed') THEN
    -- Update competency progress
    PERFORM public.update_user_competency_progress(NEW.user_id, NEW.course_id);
    
    -- Update learning analytics
    PERFORM public.update_user_learning_analytics(NEW.user_id);
    
    -- Check and award badges
    PERFORM public.check_and_award_badges(NEW.user_id);
  END IF;
  
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trigger_course_completion ON public.user_course_progress;
CREATE TRIGGER trigger_course_completion
  AFTER INSERT OR UPDATE ON public.user_course_progress
  FOR EACH ROW
  EXECUTE FUNCTION public.trigger_update_competencies();

-- ============================================
-- 6. TRIGGER: Auto-update timestamps
-- ============================================

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$;

-- Apply to relevant tables
DROP TRIGGER IF EXISTS update_courses_updated_at ON public.courses;
CREATE TRIGGER update_courses_updated_at
  BEFORE UPDATE ON public.courses
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_user_course_progress_updated_at ON public.user_course_progress;
CREATE TRIGGER update_user_course_progress_updated_at
  BEFORE UPDATE ON public.user_course_progress
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_user_module_progress_updated_at ON public.user_module_progress;
CREATE TRIGGER update_user_module_progress_updated_at
  BEFORE UPDATE ON public.user_module_progress
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_user_competencies_updated_at ON public.user_competencies;
CREATE TRIGGER update_user_competencies_updated_at
  BEFORE UPDATE ON public.user_competencies
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================
-- 7. ADMIN REPORTING VIEWS
-- ============================================

-- Admin reporting views (no direct SELECT — RLS policies cannot target views)
CREATE OR REPLACE VIEW public.v_learner_summary
WITH (security_invoker = true) AS
SELECT 
  p.id,
  p.email,
  p.full_name,
  p.phone,
  p.designation,
  p.preferred_language,
  s.name_en as state_name,
  d.name_en as district_name,
  b.name_en as block_name,
  pn.name_en as panchayat_name,
  COALESCE(ula.total_courses_completed, 0) as total_courses_completed,
  COALESCE(ula.mandatory_courses_completed, 0) as mandatory_courses_completed,
  COALESCE(ula.elective_courses_completed, 0) as elective_courses_completed,
  COALESCE(ula.total_learning_minutes, 0) as total_learning_minutes,
  COALESCE(ula.competencies_unlocked, 0) as competencies_unlocked,
  COALESCE(ula.badges_earned, 0) as badges_earned,
  ula.average_assessment_score,
  ula.last_activity_date,
  p.created_at as registered_at
FROM public.profiles p
LEFT JOIN public.states s ON p.state_id = s.id
LEFT JOIN public.districts d ON p.district_id = d.id
LEFT JOIN public.blocks b ON p.block_id = b.id
LEFT JOIN public.panchayats pn ON p.panchayat_id = pn.id
LEFT JOIN public.user_learning_analytics ula ON p.id = ula.user_id
WHERE p.role = 'learner';

CREATE OR REPLACE VIEW public.v_course_completion_stats
WITH (security_invoker = true) AS
SELECT 
  c.id,
  c.course_code,
  c.title_en,
  c.category,
  COUNT(DISTINCT ucp.user_id) as total_enrolled,
  COUNT(DISTINCT CASE WHEN ucp.status = 'completed' THEN ucp.user_id END) as total_completed,
  ROUND(AVG(ucp.post_test_score), 2) as avg_post_test_score,
  ROUND(AVG(ucp.pre_test_score), 2) as avg_pre_test_score,
  ROUND(AVG(ucp.learning_time_minutes), 2) as avg_learning_time_minutes
FROM public.courses c
LEFT JOIN public.user_course_progress ucp ON c.id = ucp.course_id
GROUP BY c.id, c.course_code, c.title_en, c.category;

CREATE OR REPLACE VIEW public.v_competency_progress_aggregate
WITH (security_invoker = true) AS
SELECT 
  comp.id,
  comp.code,
  comp.name_en,
  comp.category,
  COUNT(DISTINCT uc.user_id) as total_users_working,
  COUNT(DISTINCT CASE WHEN uc.unlocked THEN uc.user_id END) as total_users_unlocked,
  ROUND(AVG(uc.progress_percentage), 2) as avg_progress_percentage
FROM public.competencies comp
LEFT JOIN public.user_competencies uc ON comp.id = uc.competency_id
GROUP BY comp.id, comp.code, comp.name_en, comp.category;

-- Restrict direct access; expose via admin-only RPCs
REVOKE ALL ON public.v_learner_summary FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.v_course_completion_stats FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.v_competency_progress_aggregate FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_learner_summary_report()
RETURNS SETOF public.v_learner_summary
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_catalog
AS $$
  SELECT v.* FROM public.v_learner_summary v WHERE public.is_admin();
$$;

CREATE OR REPLACE FUNCTION public.get_course_completion_stats_report()
RETURNS SETOF public.v_course_completion_stats
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_catalog
AS $$
  SELECT v.* FROM public.v_course_completion_stats v WHERE public.is_admin();
$$;

CREATE OR REPLACE FUNCTION public.get_competency_progress_aggregate_report()
RETURNS SETOF public.v_competency_progress_aggregate
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_catalog
AS $$
  SELECT v.* FROM public.v_competency_progress_aggregate v WHERE public.is_admin();
$$;

REVOKE ALL ON FUNCTION public.get_learner_summary_report() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.get_course_completion_stats_report() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.get_competency_progress_aggregate_report() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_learner_summary_report() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_course_completion_stats_report() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_competency_progress_aggregate_report() TO authenticated;
