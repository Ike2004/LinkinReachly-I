import vm from 'node:vm'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export function loadContentBundle(): void {
  const scripts = ['content-utils.js', 'content-connect.js', 'content-apply.js', 'content.js']
  for (const script of scripts) {
    const source = readFileSync(resolve(process.cwd(), 'extension', script), 'utf8')
    vm.runInThisContext(source, { filename: script })
  }
}
