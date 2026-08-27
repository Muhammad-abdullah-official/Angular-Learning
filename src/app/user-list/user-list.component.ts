import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserCardComponent } from '../user-card/user-card.component';

@Component({
  selector: 'app-user-list',
  imports: [FormsModule, UserCardComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent {
  users = [
    { id: 1, name: 'Ali', active: true },
    { id: 2, name: 'Ahmed', active: false },
    { id: 3, name: 'Abdullah', active: true },
  ];

  searchText = '';
  selectedUser = '';

  onUserSelected(name: string) {
    this.selectedUser = name;
  }

  get filteredUsers() {
    return this.users.filter((user) =>
      user.name.toLowerCase().includes(this.searchText.toLowerCase()),
    );
  }
}
