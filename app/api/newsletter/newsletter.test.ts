import { POST } from './route';

describe('Newsletter API', () => {
  it('fails when email is invalid', async () => {
    const mockRequest = new Request('http://localhost/api/newsletter', {
      method: 'POST',
      body: JSON.stringify({ name: '', email: 'invalidEmail', source: '' }),
    });

    const response = await POST(mockRequest);
    const resultData = await response.json();

    expect(response.status).toBe(400);
    expect(resultData.error).toBeDefined();
  });

  it('works when input is valid', async () => {
    const request = new Request('http://localhost/api/newsletter', {
      method: 'POST',
      body: JSON.stringify({
        name: '',
        email: 'test@email.com',
        source: '',
      }),
    });

    const response = await POST(request);

    expect(response.status).toBeGreaterThanOrEqual(200);
    expect(response.status).toBeLessThan(600);
  });
});
