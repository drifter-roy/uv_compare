#!/usr/bin/env bash
# Like `prettier --check`, but also shows what Prettier would change in each file, as a diff.
# Run by lint-staged on the staged files (see "lint-staged" in package.json). Never modifies files.
#
# Usage: scripts/prettier-diff.sh FILE...
# Exits with an error if any file is not formatted or can't be parsed.

prettier="$(dirname "$0")/../node_modules/.bin/prettier"

# Names of the files that differ from Prettier's formatting. Files Prettier can't format (images,
# unknown types) and files in .prettierignore are skipped. Syntax errors are printed as they occur.
unformatted="$("$prettier" --list-different --ignore-unknown "$@")"
status=$?

while IFS= read -r file; do
  [ -n "$file" ] || continue
  # Prettier already prints paths relative to the current folder; this only shortens a full path
  # that starts with the current folder, should one come through.
  name="${file#"$PWD"/}"
  echo "$name is not formatted with Prettier. Changes needed:"
  diff -u -L "$name" -L "$name (formatted)" "$file" <("$prettier" "$file")
  echo
done <<<"$unformatted"

if [ -n "$unformatted" ]; then
  echo "Fix with: npx prettier --write <file>, or npm run format. Then stage the files again."
fi
exit $status
