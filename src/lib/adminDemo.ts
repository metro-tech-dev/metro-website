const DEMO_SESSION_KEY = 'metro-admin-demo';

export function isAdminDemoEnabled() {
  return import.meta.env.DEV;
}

export function isAdminDemoSession() {
  return isAdminDemoEnabled() && window.sessionStorage.getItem(DEMO_SESSION_KEY) === 'true';
}

export function startAdminDemoSession() {
  if (!isAdminDemoEnabled()) return false;
  window.sessionStorage.setItem(DEMO_SESSION_KEY, 'true');
  return true;
}

export function endAdminDemoSession() {
  window.sessionStorage.removeItem(DEMO_SESSION_KEY);
}
