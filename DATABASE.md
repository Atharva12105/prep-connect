# Database reference

Run `schema.sql` before `seed.sql`. The database uses UUID primary keys via `pgcrypto`.

For an existing database created before company recruitment dates were added, run `database/migration_company_recruitment_dates.sql` once. New databases receive these columns from `schema.sql`.

For an existing database created before interview experience questions were added, run `database/migration_questions_experience_link.sql` once. New databases receive this relationship from `schema.sql`.

- `users` is the identity table; `student_profiles` and `alumni_profiles` provide 1:1 role-specific details.
- A `company` has optional recruitment start/end dates and many `company_experiences`; an alumni author owns each experience. Company directory status is derived from those dates.
- A discussion has many comments. A student owns a question; a question can reference an interview experience and has many answers, one of which can be accepted.
- A mentorship request joins one student and one alumni member and has a lifecycle status.
- Notifications are per-user and are retained when read.

Deletes cascade from users to their authored content and profile, and from discussions/questions to dependent replies. Company deletion is restricted when experiences exist, preventing accidental loss of career content.
