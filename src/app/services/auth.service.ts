import { Injectable, signal, computed } from '@angular/core';
import { Auth, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword } from '@angular/fire/auth';

export interface AuthUser {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private auth: Auth) {}

  private readonly KEY = 'tripwave_user';

  private _user = signal<AuthUser | null>(this.loadUser());

  readonly currentUser = this._user.asReadonly();
  readonly isLoggedIn = computed(() => !!this._user());

  get user$() {
    return {
      subscribe: (fn: (u: AuthUser | null) => void) => {
        fn(this._user());
        return { unsubscribe() {} };
      }
    };
  }

  private loadUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(this.KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  getUser(): AuthUser | null {
    return this._user();
  }

  getUserEmail(): string {
    return this._user()?.email ?? '';
  }

  // 🔥 LOCAL LOGIN (optional fallback)
  login(email: string, password: string, name: string): boolean {
    if (!email || !password) return false;

    const user: AuthUser = {
      name: name.trim() || 'Traveler',
      email,
      isLoggedIn: true
    };

    localStorage.setItem(this.KEY, JSON.stringify(user));
    this._user.set(user);

    return true;
  }

  // 🔥 GOOGLE LOGIN (FIXED)
  loginWithGoogle() {
    const provider = new GoogleAuthProvider();

    return signInWithPopup(this.auth, provider)
      .then((res: any) => {
        const user: AuthUser = {
          name: res.user.displayName || 'Google User',
          email: res.user.email || '',
          isLoggedIn: true
        };

        localStorage.setItem(this.KEY, JSON.stringify(user));
        this._user.set(user);

        console.log("Google login success:", user);
        return user;
      })
      .catch((err: any) => {
        console.error("Google login error:", err);
        throw err;
      });
  }

  // 🔥 SIGNUP
  signup(email: string, password: string) {
    return createUserWithEmailAndPassword(this.auth, email, password);
  }

  // 🔥 FIREBASE LOGIN (FIXED)
  loginFirebase(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password)
      .then((res: any) => {
        const user: AuthUser = {
          name: res.user.displayName || 'User',
          email: res.user.email || '',
          isLoggedIn: true
        };

        localStorage.setItem(this.KEY, JSON.stringify(user));
        this._user.set(user);

        console.log("Email login success:", user);
        return user;
      });
  }

  logout() {
    const email = this.getUserEmail();

    localStorage.removeItem(this.KEY);
    this._user.set(null);

    console.log('[AuthService] User logged out:', email);
  }
}