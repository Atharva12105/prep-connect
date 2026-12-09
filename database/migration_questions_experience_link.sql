-- Run once to let students associate a question with a specific interview experience.
ALTER TABLE questions
  ADD COLUMN IF NOT EXISTS experience_id UUID REFERENCES company_experiences(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_questions_experience ON questions(experience_id);
