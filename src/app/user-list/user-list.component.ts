import { Component, computed, inject, signal } from '@angular/core';
import { UserService } from '../services/user.service';
import { FormsModule } from '@angular/forms';
import { UserCardComponent } from '../user-card/user-card.component';

@Component({
  selector: 'app-user-list',
  imports: [FormsModule, UserCardComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent {
  searchText = '';
  selectedUser = '';

  private userService = inject(UserService);
  users = this.userService.users;

  get filteredUsers() {
    return this.users().filter((user) =>
      user.name.toLowerCase().includes(this.searchText.toLowerCase()),
    );
  }

  onUserSelected(name: string) {
    this.selectedUser = name;
  }

  addUser() {
    this.userService.addUser({
      id: 4,
      name: 'Hassan',
      active: true,
    });
  }
}
