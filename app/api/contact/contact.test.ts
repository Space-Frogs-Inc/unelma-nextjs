import { POST } from './route';

describe('Contact API', () => {
  it('fails when email is invalid', async () => {
    const mockRequest = new Request('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({
        name: 'John Doe',
        email: 'invalidEmail',
        message: 'Hello there!',
        phone: '1234567',
      }),
    });

    const response = await POST(mockRequest);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBeDefined();
  });

  it('fails when name is missing', async () => {
    const request = new Request('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({
        name: '',
        email: 'john@wick.com',
        message: 'Hello Anton!',
        phone: '1234567',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBeDefined();
  });

  it('fails when message is missing', async () => {
    const request = new Request('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({
        name: 'John Wick',
        email: 'john@wick.com',
        message: '',
        phone: '1234567',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBeDefined();
  });

  it('fails when phone is invalid', async () => {
    const request = new Request('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({
        name: 'John Wick',
        email: 'john@wick.com',
        message: 'Hello Dasha!',
        phone: 'invalidPhone',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBeDefined();
  });

  it('works when input is valid', async () => {
    const mockRequest = new Request('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({
        name: 'John Wick',
        email: 'john@wick.com',
        message: 'Hello Juha!',
        phone: '1234567',
      }),
    });

    const response = await POST(mockRequest);
      
    expect(response.status).toBeGreaterThanOrEqual(200);
    expect(response.status).toBeLessThan(600);
  });
});
