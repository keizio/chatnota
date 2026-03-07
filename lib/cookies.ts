const TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const TOKEN_EXPIRY_KEY = 'token_expiry';

export function setToken(token: string, rememberMe: boolean = false): void {
  if (typeof window === 'undefined') return;
  
  const maxAge = rememberMe ? 30 * 24 * 60 * 60 : 24 * 60 * 60;
  document.cookie = `${TOKEN_KEY}=${token};path=/;max-age=${maxAge};SameSite=Lax`;
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  
  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === TOKEN_KEY) {
      return value;
    }
  }
  return null;
}

export function setRefreshToken(token: string, rememberMe: boolean = false): void {
  if (typeof window === 'undefined') return;
  
  const maxAge = rememberMe ? 30 * 24 * 60 * 60 : 24 * 60 * 60;
  document.cookie = `${REFRESH_TOKEN_KEY}=${token};path=/;max-age=${maxAge};SameSite=Lax`;
}

export function getRefreshToken(): string | null {
  if (typeof window === 'undefined') return null;
  
  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === REFRESH_TOKEN_KEY) {
      return value;
    }
  }
  return null;
}

export function setTokenExpiry(timestamp: number): void {
  if (typeof window === 'undefined') return;
  document.cookie = `${TOKEN_EXPIRY_KEY}=${timestamp};path=/;max-age=${86400};SameSite=Lax`;
}

export function getTokenExpiry(): number | null {
  if (typeof window === 'undefined') return null;
  
  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === TOKEN_EXPIRY_KEY) {
      return parseInt(value, 10);
    }
  }
  return null;
}

export function clearTokens(): void {
  if (typeof window === 'undefined') return;
  
  document.cookie = `${TOKEN_KEY}=;path=/;max-age=0;SameSite=Lax`;
  document.cookie = `${REFRESH_TOKEN_KEY}=;path=/;max-age=0;SameSite=Lax`;
  document.cookie = `${TOKEN_EXPIRY_KEY}=;path=/;max-age=0;SameSite=Lax`;
}

export function isTokenExpired(): boolean {
  const expiry = getTokenExpiry();
  if (!expiry) return true;
  return Date.now() > expiry * 1000;
}
