const TOKEN_KEY = "token";
const EXPIRY_KEY = "expiry";

// save token
export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);

  // 30 minutes expiry
  const expiryTime = new Date().getTime() + 30 * 60 * 1000;
  localStorage.setItem(EXPIRY_KEY, expiryTime);
};

// get token
export const getToken = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  const expiry = localStorage.getItem(EXPIRY_KEY);

  if (!token || !expiry) return null;

  // check expiry
  if (new Date().getTime() > expiry) {
    removeToken();
    return null;
  }

  return token;
};

// logout
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(EXPIRY_KEY);
};

// check login
export const isAuthenticated = () => {
  return !!getToken();
};
