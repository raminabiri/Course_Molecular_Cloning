import { describe, expect, it } from 'vitest';
import {
  calculateDilutionVolume,
  calculateDnaFemtomoles,
  emptyProgress,
  isProgress,
  normalizeSearch,
  rcfToRpm,
  rpmToRcf,
} from './domain';

describe('cloning course helpers', () => {
  it('validates and normalizes progress backups', () => {
    expect(isProgress(emptyProgress)).toBe(true);
    expect(isProgress({ ...emptyProgress, scores: { 'exam-1': -1 } })).toBe(false);
    expect(isProgress({ ...emptyProgress, notes: { lesson: 5 } })).toBe(false);
  });

  it('normalizes common Arabic/Persian letter variants for search', () => {
    expect(normalizeSearch('كِتاب يى')).toBe('کِتاب یی');
  });

  it('calculates dilution volume with consistent concentration units', () => {
    expect(calculateDilutionVolume(100, 10, 500)).toBe(50);
    expect(() => calculateDilutionVolume(10, 20, 500)).toThrow(RangeError);
  });

  it('converts DNA mass to approximate femtomoles for double-stranded DNA', () => {
    expect(calculateDnaFemtomoles(10, 1000)).toBeCloseTo(15.1515, 3);
    expect(() => calculateDnaFemtomoles(0, 1000)).toThrow(RangeError);
  });

  it('converts between RPM and RCF using rotor radius', () => {
    const rcf = rpmToRcf(10_000, 10);
    expect(rcf).toBeCloseTo(11_180, 0);
    expect(rcfToRpm(rcf, 10)).toBeCloseTo(10_000, 6);
  });
});
