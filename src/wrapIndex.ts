/** Index `delta` steps away from `index` in a list of `count` items, wrapping around at both ends. */
export function wrapIndex(index: number, delta: number, count: number) {
  return (((index + delta) % count) + count) % count
}
