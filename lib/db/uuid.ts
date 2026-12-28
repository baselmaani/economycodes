const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/**
 * Postgres rejects a malformed id on a uuid column with a query error, so
 * lookups by an id from outside check it first and report "not found".
 */
export function isUuid(value: string): boolean {
  return UUID.test(value);
}
