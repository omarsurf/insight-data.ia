/**
 * delivery.test.ts — Échappement des valeurs écrites dans le tableur.
 */
import { describe, expect, it } from 'vitest';
import { safeCell } from './delivery';

describe('safeCell', () => {
  it('neutralise les débuts de formule', () => {
    expect(safeCell('=1+1')).toBe("'=1+1");
    expect(safeCell('@SUM(A1)')).toBe("'@SUM(A1)");
    expect(safeCell('-2+3')).toBe("'-2+3");
    expect(safeCell('\tdonnée')).toBe("'\tdonnée");
  });

  it('neutralise un numéro de téléphone, qui commence par « + »', () => {
    expect(safeCell('+212600000000')).toBe("'+212600000000");
  });

  it('laisse un texte ordinaire intact', () => {
    expect(safeCell('Bonjour, je cherche à automatiser nos devis.')).toBe('Bonjour, je cherche à automatiser nos devis.');
    expect(safeCell('')).toBe('');
  });
});
