import client from './client';

export async function fetchMatches() {
  const matches = await client.matches.get();
  return matches;
}