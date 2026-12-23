import { describe, expect, it } from 'vitest'
import Vue from 'vue'
import plugin, * as api from '../src/index.js'
import pkg from '../package.json'

Vue.config.productionTip = false
Vue.config.devtools = false

const install = (p) => {
  const Local = Vue.extend()
  Local.use(p)
  return { filter: (n, ...a) => Local.filter(n)(...a), vm: new Local() }
}
const { filter, vm } = install(plugin)

const cases = [
  ['typoJsonRichText', ['%3Cp%3ETruly%20unique.%3C%2Fp%3E'], '<p>Truly unique.</p>'],
  ['typoLowerCase', [' LoWERcase StrInG '], 'lowercase string'],
  ['typoSmartTypeset', ['\'Some curly... "quotes" for this quote.\' -- Some Guy'],
    '\u2018Some curly\u2026 \u201cquotes\u201d for this quote.\u2019\u2009\u2014\u2009Some Guy'],
  ['typoStripTags', ['<span>No <strong>bold</strong>.</span>'], 'No bold.'],
  ['typoTitleCase', ['My amazing tItLe'], 'My Amazing Title'],
  ['typoUpperCase', ['I need attention!'], 'I NEED ATTENTION!'],
  ['typoWidow', ['A widow at the end'], 'A widow at the\u00A0end'],
  ['typoWidow', ['A widow at the end', 3], 'A widow at the end'],
  ['typoWidow', ['A widow at the ending', 3], 'A widow at the\u00A0ending']
]

describe('full plugin', () => {
  it.each(cases)('%s(%j)', (name, args, expected) => {
    expect(filter(name, ...args)).toBe(expected)
    expect(vm[`$${name}`](...args)).toBe(expected)
  })

  it('keeps the original $jsonRichText method', () => {
    expect(vm.$jsonRichText('a%20b')).toBe('a b')
  })

  it('returns undefined for empty values', () => {
    for (const [name] of cases) expect(filter(name, '')).toBeUndefined()
  })
})

describe('individual plugins', () => {
  const names = [...new Set(cases.map(([name]) => name))]
  it.each(names)('%s installs its own filter only', (name) => {
    const Local = Vue.extend()
    const added = []
    api[name].install({ filter: (n) => added.push(n), prototype: Local.prototype })
    expect(added).toEqual([name])
  })
})

it('exports the package version', () => expect(api.version).toBe(pkg.version))
