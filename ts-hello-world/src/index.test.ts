import { describe, it, expect } from 'vitest';
import { greet } from './index';

describe('greet', () => {
  it('greets the world by default', () => {
    expect(greet()).toBe('Hello, World!');
  });

  it('greets a named person', () => {
    expect(greet('Alice')).toBe('Hello, Alice!');
  });
});
