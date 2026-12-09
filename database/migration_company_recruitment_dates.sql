-- Run once on databases created before recruitment dates were added to companies.
ALTER TABLE companies
  ADD COLUMN IF NOT EXISTS recruitment_start_date DATE,
  ADD COLUMN IF NOT EXISTS recruitment_end_date DATE;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'companies_recruitment_dates_check'
  ) THEN
    ALTER TABLE companies ADD CONSTRAINT companies_recruitment_dates_check
      CHECK (recruitment_end_date IS NULL OR recruitment_start_date IS NULL OR recruitment_end_date >= recruitment_start_date);
  END IF;
END $$;
