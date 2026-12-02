import client from './api/client';

async function main() {
  const matches = await client.matches.get();
  console.log('Fetched matches:', matches);
}

main();