import assert from 'node:assert/strict';

// A palindrome reads the same forward and backward.
const isPalindrome = (input: string): boolean => {
  return true;
};

assert.equal(isPalindrome('madam'), true);
assert.equal(isPalindrome('random'), false);