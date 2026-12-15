#!/usr/bin/env bash
# Restore a sandbox repo to its starting state.
# Usage: scripts/reset.sh Nexxteq/sandbox-<name> [--dry-run]
# Needs: gh logged in as an org owner, branch protection off on the repo.
# Resets the default branch to the tag "baseline" (set when the repo was created from the template),
# deletes every other branch and closes every open PR. The repo itself is kept, so app installs survive.
set -euo pipefail

repo="${1:-}"
dry="${2:-}"

if [[ ! "$repo" =~ ^Nexxteq/sandbox- ]] || [[ "$repo" == "Nexxteq/sandbox-template" ]]; then
  echo "refusing: only Nexxteq/sandbox-* tool repos can be reset (got '${repo}'), never the template or any other repo" >&2
  exit 2
fi

do_it() { if [[ "$dry" == "--dry-run" ]]; then echo "[dry-run] $*"; else "$@"; fi; }

default=$(gh repo view "$repo" --json defaultBranchRef -q .defaultBranchRef.name)
base_sha=$(gh api "repos/$repo/git/ref/tags/baseline" --jq .object.sha) || {
  echo "no 'baseline' tag in $repo; it was not created by the setup plan" >&2; exit 3; }

echo "Resetting $repo/$default to baseline $base_sha"

for pr in $(gh pr list -R "$repo" --state open --json number -q '.[].number'); do
  do_it gh pr close "$pr" -R "$repo" --delete-branch
done

do_it gh api -X PATCH "repos/$repo/git/refs/heads/$default" -f sha="$base_sha" -F force=true

for b in $(gh api "repos/$repo/branches" --paginate --jq '.[].name'); do
  [[ "$b" == "$default" ]] && continue
  do_it gh api -X DELETE "repos/$repo/git/refs/heads/$b"
done
echo "Done."
