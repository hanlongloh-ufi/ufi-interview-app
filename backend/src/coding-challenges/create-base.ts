import assert from 'node:assert/strict';

// TODO: Implement createBase so that both assertions pass.

const addSix = createBase(6);

assert.equal(addSix(1), 7);
assert.equal(addSix(20), 26);

console.log('########## COMPLETE ##########');