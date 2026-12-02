const test = require('node:test');
const assert = require('node:assert');
const { ellipse } = require('./');

test('four steps close the rim and keep a given name', () => {
  const out = ellipse([0, 0], 1, 1, { steps: 4, properties: { name: 'a' } });
  const ring = out.geometry.coordinates[0];
  assert.equal(ring.length, 5);
  assert.deepEqual(ring[0], ring[ring.length - 1]);
  assert.equal(out.properties.name, 'a');
});
