import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor() { }
  getCurrentUserId(): string | null | number {
    const currentUser = localStorage.getItem('user');
    if (!currentUser) {
      return null;
    }
    try {
      const parsed = JSON.parse(currentUser) as { id?: string };
      console.log(parsed.id);
      return parsed.id ?? null;
    } catch (e) {
      console.error('Failed to parse stored user', e);
      return null;
    }
  }
}
