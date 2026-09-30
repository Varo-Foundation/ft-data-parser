// tests/utils.test.ts

import { toCamelCase, toObjectKey, toCamelCalseObjectKey } from '../src/utils';

test('converts string to camelCase and removes spaces', () => {
  expect(toCamelCase('Hello World')).toBe('helloWorld');
  expect(toCamelCase('Convert this string')).toBe('convertThisString');
  expect(toCamelCase('convert THIS String')).toBe('convertThisString');
  expect(toCamelCase('Single')).toBe('single');
  expect(toCamelCase('')).toBe('');
  expect(toCamelCase(' multiple   spaces  ')).toBe('multipleSpaces');
});


test('converts string to camelCased object key by removing spaces, camelcasing, and removing the trailing colon', () => {
  expect(toCamelCalseObjectKey('Hello World:')).toBe('helloWorld')
  expect(toCamelCalseObjectKey('  Int Sensor timeout:  ')).toBe('intSensorTimeout')
  expect(toCamelCalseObjectKey('Hello 1:1 World:')).toBe('hello1:1World')
});


test('converts string to object key by trimming and removing only the trailing colon', () => {
  expect(toObjectKey(' Alarm:')).toBe('Alarm')
  expect(toObjectKey('  Int Sensor timeout:  ')).toBe('Int Sensor timeout')
  expect(toObjectKey('0:')).toBe('0')
  expect(toObjectKey('Hello 1:1 World')).toBe('Hello 1:1 World')
  expect(toObjectKey('CID: 62200010')).toBe('CID: 62200010')
  expect(toObjectKey('Hello World::')).toBe('Hello World:')
})
