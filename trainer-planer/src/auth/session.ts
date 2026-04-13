const AUTH_KEY = "fv_ravensburg_trainingsplaner_auth";
const USER_KEY = "fv_ravensburg_trainingsplaner_user";

export function isLoggedIn(): boolean {
  return sessionStorage.getItem(AUTH_KEY) === "1";
}

export function setLoggedIn(value: boolean, username?: string) {
  if (value) {
    sessionStorage.setItem(AUTH_KEY, "1");
    if (username) sessionStorage.setItem(USER_KEY, username);
  } else {
    sessionStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem(USER_KEY);
  }
}

export function getUsername(): string {
  return sessionStorage.getItem(USER_KEY) ?? "";
}
