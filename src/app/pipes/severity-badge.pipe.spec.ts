import { SeverityBadgePipe } from './severity-badge.pipe';

describe('SeverityBadgePipe', () => {
  const pipe = new SeverityBadgePipe();

  it('retourne "Critique" pour CRITICAL', () => {
    expect(pipe.transform('CRITICAL').label).toBe('Crsitique');
  });

  it('retourne "Faible" pour LOW', () => {
    expect(pipe.transform('LOW').label).toBe('Faible');
  });
});