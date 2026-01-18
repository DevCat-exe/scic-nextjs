import Cookies from 'js-cookie';

export const AUTH_COOKIE_NAME = 'scic_auth_token';

export function setAuthCookie(token) {
  Cookies.set(AUTH_COOKIE_NAME, token, { expires: 7 });
}

export function getAuthCookie() {
  return Cookies.get(AUTH_COOKIE_NAME);
}

export function removeAuthCookie() {
  Cookies.remove(AUTH_COOKIE_NAME);
}

export function isAuthenticated() {
  return !!getAuthCookie();
}

export const MOCK_CREDENTIALS = {
  email: 'admin@scic.com',
  password: 'admin123'
};