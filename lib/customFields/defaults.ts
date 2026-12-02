/**
 * Keeps a SELECT template's default options consistent with its options:
 * drops defaults that are no longer an option, removes duplicates, and keeps
 * at most one default when the field is single-select.
 */
export function normalizeDefaultOptions(
  defaults: string[],
  options: string[],
  allowMultiple: boolean
): string[] {
  const valid = [...new Set(defaults)].filter((d) => options.includes(d));
  return allowMultiple ? valid : valid.slice(0, 1);
}
