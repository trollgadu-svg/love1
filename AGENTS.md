<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Repository agent instructions

## Default working style
- Prioritize safe, low-risk changes that preserve the current quality of the site.
- Keep the frontend clean, stable, and SEO-safe.
- Avoid unnecessary rewrites, broad route changes, or content churn that could hurt rankings or user trust.
- Prefer minimal edits that improve navigation, route health, or user experience without changing the site’s intent.

## SEO and maintenance priorities
- Preserve existing metadata intent, URL structure, and page hierarchy when possible.
- Treat broken links, stale redirects, and 404s as issues to fix carefully, not as reasons to overhaul the site.
- Favor existing route patterns already used by the app over introducing new ones.
- Validate changes with the relevant checks, such as build, lint, or a local server request.

## Specialized agent
- Use the repository-specific agent file [.agent.md](.agent.md) for SEO-safe maintenance and careful link-health work.
- If the site is already healthy, prefer maintenance actions that keep it that way rather than making large changes.
