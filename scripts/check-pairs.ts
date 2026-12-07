// Check that the pairs in src/pairs.ts and the images in public/images match:
// - every file name in src/pairs.ts matches an image in the folder, including upper/lower case,
// - no image is used twice, by two pairs or as both photos of one pair,
// - every image in the folder is used by a pair.
//
// Run with: node scripts/check-pairs.ts            (checks the files on disk)
//      or:  node scripts/check-pairs.ts --staged   (checks what the next commit will contain)
// The pre-commit hook uses --staged, so unstaged edits (such as pairs commented out while
// debugging) and photos not yet added to git don't affect it.
// Exits with code 1 and lists the problems if any are found.

import { execFileSync } from 'node:child_process'
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import type { ImagePair } from '../src/pairs.ts'

const staged = process.argv.includes('--staged')

// import.meta.url is this script's own location (file:///.../scripts/check-pairs.ts), so the folder
// is found relative to the script, not to the directory the script is run from.
const ROOT = fileURLToPath(new URL('../', import.meta.url))
const IMAGE_DIR = 'public/images/'
// Other files, such as macOS's .DS_Store, are not images and are left alone.
const IMAGE_EXTENSION = /\.(jpe?g|png|webp|avif|gif)$/i

function git(...args: string[]) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' })
}

/** Names of the files directly in public/images: staged in git, or on disk. */
function listImageFolder(): string[] {
  if (staged) {
    // -z separates paths with NUL characters, so any file name comes through unchanged.
    return git('ls-files', '-z', '--', IMAGE_DIR)
      .split('\0')
      .filter((path) => path !== '')
      .map((path) => path.slice(IMAGE_DIR.length))
      .filter((name) => !name.includes('/')) // skip files in subfolders
  }
  return readdirSync(join(ROOT, IMAGE_DIR), { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
}

/** PAIRS from src/pairs.ts: the staged version, or the one on disk. */
async function loadPairs(): Promise<ImagePair[]> {
  if (!staged) {
    return (await import('../src/pairs.ts')).PAIRS
  }
  // Node can only import files, so the staged version is written to a temporary file first.
  // This works because pairs.ts holds only definitions and imports nothing; keep it that way.
  // The .mts extension makes Node treat it as an ES module wherever the file is.
  const dir = mkdtempSync(join(tmpdir(), 'check-pairs-'))
  try {
    const file = join(dir, 'pairs.mts')
    writeFileSync(file, git('show', ':src/pairs.ts'))
    return (await import(pathToFileURL(file).href)).PAIRS
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

const PAIRS = await loadPairs()

const images = new Set(
  listImageFolder()
    .filter((name) => IMAGE_EXTENSION.test(name))
    // Alphabetical, so unused images are reported in the same order as a folder sorted by name,
    // which makes them easy to find, and the report is the same on every machine.
    // A Set keeps items in the order they were added, so looping over `images` keeps this order.
    .sort(),
)

// One message per problem, in this order: missing and duplicate images in the order of the
// pairs, then unused images alphabetically. For example:
//   Pair 2 (uv): DSC00368.JPG is not in public/images
//   Pair 3 (uv): DSC00383.jpg is already used by Pair 1 (natural)
//   DSC00299.jpg is not used by any pair
const problems: string[] = []
// Image file name → where it is used, e.g. "Pair 2 (uv)".
const usedBy = new Map<string, string>()

for (const [index, pair] of PAIRS.entries()) {
  for (const [role, file] of [
    ['natural', pair.natural],
    ['uv', pair.uv],
  ] as const) {
    // Position in PAIRS, counting from 1, so the entry is easy to find.
    const place = `Pair ${index + 1} (${role})`
    if (!images.has(file)) {
      problems.push(`${place}: ${file} is not in public/images`)
    }
    const firstUser = usedBy.get(file)
    if (firstUser) {
      problems.push(`${place}: ${file} is already used by ${firstUser}`)
    } else {
      usedBy.set(file, place)
    }
  }
}

for (const file of images) {
  if (!usedBy.has(file)) {
    problems.push(`${file} is not used by any pair`)
  }
}

const checked = staged ? 'staged files' : 'files on disk'

if (problems.length > 0) {
  console.error(`check-pairs: ${problems.length} problem(s) in the ${checked}:`)
  for (const problem of problems) {
    console.error(`  ${problem}`)
  }
  process.exit(1)
}

console.log(`check-pairs: PASS (${checked})`)
console.log(`  ${PAIRS.length} pairs use all ${images.size} images, each once.`)
