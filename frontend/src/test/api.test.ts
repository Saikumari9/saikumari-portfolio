import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ApiError, api, getStoredToken, setStoredToken } from '../services/api';

describe('API service layer', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('injects Bearer token on authenticated calls', async () => {
    setStoredToken('secret-token-123');
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ user: { id: 1, username: 'admin' } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    await api.getMe();
    const calledHeaders = fetchMock.mock.calls[0][1]?.headers as Headers;
    expect(calledHeaders.get('Authorization')).toBe('Bearer secret-token-123');
  });

  it('clears token and dispatches sp-auth-expired on authenticated 401', async () => {
    setStoredToken('expired-token');
    const expiredSpy = vi.fn();
    window.addEventListener('sp-auth-expired', expiredSpy);

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ error: 'Session expired.' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    await expect(api.getOverview()).rejects.toBeInstanceOf(ApiError);
    expect(getStoredToken()).toBeNull();
    expect(expiredSpy).toHaveBeenCalledTimes(1);

    window.removeEventListener('sp-auth-expired', expiredSpy);
  });

  it('preserves validation details inside ApiError', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({ error: 'Validation failed.', details: { email: ['Invalid email.'] } }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    );

    try {
      await api.submitContact({
        full_name: 'Test',
        email: 'bad',
        subject: 'Hi',
        message: 'Short msg here.',
      });
    } catch (err) {
      expect(err).toBeInstanceOf(ApiError);
      expect((err as ApiError).status).toBe(400);
      expect((err as ApiError).details?.email).toEqual(['Invalid email.']);
    }
  });
});
