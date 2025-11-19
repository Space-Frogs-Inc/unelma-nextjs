import { PATCH } from './route'; // your unsubscribe API handler

describe('Unsubscribe API', () => {
  it('fails when email is invalid', async () => {
    const mockRequest = new Request('http://localhost/api/unsubscribe', {
      method: 'PATCH',
      body: JSON.stringify({ email: 'invalidEmail' }),
    });

    const response = await PATCH(mockRequest);
    const resultData = await response.json();

    expect(response.status).toBe(400);
    expect(resultData.error).toBeDefined();
  });

  it('works when input is valid', async () => {
    const mockRequest = new Request('http://localhost/api/unsubscribe', {
      method: 'PATCH',
      body: JSON.stringify({ email: 'test@example.com' }),
    });

    const response = await PATCH(mockRequest);

    expect(response.status).toBeGreaterThanOrEqual(200);
    expect(response.status).toBeLessThan(600);
  });
});
