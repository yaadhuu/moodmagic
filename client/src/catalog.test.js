import assert from 'node:assert/strict'
import { stat } from 'node:fs/promises'
import { test } from 'node:test'
import { formatTime, getMix, moods, tracks } from './catalog.js'

test('every mood has distinct match and lift mixes with unique tracks', () => {
  for (const { id } of moods) {
    const match = getMix(id, 'match')
    const lift = getMix(id, 'uplift')
    assert.notDeepEqual(match, lift)
    for (const mix of [match, lift]) {
      assert.equal(mix.length, 4)
      assert.equal(new Set(mix.map(track => track.id)).size, mix.length)
      assert.ok(mix.every(track => tracks[track.id] === track))
    }
  }
})

test('every recording has a bundled media file', async () => {
  for (const track of Object.values(tracks)) {
    const file = await stat(new URL('../public' + track.src, import.meta.url))
    assert.ok(file.size > 100_000, track.title)
  }
})

test('player displays finite, nonnegative timestamps', () => {
  assert.equal(formatTime(123.9), '2:03')
  assert.equal(formatTime(Number.NaN), '0:00')
  assert.equal(formatTime(-2), '0:00')
})
