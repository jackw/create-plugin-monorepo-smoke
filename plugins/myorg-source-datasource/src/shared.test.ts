import { formatValue } from '@myorg/shared';

test('formats a value from the shared package', () => {
  expect(formatValue(1)).toBe('1.00 units');
});
