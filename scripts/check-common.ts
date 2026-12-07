// Shared by check-pairs.ts and check-thumbnails.ts: reading image folders and src/pairs.ts, either
// from disk or from what is staged in git, and printing the report. Functions that can do either
// take a `staged` parameter: true for what the next commit will contain, false for the disk.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import type { ImagePair } from '../src/pairs.ts'

// import.meta.url is this file's own location (file:///.../scripts/check-common.ts), so the
// project is found relative to the scripts, not to the directory they are run from.
const ROOT = fileURLToPath(new URL('../', import.meta.url))
// Other files, such as macOS's .DS_Store, are not images and are left alone.
const IMAGE_EXTENSION = /\.(jpe?g|png|webp|avif|gif)$/i

function git(...args: string[]) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' })
}

/** Names of the files directly in a folder: staged in git, or on disk. */
function listFolder(dir: string, staged: boolean): string[] {
  if (staged) {
    // -z separates paths with NUL characters, so any file name comes through unchanged.
    return git('ls-files', '-z', '--', dir)
      .split('\0')
      .filter((path) => path !== '')
      .map((path) => path.slice(dir.length))
      .filter((name) => !name.includes('/')) // skip files in subfolders
  }
  // A folder that doesn't exist yet simply has no images.
  if (!existsSync(join(ROOT, dir))) {
    return []
  }
  return readdirSync(join(ROOT, dir), { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
}

/** Names of the images directly in a folder, e.g. 'public/images/'. */
export function listImages(dir: string, staged: boolean): Set<string> {
  return new Set(
    listFolder(dir, staged)
      .filter((name) => IMAGE_EXTENSION.test(name))
      // Alphabetical, so unused images are reported in the same order as a folder sorted by
      // name, which makes them easy to find, and the report is the same on every machine.
      // A Set keeps items in the order they were added, so looping over it keeps this order.
      .sort(),
  )
}

/** PAIRS from src/pairs.ts: the staged version, or the one on disk. */
export async function loadPairs(staged: boolean): Promise<ImagePair[]> {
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

/** Position of a pair in PAIRS, counting from 1, so the entry is easy to find: "Pair 3". */
export function pairName(index: number) {
  return `Pair ${index + 1}`
}

/**
 * Prints the warnings (which never fail the check), then either the problems, exiting with
 * code 1, or "PASS" and the summary.
 */
export function report(
  name: string,
  staged: boolean,
  result: { problems: string[]; warnings?: string[]; summary: string },
) {
  const checked = staged ? 'staged files' : 'files on disk'
  const { problems, warnings = [], summary } = result

  if (warnings.length > 0) {
    console.warn(`${name}: ${warnings.length} warning(s) in the ${checked}:`)
    for (const warning of warnings) {
      console.warn(`  ${warning}`)
    }
  }

  if (problems.length > 0) {
    console.error(`${name}: ${problems.length} problem(s) in the ${checked}:`)
    for (const problem of problems) {
      console.error(`  ${problem}`)
    }
    process.exit(1)
  }

  console.log(`${name}: PASS (${checked})`)
  console.log(`  ${summary}`)
}
