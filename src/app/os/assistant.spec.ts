import { answer, run } from './assistant';

describe('assistant', () => {
  it('answers from the fixed list and opens the matching app', () => {
    expect(answer('What is Morph?').open).toBe('morph');
    expect(answer('Which stack?').open).toBe('skills');
    expect(answer('the weather').open).toBeUndefined();
  });

  it('runs terminal commands', () => {
    expect(run(' CV ').open).toBe('cv');
    expect(run('projects').text).toContain('morph');
    expect(run('constructor').text).toBe('command not found');
  });
});
