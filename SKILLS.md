# Agent skills

Each skill has one local copy in `.agents/skills/<name>/` for Codex. `.claude/skills/<name>` links to the same directory for Claude Code. The skill files and links are local to this checkout and ignored by Git. Start or reopen each agent from the repository root so it discovers its project skills.

| Installed name | Upstream path at the pinned commit |
| --- | --- |
| `frontend-design` | [anthropics/skills · `c82f95bc`](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design) |
| `gsap-react` | [greensock/gsap-skills · `aed9cfd3`](https://github.com/greensock/gsap-skills/tree/aed9cfd3277740755f6bfc1155c7aa645403b760/skills/gsap-react) |
| `shader-art-coding` | [gokayfem/shader-skills · `6b5b79a6`](https://github.com/gokayfem/shader-skills/tree/6b5b79a60355a65126fede68501b22306bfc43be/skills/shader-art-coding) |
| `web-design-guidelines` | [vercel-labs/agent-skills · `18e8440f`](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines) |
| `vercel-react-best-practices` | [vercel-labs/agent-skills · `18e8440f`](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices) |

To reproduce the installation in a new checkout, copy each linked skill directory into `.agents/skills/` using its installed name, then create a relative link from `.claude/skills/<name>` to `../../.agents/skills/<name>`. The shader skill's optional compiler and baking dependencies are outside Stage 0.
