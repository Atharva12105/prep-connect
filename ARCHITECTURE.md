# Architecture

```
React UI → Axios API service → Express router → auth/role middleware → Zod validation → parameterized PostgreSQL query
```

Frontend route protection gates unauthenticated visitors and navigation based on role. The server is the authority: it verifies JWT signatures, roles, and ownership for writes. The schema uses role-specific profile tables to avoid nullable role-only columns.
