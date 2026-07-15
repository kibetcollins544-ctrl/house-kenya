import { describe, expect, it, beforeEach } from 'vitest';
import { clearAuthSession, getStoredAuth, saveAuthSession } from './auth';

describe('auth storage helpers', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('stores and retrieves a logged-in user session', () => {
    saveAuthSession('token-123', { id: 1, fullName: 'Jane Doe' });

    const auth = getStoredAuth();

    expect(auth.token).toBe('token-123');
    expect(auth.user.fullName).toBe('Jane Doe');

    clearAuthSession();
    expect(getStoredAuth().token).toBeNull();
  });
});
