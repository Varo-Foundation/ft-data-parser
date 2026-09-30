// src/utils.ts

/**
 * Converts a string to camelCase and removes spaces.
 * @param str The input string to be converted to camelCase.
 * @returns The camelCased string with spaces removed.
 */
export function toCamelCase(str: string): string {
  return str
    .trim() // Trim leading and trailing spaces
    .split(/\s+/) // Split by one or more spaces
    .map((word, index) => {
      // Lowercase the whole word and capitalize the first letter if it's not the first word
      const lowerCasedWord = word.toLowerCase();
      if (index === 0) {
        return lowerCasedWord;
      }
      return lowerCasedWord.charAt(0).toUpperCase() + lowerCasedWord.slice(1);
    })
    .join('');
}

/**
 * Converts a section header line (e.g. ` Alarm:`) into an object key by trimming it and removing the trailing colon.
 * @param str The section header line
 * @returns The object key
 */
export function toObjectKey(str: string) {
  return str
    .trim()
    .replace(/:$/, '')
}


/**
 * Converts a section header line to a camelCased object key by removing spaces, camelcasing, and removing the trailing colon.
 * @param str The input string to be converted into an object key
 * @returns The object key with spaces removed, camelcased, and the trailing colon removed
 */
export function toCamelCalseObjectKey(str: string) {
  return toCamelCase(
    toObjectKey(
      str
    )
  )
}
