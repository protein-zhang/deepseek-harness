import { globSync } from 'node:fs'
import { dirname, sep } from 'node:path'

/**
 * List workspace package directories that contain a package manifest.
 * @param repoRoot - Repository root used to find workspace packages.
 * @returns Package paths relative to `repoRoot`, ordered by path.
 */
export function packageDirectories(repoRoot: string): string[] {
  return globSync('packages/*/*/package.json', { cwd: repoRoot })
    .map(manifest => dirname(manifest).split(sep).join('/'))
    .sort()
}
