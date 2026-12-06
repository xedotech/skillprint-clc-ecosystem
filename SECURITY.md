# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in SkillSprint Quest, please report it privately rather than opening a public issue:

- **Email:** oviezibe.official@gmail.com

Include steps to reproduce, affected files, and potential impact. Confirmed vulnerabilities will be acknowledged and addressed promptly.

## Environment Variables & Keys

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are client-side Vite variables intended only for public Supabase URL and publishable/anon keys.
- Never place Supabase `service_role` keys or private credentials in any `VITE_*` variable or commit `.env` files to the repository.
