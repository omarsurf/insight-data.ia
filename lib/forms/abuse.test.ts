/**
 * abuse.test.ts — Compteur d'envois par adresse.
 * Chaque test emploie une adresse qui lui est propre : le compteur est
 * partagé par tout le module.
 */
import { describe, expect, it } from 'vitest';
import { recordAttempt } from './abuse';

describe('recordAttempt', () => {
  it('accepte cinq envois puis refuse le sixième', () => {
    const results = Array.from({ length: 6 }, () => recordAttempt('1.1.1.1'));
    expect(results).toEqual([false, false, false, false, false, true]);
  });

  it('compte chaque adresse séparément', () => {
    for (let i = 0; i < 5; i += 1) recordAttempt('2.2.2.2');
    expect(recordAttempt('2.2.2.2')).toBe(true);
    expect(recordAttempt('3.3.3.3')).toBe(false);
  });

  it('oublie les envois sortis de la fenêtre de dix minutes', () => {
    const start = Date.now();
    for (let i = 0; i < 5; i += 1) recordAttempt('4.4.4.4', start);
    expect(recordAttempt('4.4.4.4', start)).toBe(true);
    // Une seconde avant la fin de la fenêtre, la limite tient toujours.
    expect(recordAttempt('4.4.4.4', start + 10 * 60 * 1000 - 1000)).toBe(true);
    expect(recordAttempt('4.4.4.4', start + 10 * 60 * 1000)).toBe(false);
  });
});
