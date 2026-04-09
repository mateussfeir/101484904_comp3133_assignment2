import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';
import { LOGIN_MUTATION, SIGNUP_MUTATION } from '../graphql/queries';
import { AuthPayload, User } from '../models/user';

interface AuthResponse {
  login?: AuthPayload;
  signup?: AuthPayload;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly tokenKey = 'employee_token';
  private readonly userKey = 'employee_user';
  private readonly authStateSubject = new BehaviorSubject<boolean>(this.hasToken());
  readonly authState$ = this.authStateSubject.asObservable();

  constructor(private readonly apollo: Apollo) {}

  login(email: string, password: string): Observable<AuthPayload> {
    return this.apollo.mutate<AuthResponse>({
      mutation: LOGIN_MUTATION,
      variables: { email, password }
    }).pipe(
      map((result) => result.data?.login as AuthPayload),
      tap((payload) => this.persistAuth(payload))
    );
  }

  signup(username: string, email: string, password: string): Observable<AuthPayload> {
    return this.apollo.mutate<AuthResponse>({
      mutation: SIGNUP_MUTATION,
      variables: { username, email, password }
    }).pipe(
      map((result) => result.data?.signup as AuthPayload),
      tap((payload) => this.persistAuth(payload))
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.authStateSubject.next(false);
    this.apollo.client.resetStore().catch(() => undefined);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getCurrentUser(): User | null {
    const rawUser = localStorage.getItem(this.userKey);
    return rawUser ? JSON.parse(rawUser) as User : null;
  }

  isAuthenticated(): boolean {
    return this.hasToken();
  }

  private persistAuth(payload: AuthPayload): void {
    localStorage.setItem(this.tokenKey, payload.token);
    localStorage.setItem(this.userKey, JSON.stringify(payload.user));
    this.authStateSubject.next(true);
    this.apollo.client.resetStore().catch(() => undefined);
  }

  private hasToken(): boolean {
    return typeof localStorage !== 'undefined' && !!localStorage.getItem(this.tokenKey);
  }
}
