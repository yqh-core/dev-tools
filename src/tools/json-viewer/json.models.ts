import { type MaybeRef, get } from '@vueuse/core';
import JSON5 from 'json5';
import { assertSafeJsonNumbers } from '@/utils/json-number-precision';

export { sortObjectKeys, formatJson };

export function getJsonParseErrorMessage(rawJson: string): string {
  try {
    JSON5.parse(rawJson);
  }
  catch (error) {
    if (error instanceof Error) {
      const syntaxError = error as Error & {
        lineNumber?: unknown;
        columnNumber?: unknown;
      };
      const hasLocation = Number.isInteger(syntaxError.lineNumber)
        && Number.isInteger(syntaxError.columnNumber);
      if (hasLocation && /\\bat\\s+\\d+:\\d+\\s*$/.test(error.message)) {
        return error.message;
      }
      if (hasLocation) {
        return `${error.message} (line ${syntaxError.lineNumber}, column ${syntaxError.columnNumber})`;
      }
      return error.message || 'Provided JSON is not valid.';
    }
  }
  return 'Provided JSON is not valid.';
}

function sortObjectKeys<T>(obj: T): T {
  if (typeof obj !== 'object' || obj === null) {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(sortObjectKeys) as unknown as T;
  }

  return Object.keys(obj)
    .sort((a, b) => a.localeCompare(b))
    .reduce((sortedObj, key) => {
      sortedObj[key] = sortObjectKeys((obj as Record<string, unknown>)[key]);
      return sortedObj;
    }, {} as Record<string, unknown>) as T;
}

function formatJson({
  rawJson,
  sortKeys = true,
  indentSize = 3,
}: {
  rawJson: MaybeRef<string>
  sortKeys?: MaybeRef<boolean>
  indentSize?: MaybeRef<number>
}) {
  const source = get(rawJson);
  assertSafeJsonNumbers(source);
  const parsedObject = JSON5.parse(source);

  return JSON.stringify(get(sortKeys) ? sortObjectKeys(parsedObject) : parsedObject, null, get(indentSize));
}
