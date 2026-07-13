import type { LanguageCode } from '../types/translation';

const SPANISH_MARKERS = /[ñáéíóúü¿¡]/i;
const SPANISH_WORDS = new Set([
  'hola',
  'gracias',
  'por',
  'favor',
  'español',
  'cómo',
  'qué',
  'dónde',
  'cuándo',
  'porqué',
  'sí',
  'está',
  'estoy',
  'tengo',
  'somos',
  'ellos',
  'ellas',
  'mundo',
  'casa',
  'agua',
  'comida',
  'amigo',
  'familia',
  'mañana',
  'tarde',
  'noche',
  'bien',
  'mal',
  'muy',
  'también',
  'pero',
  'porque',
  'cuando',
  'donde',
  'quien',
  'nombre',
  'idioma',
  'traducir',
  'traducción',
]);

const ENGLISH_WORDS = new Set([
  'hello',
  'thanks',
  'please',
  'english',
  'how',
  'what',
  'where',
  'when',
  'why',
  'yes',
  'the',
  'and',
  'you',
  'your',
  'world',
  'house',
  'water',
  'food',
  'friend',
  'family',
  'morning',
  'afternoon',
  'night',
  'good',
  'very',
  'also',
  'but',
  'because',
  'name',
  'language',
  'translate',
  'translation',
]);

/**
 * Heuristic language detection for English vs Spanish input.
 * Returns null when confidence is too low.
 */
export function detectLanguage(text: string): LanguageCode | null {
  const trimmed = text.trim();
  if (trimmed.length < 2) {
    return null;
  }

  if (SPANISH_MARKERS.test(trimmed)) {
    return 'es';
  }

  const words = trimmed
    .toLowerCase()
    .split(/[^\p{L}\p{N}']+/u)
    .filter(Boolean);

  if (words.length === 0) {
    return null;
  }

  let spanishScore = 0;
  let englishScore = 0;

  for (const word of words) {
    if (SPANISH_WORDS.has(word)) {
      spanishScore += 1;
    }
    if (ENGLISH_WORDS.has(word)) {
      englishScore += 1;
    }
  }

  if (spanishScore === 0 && englishScore === 0) {
    return null;
  }

  if (spanishScore > englishScore) {
    return 'es';
  }

  if (englishScore > spanishScore) {
    return 'en';
  }

  return null;
}
