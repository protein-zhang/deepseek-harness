import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { assertManifestComplete } from './gen-tool-catalog.ts'
import { packageDirectories } from './package-directories.ts'

describe('workspace package discovery', () => {
  it('ignores deleted-package residue while retaining unlisted workspace tools', () => {
    const root = mkdtempSync(join(tmpdir(), 'dsh-package-directories-'))
    try {
      const currentPackage = join(root, 'packages', 'core', 'tool-current')
      const residue = join(root, 'packages', 'core', 'tool-residue')
      mkdirSync(currentPackage, { recursive: true })
      mkdirSync(join(residue, 'lib'), { recursive: true })
      writeFileSync(join(currentPackage, 'package.json'), '{}\n')

      expect(packageDirectories(root)).toEqual(['packages/core/tool-current'])

      let errorMessage: string | undefined
      try {
        assertManifestComplete([], root)
      } catch (error) {
        if (!(error instanceof Error)) throw error
        errorMessage = error.message
      }
      expect(errorMessage).toContain('tool-current')
      expect(errorMessage).not.toContain('tool-residue')
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })
})
