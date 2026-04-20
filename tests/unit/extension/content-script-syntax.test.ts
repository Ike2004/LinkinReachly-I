import vm from 'node:vm'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('raw extension content scripts', () => {
  it('parse without syntax errors before any test-only preprocessing', () => {
    const scripts = ['content-utils.js', 'content-connect.js', 'content-apply.js', 'content.js']

    expect(() => {
      for (const script of scripts) {
        const source = readFileSync(resolve(process.cwd(), 'extension', script), 'utf8')
        new vm.Script(source, { filename: script })
      }
    }).not.toThrow()
  })
})
