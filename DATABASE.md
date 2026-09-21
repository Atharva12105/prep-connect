# Database reference

Run `schema.sql` before `seed.sql`. The database uses UUID primary keys via `pgcrypto`.

- `users` is the identity table; `student_profiles` and `alumni_profiles` provide 1:1 role-specific details.
- A `company` has many `company_experiences`; an alumni author owns each experience.
- A discussion has many comments. A student owns a question; a question has many answers and can point to one accepted answer.
- A mentorship request joins one student and one alumni member and has a lifecycle status.
- Notifications are per-user and are retained when read.

Deletes cascade from users to their authored content and profile, and from discussions/questions to dependent replies. Company deletion is restricted when experiences exist, preventing accidental loss of career content.
