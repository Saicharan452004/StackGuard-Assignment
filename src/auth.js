
const USER_KEY = 'stackguard_user';
const CONFIG_KEY = 'stackguard_configKey';

export function signIn(email, password) {
  const user = { email, createdAt: Date.now() };
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export function signUp(email, password) {
  return signIn(email, password);
}

export function signOut() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(CONFIG_KEY);
}

export function isAuthenticated() {
  return !!localStorage.getItem(USER_KEY);
}

export function setConfigKey(key) {
  localStorage.setItem(CONFIG_KEY, key);
}

export function getConfigKey() {
  return localStorage.getItem(CONFIG_KEY);
}

export function hasConfigKey() {
  const k = getConfigKey();
  return typeof k === 'string' && k.length >= 100 && k.length <= 1000;
}
