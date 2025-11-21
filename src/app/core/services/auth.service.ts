import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';

export interface User {
  id?: number;
  email: string;
  password: string;
  token?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenKey = 'access_token';
  private _userSubject = new BehaviorSubject<User | null>(null);

  constructor(private http: HttpClient) {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this._userSubject.next(JSON.parse(storedUser));
    }
  }

  login(email: string, password: string): Observable<User> {
    return this.http.post<User>('https://dummyjson.com/auth/login', {username:email, password}).pipe(tap(user => {
      localStorage.setItem('user', JSON.stringify(user));
      this._userSubject.next(user);
    }), map(user => user))
  }
}
