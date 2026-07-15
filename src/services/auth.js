const AUTH_STORAGE_KEY = 'nyumbahub-auth';

export function saveAuthSession(token, user) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ token, user }));
}

export function getStoredAuth() {
  const stored = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!stored) {
    return { token: null, user: null };
  }

  try {
    return JSON.parse(stored);
  } catch {
    return { token: null, user: null };
  }
}

export function getAuthToken() {
  return getStoredAuth().token;
}

export function getAuthUser() {
  return getStoredAuth().user;
}

export function clearAuthSession() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}
