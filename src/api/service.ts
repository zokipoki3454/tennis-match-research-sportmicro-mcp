import client from './client';

export async function fetchMatches() {
  return await client.matches.get();
}