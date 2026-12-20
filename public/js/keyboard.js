// Letters typed with the keyboard set to the wrong language, turned into those on the same keys in the right one.

const LATIN = "qwertyuiopasdfghjkl;zxcvbnm,.";
const HEBREW = "/'קראטוןםפשדגכעיחלךףזסבהנמצתץ";

const keys = [...LATIN].map((key, i) => [key, HEBREW[i]]);
const toHebrewKey = new Map(keys);
const toLatinKey = new Map(keys.filter(([key]) => /[a-z]/.test(key)).map(([key, letter]) => [letter, key]));

const convert = (text, keyFor) => [...text].map((c) => keyFor.get(c.toLowerCase()) ?? c).join('');

/**
 * Both return the text as it was, unless letters of the other alphabet show that the keyboard is set wrong.
 * `sure` says that they have turned up before in this word. Then the marks are letters too: a final "," was a ת.
 */
export const toHebrew = (text, sure = false) => (sure || /[a-z]/i.test(text) ? convert(text, toHebrewKey) : text);
export const toLatin = (text, sure = false) => (sure || /[א-ת]/.test(text) ? convert(text, toLatinKey) : text);
