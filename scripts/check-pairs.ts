// Check that the pairs in src/pairs.ts and the photos in public/images match:
// - every file name in src/pairs.ts matches an image in the folder, including upper/lower case,
// - no image is used twice, by two pairs or as both photos of one pair,
// - every image in the folder is used by a pair.
// Thumbnails are checked separately, by check-thumbnails.ts.
//
// Run with: node scripts/check-pairs.ts            (checks the files on disk)
//      or:  node scripts/check-pairs.ts --staged   (checks what the next commit will contain)
// The pre-commit hook uses --staged, so unstaged edits (such as pairs commented out while
// debugging) and photos not yet added to git don't affect it.
// Exits with code 1 and lists the problems if any are found.

import { listImages, loadPairs, pairName, report } from './check-common.ts'

const PHOTO_DIR = 'public/images/'

// --staged checks what the next commit will contain instead of the files on disk.
const staged = process.argv.includes('--staged')
const PAIRS = await loadPairs(staged)
const images = listImages(PHOTO_DIR, staged)

// One message per problem, in this order: missing and duplicate images in the order of the
// pairs, then unused images alphabetically. For example:
//   Pair 2 (uv): DSC00368.JPG is not in public/images/
//   Pair 3 (uv): DSC00383.jpg is already used by Pair 1 (natural)
//   public/images/DSC00299.jpg is not used by any pair
const problems: string[] = []
// Image file name → where it is used, e.g. "Pair 2 (uv)".
const usedBy = new Map<string, string>()

for (const [index, pair] of PAIRS.entries()) {
  for (const [role, file] of [
    ['natural', pair.natural],
    ['uv', pair.uv],
  ] as const) {
    const place = `${pairName(index)} (${role})`
    if (!images.has(file)) {
      problems.push(`${place}: ${file} is not in ${PHOTO_DIR}`)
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
    problems.push(`${PHOTO_DIR}${file} is not used by any pair`)
  }
}

report('check-pairs', staged, {
  problems,
  summary: `${PAIRS.length} pairs use all ${images.size} photos, each once.`,
})
