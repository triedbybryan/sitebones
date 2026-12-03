/**
 * Property 1: Translation key completeness (Requirements 3.5, 10.3, 10.4).
 * Every key referenced by t('...') / labelKey in skeleton and app source, plus
 * the skeleton's TRANSLATION_KEYS, must exist in en, zh and ms for each app,
 * and the three key sets must be identical per app.
 */
import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { TRANSLATION_KEYS } from '../src/schema'
import { en as seEn } from '../../../apps/seroja-beauty/i18n/en'
import { zh as seZh } from '../../../apps/seroja-beauty/i18n/zh'
import { ms as seMs } from '../../../apps/seroja-beauty/i18n/ms'
import { en as jtEn } from '../../../apps/jalan-tours/i18n/en'
import { zh as jtZh } from '../../../apps/jalan-tours/i18n/zh'
import { ms as jtMs } from '../../../apps/jalan-tours/i18n/ms'

const root = resolve(__dirname, '../../..')

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist') continue
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.tsx?$/.test(name) && !/\.(spec|test)\.tsx?$/.test(name)) out.push(p)
  }
  return out
}

const KEY_RE = /\bt\(\s*['"]([A-Za-z0-9_.-]+)['"]/g
const LABEL_RE = /\b[A-Za-z]*Key\s*[:=]\s*['"]([a-z][A-Za-z0-9_]*\.[A-Za-z0-9_.-]+)['"]/g

function referencedKeys(dirs: string[]): Set<string> {
  const keys = new Set<string>()
  for (const dir of dirs) {
    for (const file of walk(dir)) {
      const src = readFileSync(file, 'utf8')
      for (const re of [KEY_RE, LABEL_RE]) {
        re.lastIndex = 0
        let m: RegExpExecArray | null
        while ((m = re.exec(src))) if (m[1]) keys.add(m[1])
      }
    }
  }
  return keys
}

const apps = [
  { name: 'seroja-beauty', dicts: { en: seEn, zh: seZh, ms: seMs } },
  { name: 'jalan-tours', dicts: { en: jtEn, zh: jtZh, ms: jtMs } },
] as const

describe('Property 1: translation key completeness', () => {
  it('finds referenced keys in source (sanity check on the scanner)', () => {
    expect(referencedKeys([join(root, 'packages/skeleton/src')]).size).toBeGreaterThan(10)
  })

  for (const app of apps) {
    describe(app.name, () => {
      const langs = Object.entries(app.dicts) as [string, Record<string, string>][]
      const referenced = referencedKeys([
        join(root, 'packages/skeleton/src'),
        join(root, 'apps', app.name, 'src'),
        join(root, 'apps', app.name, 'config'),
      ])
      const required = new Set<string>([...TRANSLATION_KEYS, ...referenced])

      for (const [lang, dict] of langs) {
        it(`${lang} contains every referenced and TranslationKey key`, () => {
          const missing = [...required].filter((k) => !(k in dict)).sort()
          expect(missing, `Missing ${lang} keys in ${app.name}: ${missing.join(', ')}`).toEqual([])
        })

        it(`${lang} has no empty values`, () => {
          const empty = Object.keys(dict).filter((k) => !dict[k]?.trim())
          expect(empty, `Empty ${lang} values in ${app.name}: ${empty.join(', ')}`).toEqual([])
        })
      }

      it('en, zh and ms key sets are identical', () => {
        const enKeys = Object.keys(app.dicts.en)
        for (const [lang, dict] of langs) {
          const keys = Object.keys(dict)
          const missing = enKeys.filter((k) => !keys.includes(k)).sort()
          const extra = keys.filter((k) => !enKeys.includes(k)).sort()
          expect(
            { missing, extra },
            `${app.name}/${lang} differs from en. Missing: ${missing.join(', ')}; extra: ${extra.join(', ')}`,
          ).toEqual({ missing: [], extra: [] })
        }
      })
    })
  }
})
