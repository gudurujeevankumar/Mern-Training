export const DEFAULT_AVATAR =
  "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";

export const getStoredToken = () => {
  try {
    const raw = localStorage.getItem("JWT_TOKEN");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("USER_DATA");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setStoredAuth = (token, user) => {
  if (token) {
    localStorage.setItem("JWT_TOKEN", JSON.stringify(token));
  }
  if (user) {
    localStorage.setItem("USER_DATA", JSON.stringify(user));
  }
};

export const clearStoredAuth = () => {
  localStorage.removeItem("JWT_TOKEN");
  localStorage.removeItem("USER_DATA");
};
