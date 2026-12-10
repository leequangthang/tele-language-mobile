-- ============================================================================
-- TELE LANGUAGE — SUPABASE 90-DAY INACTIVE ACCOUNT AUTO-CLEANUP (pg_cron)
-- Tác giả & Chủ sở hữu: Lee Quang Thang (thang13108@gmail.com)
-- Hướng dẫn: Dán toàn bộ tệp này vào Supabase Dashboard -> SQL Editor -> Run.
-- Kịch bản hoàn toàn Idempotent (chạy lại nhiều lần không báo lỗi trùng lặp).
-- ============================================================================

-- 1. Kích hoạt tiện ích lập lịch pg_cron của PostgreSQL / Supabase
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- 2. Đảm bảo chỉ mục thời gian đồng bộ trên bảng dữ liệu học tập để quét O(log N)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_name = 'user_study_data'
  ) THEN
    EXECUTE 'CREATE INDEX IF NOT EXISTS idx_user_study_data_updated_at ON public.user_study_data (updated_at)';
  END IF;
END;
$$;

-- 3. Hàm dọn dẹp tài khoản không đăng nhập VÀ không phát sinh đồng bộ dữ liệu suốt 90 ngày liên tục
CREATE OR REPLACE FUNCTION public.cleanup_inactive_tele_accounts()
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v_cutoff timestamptz := now() - interval '90 days';
  v_deleted_count integer := 0;
BEGIN
  WITH inactive_candidates AS (
    SELECT u.id
    FROM auth.users AS u
    LEFT JOIN public.user_study_data AS d
      ON d.user_id = u.id
    WHERE
      -- NGOẠI LỆ BẢO VỆ VĨNH VIỄN TÀI KHOẢN CHỦ SỞ HỮU (KHÔNG BAO GIỜ XÓA)
      COALESCE(lower(trim(u.email)), '') <> 'thang13108@gmail.com'
      AND COALESCE(lower(trim(u.raw_user_meta_data ->> 'email')), '') <> 'thang13108@gmail.com'
      -- Điều kiện 1: Tài khoản đã tạo trên 90 ngày và lần đăng nhập cuối cùng cách đây >= 90 ngày
      AND u.created_at < v_cutoff
      AND COALESCE(u.last_sign_in_at, u.created_at) < v_cutoff
      -- Điều kiện 2: Không có bất kỳ lượt đồng bộ dữ liệu học tập nào trong 90 ngày qua
      AND (
        d.user_id IS NULL
        OR GREATEST(
          COALESCE(d.updated_at, to_timestamp(0)),
          CASE
            WHEN COALESCE(d.client_updated_at, 0) > 0
              THEN to_timestamp(d.client_updated_at / 1000.0)
            ELSE to_timestamp(0)
          END
        ) < v_cutoff
      )
  ),
  purged_study_rows AS (
    DELETE FROM public.user_study_data AS sd
    USING inactive_candidates AS ic
    WHERE sd.user_id = ic.id
    RETURNING sd.user_id
  ),
  purged_auth_users AS (
    DELETE FROM auth.users AS au
    USING inactive_candidates AS ic
    WHERE au.id = ic.id
      AND COALESCE(lower(trim(au.email)), '') <> 'thang13108@gmail.com'
    RETURNING au.id
  )
  SELECT count(*)::integer INTO v_deleted_count FROM purged_auth_users;

  RAISE NOTICE '[Tele Language 90d Cleanup] Deleted % inactive account(s) older than % (thang13108@gmail.com permanently protected).',
    v_deleted_count, v_cutoff;

  RETURN v_deleted_count;
END;
$$;

-- Khóa quyền gọi trực tiếp từ phía client (chỉ postgres / pg_cron được phép chạy)
REVOKE ALL ON FUNCTION public.cleanup_inactive_tele_accounts() FROM PUBLIC;
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    EXECUTE 'REVOKE ALL ON FUNCTION public.cleanup_inactive_tele_accounts() FROM anon';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    EXECUTE 'REVOKE ALL ON FUNCTION public.cleanup_inactive_tele_accounts() FROM authenticated';
  END IF;
END;
$$;

-- 4. Lập lịch chạy tự động hằng ngày vào lúc 03:00 UTC bằng pg_cron
DO $$
DECLARE
  v_job_id bigint;
BEGIN
  SELECT jobid INTO v_job_id
  FROM cron.job
  WHERE jobname = 'tele-language-cleanup-inactive-90d'
  LIMIT 1;

  IF v_job_id IS NOT NULL THEN
    PERFORM cron.unschedule(v_job_id);
  END IF;

  PERFORM cron.schedule(
    'tele-language-cleanup-inactive-90d',
    '0 3 * * *',
    $job$SELECT public.cleanup_inactive_tele_accounts();$job$
  );
END;
$$;
