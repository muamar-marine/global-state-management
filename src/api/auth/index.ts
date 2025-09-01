import bcrypt from 'bcryptjs';
import Cookies from 'js-cookie';
import jwtEncode from 'jwt-encode';

import type { LoginParamsProps, LoginResponseProps } from './auth-api.type';

import { kAuthCookieKey, kAuthCredential } from '../../constants/auth.consts';
import { useAuthStore } from '../../stores/auth';
import type { AuthUserType } from '../../types/auth/user';

const SECRET = import.meta.env.VITE_JWT_SECRET;

export class AuthApi {
  static login({
    username,
    password,
  }: LoginParamsProps): Promise<LoginResponseProps> {
    return new Promise((resolve, reject) => {
      const isPasswordValid = bcrypt.compareSync(
        password || '',
        kAuthCredential.password
      );

      setTimeout(() => {
        if (username === kAuthCredential.username && isPasswordValid) {
          const payload:AuthUserType = {
            id: kAuthCredential.id,
            name: kAuthCredential.name,
            roles: kAuthCredential.roles,
            username: kAuthCredential.username,
            exp: Math.floor(Date.now() / 1000) + 3600,
          };

          const token = jwtEncode(payload, SECRET);

          Cookies.set(kAuthCookieKey.accessToken, token, { expires: 30 });

          useAuthStore.getState().setToken(token);
          useAuthStore.getState().setUser(payload);

          resolve({ token });
        } else {
          reject(new Error('Invalid username or password'));
        }
      }, 1500);
    });
  }
  static logout() {
    Cookies.remove(kAuthCookieKey.accessToken);
    useAuthStore.getState().clearAuth();
  }
}
