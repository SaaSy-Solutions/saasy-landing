export function publishedEntries<T extends { curated?: boolean }>(entries: T[]): T[];
export function whatsNewName(entries: { version: string; curated?: boolean }[]): string;
