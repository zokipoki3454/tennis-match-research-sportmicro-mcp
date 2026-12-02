import { createSportmicroClient } from '@modelcontextprotocol/sdk';

const client = createSportmicroClient({
  apiKey: process.env.SPORTMICRO_API_KEY,
});

export default client;

// Workaround for TypeScript to find type declarations
declare module '@modelcontextprotocol/sdk';

// Check for successful connection and SDK existence
if (!client) {
    console.error('Sportmicro SDK client not initialized.');
} else {
    console.log('Sportmicro SDK client initialized successfully.');
}
