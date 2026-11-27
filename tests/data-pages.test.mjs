import { test } from 'node:test'
import assert from 'node:assert/strict'
import { collectDataPages } from '../src/dataPages.ts'

test('loads full annual statements and learned rules beyond the single-response cap', async () => {
  const expected = Array.from({length: 1251}, (_, id) => ({id}))
  const ranges = []
  const actual = await collectDataPages(async (from, to) => { ranges.push([from,to]); return {data:expected.slice(from,to+1),error:null} })
  assert.deepEqual(actual,expected)
  assert.deepEqual(ranges,[[0,499],[500,999],[1000,1499]])
})

test('a failed later page rejects instead of returning a misleading partial total', async () => {
  await assert.rejects(collectDataPages(async from => from ? {data:null,error:Error('Network failed')} : {data:Array(500).fill({id:1}),error:null}), /Network failed/)
  assert.deepEqual(await collectDataPages(async () => ({data:[],error:null})),[])
})
