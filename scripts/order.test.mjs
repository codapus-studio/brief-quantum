import test from 'node:test';
import assert from 'node:assert/strict';
import { editorialOrder, articlePath } from '../src/lib/order.mjs';

const item = (date, importance, title) => ({ id: title, data:{ date, importance, title } });
test('date first, then importance, then title', () => {
  const values = [item('2026-12-02','A','Old'),item('2026-12-03','C','Brief'),item('2026-12-03','A','Zebra'),item('2026-12-03','A','Alpha')];
  assert.deepEqual(values.sort(editorialOrder).map(a => a.id), ['Alpha','Zebra','Brief','Old']);
});
test('article URLs stay independent of editorial importance', () => {
  assert.equal(articlePath('2026/12/2026-12-03-agent-runtimes','2026-12-03'),'2026-12-03/agent-runtimes');
});
test('inconsistent filing or filename fails fast', () => {
  assert.throws(() => articlePath('2026/11/2026-12-03-agent-runtimes','2026-12-03'));
  assert.throws(() => articlePath('2026/12/2026-12-02-agent-runtimes','2026-12-03'));
});
