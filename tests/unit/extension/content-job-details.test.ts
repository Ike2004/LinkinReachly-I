/** @vitest-environment jsdom */
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { loadContentBundle } from './load-content-bundle'

describe('extractJobDetails selector validation', () => {
  beforeAll(() => {
    ;(globalThis as unknown as { chrome?: unknown }).chrome = {
      runtime: {
        id: 'test-extension-id',
        onMessage: { addListener: vi.fn() }
      }
    }
    loadContentBundle()
  })

  it('returns ok:false when title and company are both empty', () => {
    document.body.innerHTML = '<main></main>'
    const hooks = (globalThis as unknown as { __loaContentTestHooks?: { extractJobDetails: () => unknown } })
      .__loaContentTestHooks
    const res = hooks!.extractJobDetails() as { ok: boolean; detail: string }
    expect(res.ok).toBe(false)
    expect(res.detail).toContain('job_selectors_miss')
  })

  it('returns ok:true when job title and company nodes exist', () => {
    document.body.innerHTML = `
      <div>
        <h1 class="jobs-unified-top-card__job-title">Staff Engineer</h1>
        <div class="jobs-unified-top-card__company-name"><a href="#">Acme Corp</a></div>
      </div>
    `
    const hooks = (globalThis as unknown as { __loaContentTestHooks?: { extractJobDetails: () => unknown } })
      .__loaContentTestHooks
    const res = hooks!.extractJobDetails() as { ok: boolean; data: { title: string; company: string } }
    expect(res.ok).toBe(true)
    expect(res.data.title).toContain('Staff Engineer')
    expect(res.data.company).toContain('Acme')
  })
})
