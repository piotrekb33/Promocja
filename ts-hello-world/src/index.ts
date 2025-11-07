export function greet(name?: string): string {
  return `Hello, ${name ?? 'World'}!`;
}

// When run directly (ts-node src/index.ts) print the greeting
if (require.main === module) {
  // eslint-disable-next-line no-console
  console.log(greet());
}
