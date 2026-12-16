---
name: ship-content-pr
description:
  Verify, fix and merge open content, SEO or knowledge-base PRs from the cloud routines, one at a
  time. Use when asked to process, ship, merge or clean up waiting content PRs, or with a PR number
  to ship.
---

# Ship content PRs

Cloud routines write content PRs but cannot fetch MF, Sejm or GUS sources (proxy 403). This machine
can, so the live fact check happens here, right before merge. Process PRs **one at a time, oldest
first**.

The content backlog and the SEO log live in the private repo `ksefuj/newsroom`, checked out at
`~/Developer/ksefuj-newsroom` (`backlog.md`, `seo/changes.md`). Run `git pull --rebase` there first,
and merge any `routine/*` branch into its `main`. Never copy its content, or any Search Console
number, into a commit, PR or comment in this repo.

Arguments: a PR number, or nothing (= all open PRs from routines, oldest first).

## Per PR

1. **Triage.** `gh pr view N --json title,headRefName,isDraft,files,body` and `gh pr checks N`.
   - Draft with only a research brief: leave it unless the brief is needed by a later PR.
   - Superseded by a later PR or by main (same post updated since): close with a comment saying
     which PR or commit supersedes it.
2. **Worktree.** `git worktree add .claude/worktrees/pr-N <headRefName>` (fetch first), then
   `git merge origin/main` in it. If the branch still has `docs/content-backlog.md` or
   `docs/seo/changes.md`, move its additions to the newsroom repo and delete the file. Run
   `pnpm install --frozen-lockfile --prefer-offline` there.
3. **Fact check (live).** Dispatch `constitutional-judge` on the changed content files and briefs,
   working only in that worktree. Give it the PR body's `To verify locally` / open-questions list
   and tell it to fetch every cited source live, fix errors with minimal edits, and report
   corrections. Skip for SEO-only title/description PRs unless they make new factual claims. The
   judge must also confirm that every cited MF document is the current edition (cross-check with the
   stale-citations output of `pnpm check:sources --offline` or the downloads page at
   https://ksef.podatki.gov.pl/pliki-do-pobrania-ksef-20/), and replace an outdated citation only
   after checking the cited fact in the new edition.
4. **Polish.** For new or rewritten PL prose, dispatch `redaktor` on the PL files (facts frozen).
5. **Checks.** `pnpm check:style`, `pnpm validate:seo`, `pnpm format:check` in the worktree. Fix
   formatting with prettier. Commit fixes as `docs(content): verify "<short title>" post` (header
   ≤72 chars, conventional commits; end with the Co-Authored-By line) and push.
6. **CI.** Wait for checks (`gh pr checks N --watch` is fine here). A TypeScript job failing with
   „An error occurred in `next/font`” is a flaky Google Fonts fetch: rerun the failed job
   (`gh run rerun <run-id> --failed`). Any other failure: fix it.
7. **Label.** `gh pr edit N --remove-label needs-verification` once the live check is done.
8. **Merge.** `gh pr merge N --merge --delete-branch`, then
   `git worktree remove .claude/worktrees/pr-N`.
9. **Record.** Add a one-line note to the PR (comment): what the live check changed, or "no
   changes". In the newsroom `backlog.md`, the item should be ticked with the PR number; untick it
   if the PR was closed without merging. Commit and push to `main` there.

Never wait for the owner. Leave a PR open, with a comment saying why, only for a legal fact that
sources contradict, a post whose premise turned out wrong, or a change outside content (code, CI,
design).

## After the batch

- Report a table: PR, verdict (merged / closed / left open, with why), corrections made.
- Prune: `git worktree prune`, `git fetch --prune`, delete merged local branches.
