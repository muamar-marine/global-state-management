import { create } from 'zustand';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode';
import { kAuthCookieKey } from '../../constants/auth.consts';
import type { AuthUserType } from '../../types/auth/user';

interface AuthState {
  token: string | null;
  user: AuthUserType | null;
  setToken: (token: string | null) => void;
  setUser: (user: AuthUserType | null) => void;
  clearAuth: () => void;
}

const initialToken = Cookies.get(kAuthCookieKey.accessToken) || null;

let initialUser: AuthUserType | null = null;

if (initialToken) {
  try {
    const decoded = jwtDecode<AuthUserType>(initialToken);
    if (decoded.exp * 1000 > Date.now()) {
      initialUser = decoded;
    } else {
      Cookies.remove(kAuthCookieKey.accessToken); // expired
    }
  } catch {
    Cookies.remove(kAuthCookieKey.accessToken); // corrupt token
  }
}

export const useAuthStore = create<AuthState>((set) => ({
  token: initialToken,
  user: initialUser,

  setToken: (token) => set({ token }),
  setUser: (user) => set({ user }),
  clearAuth: () => set({ token: null, user: null }),
}));
