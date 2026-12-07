// Check that the thumbnails in src/pairs.ts and the images in public/images/thumbnails match:
// - every thumbnail named in src/pairs.ts is in the folder, including upper/lower case,
// - no thumbnail is used by two pairs,
// - every image in the folder is used by a pair.
// Pairs without a thumbnail are allowed (the strip then shows the full natural photo), but
// reported as warnings, which don't fail the check.
//
// Run with: node scripts/check-thumbnails.ts            (checks the files on disk)
//      or:  node scripts/check-thumbnails.ts --staged   (checks what the next commit will contain)
// Exits with code 1 and lists the problems if any are found.

import { listImages, loadPairs, pairName, report } from './check-common.ts'

const THUMBNAIL_DIR = 'public/images/thumbnails/'

// --staged checks what the next commit will contain instead of the files on disk.
const staged = process.argv.includes('--staged')
const PAIRS = await loadPairs(staged)
const thumbnails = listImages(THUMBNAIL_DIR, staged)

// For example:
//   Pair 2: DSC00374.JPG is not in public/images/thumbnails/
//   Pair 5: DSC00299.jpg is already used by Pair 1
//   public/images/thumbnails/DSC00100.jpg is not used by any pair
const problems: string[] = []
// For example: Pair 4 has no thumbnail, so the strip shows its full natural photo
const warnings: string[] = []
// Thumbnail file name → the pair using it, e.g. "Pair 2".
const usedBy = new Map<string, string>()

for (const [index, pair] of PAIRS.entries()) {
  const place = pairName(index)
  const file = pair.thumbnail
  if (!file) {
    warnings.push(`${place} has no thumbnail, so the strip shows its full natural photo`)
    continue
  }
  if (!thumbnails.has(file)) {
    problems.push(`${place}: ${file} is not in ${THUMBNAIL_DIR}`)
  }
  const firstUser = usedBy.get(file)
  if (firstUser) {
    problems.push(`${place}: ${file} is already used by ${firstUser}`)
  } else {
    usedBy.set(file, place)
  }
}

for (const file of thumbnails) {
  if (!usedBy.has(file)) {
    problems.push(`${THUMBNAIL_DIR}${file} is not used by any pair`)
  }
}

report('check-thumbnails', staged, {
  problems,
  warnings,
  summary: `${usedBy.size} of ${PAIRS.length} pairs have a thumbnail; all ${thumbnails.size} in the folder are used.`,
})
