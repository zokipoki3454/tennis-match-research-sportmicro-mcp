import { createSportmicroClient } from '@modelcontextprotocol/sdk';

const mockApiKey = 'testApiKey';

const client = createSportmicroClient({
  apiKey: mockApiKey,
});

const logSpy = jest.spyOn(console, 'log').mockImplementation();

describe('Sportmicro Client', () => {
  it('should be defined', () => {
    expect(client).toBeDefined();
  });

  it('should initialize with api key', () => {
    expect(client.apiKey).toEqual(mockApiKey);
  });
});

logSpy.mockRestore();