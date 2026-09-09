import { Injectable, signal } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private usersSignal = signal<User[]>([
    { id: 1, name: 'Ali', active: true },
    { id: 2, name: 'Ahmed', active: false },
    { id: 3, name: 'Abdullah', active: true },
  ]);

  readonly users = this.usersSignal.asReadonly();

  addUser(user: User) {
    this.usersSignal.update((users) => [...users, user]);
  }
}
