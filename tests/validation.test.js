import assert from 'node:assert/strict'
import test from 'node:test'
import { isPhone } from '../src/utils/validation.js'

test('accepts phone numbers with supported formatting', () => {
  for (const phone of [
    '123456789',
    '  +48 123 456 789  ',
    '+48 (123) 456-789',
    '123456789012345',
  ]) {
    assert.equal(isPhone(phone), true, phone)
  }
})

test('rejects invalid phone numbers', () => {
  for (const phone of [
    'abc123456789',
    '123456789 ext 2',
    '+48+123456789',
    '12345678',
    '1234567890123456',
    '',
    null,
  ]) {
    assert.equal(isPhone(phone), false, String(phone))
  }
})