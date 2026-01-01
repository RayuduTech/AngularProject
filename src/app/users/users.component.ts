import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from './user.service';
import { Router } from '@angular/router';
import { UserFormComponent } from './user-form/user-form.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, UserFormComponent],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent { 

  users: any[] = [];
  showTable = false;
  selectedUser: any = null;

  constructor(private us: UserService) {}

  loadUsers() {
    this.us.getUsers().subscribe(data => {
      this.users = data;
      this.showTable = true;
    });
  }

  editUser(u: any) {
    this.selectedUser = u;
  }

  deleteUser(id: number) {
    this.us.deleteUser(id).subscribe(() => {
      this.loadUsers(); // refresh table
    });
  }
}
