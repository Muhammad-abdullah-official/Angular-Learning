import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users = [
    { id: 1, name: 'Ali', active: true },
    { id: 2, name: 'Ahmed', active: false },
    { id: 3, name: 'Abdullah', active: true },
  ];
  getUsers() {
    return [...this.users];
  }
}
