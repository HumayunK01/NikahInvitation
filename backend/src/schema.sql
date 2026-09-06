-- Wedding Invitation Database Schema

-- Table: questions
CREATE TABLE IF NOT EXISTS questions (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(64) UNIQUE NOT NULL,
  step_number INT NOT NULL,
  eyebrow_en VARCHAR(64) NOT NULL,
  eyebrow_ur VARCHAR(64) NOT NULL,
  title_en TEXT NOT NULL,
  title_ur TEXT NOT NULL,
  subtitle_en TEXT,
  subtitle_ur TEXT,
  placeholder_en TEXT,
  placeholder_ur TEXT,
  error_message_en TEXT,
  error_message_ur TEXT,
  type VARCHAR(32) NOT NULL DEFAULT 'single_choice', -- 'single_choice', 'text', 'number'
  required BOOLEAN NOT NULL DEFAULT true,
  order_num INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Table: question_options
CREATE TABLE IF NOT EXISTS question_options (
  id SERIAL PRIMARY KEY,
  question_id INT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  option_key VARCHAR(64) NOT NULL,
  label_en TEXT NOT NULL,
  label_ur TEXT NOT NULL,
  subtitle_en TEXT,
  subtitle_ur TEXT,
  icon VARCHAR(255),
  order_num INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(question_id, option_key)
);

-- Table: rsvp_submissions
CREATE TABLE IF NOT EXISTS rsvp_submissions (
  id SERIAL PRIMARY KEY,
  guest_name VARCHAR(255) NOT NULL,
  family_side VARCHAR(64) NOT NULL,
  attending VARCHAR(32) NOT NULL,
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  ip_address VARCHAR(128),
  user_agent TEXT,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_questions_active_order ON questions(is_active, order_num);
CREATE INDEX IF NOT EXISTS idx_question_options_qid_order ON question_options(question_id, order_num);
CREATE INDEX IF NOT EXISTS idx_rsvp_submissions_submitted_at ON rsvp_submissions(submitted_at DESC);
