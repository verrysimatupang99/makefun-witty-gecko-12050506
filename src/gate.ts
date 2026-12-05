const MAX_CHARACTERS = 200;

export function validateEntry(text: string): string[] {
  const problems: string[] = [];
  const characters = [...text];

  if (text.trim().length === 0) {
    problems.push("entry is empty or whitespace-only");
  }

  if (characters.length > MAX_CHARACTERS) {
    problems.push(`entry has ${characters.length} characters; the gate allows ${MAX_CHARACTERS}`);
  }

  if (/[\r\n]/.test(text)) {
    problems.push("entry must be one line");
  }

  return problems;
}

export function assertValidEntry(text: string): void {
  const problems = validateEntry(text);

  if (problems.length > 0) {
    throw new Error(`invalid entry.txt: ${problems.join("; ")}`);
  }
}
