# SpecPath Agent Guide

## Scope

This repo is the standalone SpecPath product plus the original idea/spec pack that drove the MVP.

Primary surfaces:
- `web/` for the Next.js app
- `collab-server/` for the Hocuspocus/Yjs collaboration service
- `desktop/` for the Tauri shell
- `cli/` for the terminal-native `specpath` command
- `skills/specpath/` for agent-facing skill prompts

Primary docs:
- `README.md`
- `EXECUTIVE_SUMMARY.md`
- `PRD.md`
- `SPEC.md`
- `ARCHITECTURE_DECISIONS.md`
- `TECH_STACK.md`
- `TASKS.md`
- `LOCAL_RUNBOOK.md`

## Working Rules

- Treat `SPEC.md`, `PRD.md`, and `ARCHITECTURE_DECISIONS.md` as the canonical product intent before changing behavior.
- Keep the web app, CLI, skills, and desktop wrapper aligned; avoid shipping workflow drift across surfaces.
- Prefer fixing root workspace scripts and docs when repo layout changes, not just leaf package commands.
- Do not commit local runtime state from `web/.data/`, `collab-server/.data/`, `.backups/`, or browser artifacts.
- Keep the original idea pack in place; it is part of the product handoff and validation story, not dead documentation.

## Verification

- `bun install`
- `bun run contracts:validate`
- `bun run lint`
- `bun run test`
- `bun run test:acceptance`
- `bun run build:web`
- `bun run test:cli`
- `bun run build:desktop`

<!-- token-reduce:begin -->
## Token-Reduce Routing

- If file location is unknown, your first discovery command MUST be `./skills/token-reduce/scripts/token-reduce-paths.sh topic words`.
- Use the user’s literal nouns from the prompt in that first query (feature name, file stem, hook name, symbol).
- Use `./skills/token-reduce/scripts/token-reduce-snippet.sh topic words` only if one ranked excerpt is needed after the path list.
- Do not start repo discovery with `find .`, `ls -R`, `grep -R`, `rg --files .`, or broad `Glob` patterns.
- Use scoped `rg -g` and targeted reads only after helper output.
<!-- token-reduce:end -->

<!-- SHARED_ATTRIBUTION_RULES_START -->
## Shared Attribution & Meta Learnings

- Commit author should be the active agent model identity.
- Commit trailer must include: `Co-authored-by: Chimera <chimera_defi@protonmail.com>`.
- PR description must include:
  - `**Agent:** <actual model name>`
  - `**Co-authored-by:** Chimera <chimera_defi@protonmail.com>`
- Never use placeholder model names; record the actual model used.
- Never push directly to `main`/`master`; use a feature branch and PR.
- Keep one task per PR for clear review and rollback.
- Verify before claiming complete: run relevant tests/lint/checks or explicitly note what was not run.
<!-- SHARED_ATTRIBUTION_RULES_END -->

<!-- kimi-delegate:begin -->
## Kimi Delegate Routing

- **For bounded side tasks (search/summarize/draft/review), use the skill wrapper.**
  - `./skills/kimi-delegate/scripts/delegate.py --task "..."`
  - Or, if `setup.sh` has been run: `kimi-delegate --task "..."`
- **Always produce an envelope first** with `./skills/kimi-delegate/scripts/plan_prompt.py --task "..."`.
- **Direct `pi --provider kimi-coding` calls bypass telemetry and fallback.** Route through the skill so savings, quality, and fallback behavior are tracked.
- Keep delegation scoped and include acceptance criteria.
- If Kimi fails, keep fallback enabled and inspect telemetry (`./skills/kimi-delegate/scripts/kimi_delegate_telemetry.py summary --days 14`).
<!-- kimi-delegate:end -->
