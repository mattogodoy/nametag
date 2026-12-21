import { describe, it, expect } from 'vitest';
import { normalizeDefaultOptions } from '../../lib/customFields/defaults';

describe('normalizeDefaultOptions', () => {
  it('drops defaults that are not options', () => {
    expect(normalizeDefaultOptions(['a', 'x'], ['a', 'b'], true)).toEqual(['a']);
  });

  it('keeps several defaults for multi-select', () => {
    expect(normalizeDefaultOptions(['b', 'a'], ['a', 'b'], true)).toEqual(['b', 'a']);
  });

  it('keeps only the first default for single-select', () => {
    expect(normalizeDefaultOptions(['b', 'a'], ['a', 'b'], false)).toEqual(['b']);
  });

  it('removes duplicates', () => {
    expect(normalizeDefaultOptions(['a', 'a'], ['a'], true)).toEqual(['a']);
  });
});
