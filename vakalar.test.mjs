import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as islemler from './donustur.mjs'

const veri = readFileSync(new URL('./vakalar.csv', import.meta.url), 'utf8')
const [, ...satirlar] = veri.trimEnd().split(/\r?\n/u)

for (const satir of satirlar) {
  const [id, islem, girdi, beklenen, neden] = satir.split(';')
  test(id + ' — ' + neden, () => {
    if (beklenen === 'HATA') {
      assert.throws(() => islemler[islem](girdi), RangeError)
    } else {
      assert.equal(islemler[islem](girdi), beklenen)
    }
  })
}
