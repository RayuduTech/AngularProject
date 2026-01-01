import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.component.html'
})
export class UserFormComponent {

  @Input() user: any = { username: '', email: '' };
  @Output() saved = new EventEmitter();

  constructor(private us: UserService) {}

  save() {
    if (this.user.id) {
      this.us.updateUser(this.user.id, this.user).subscribe(() => this.saved.emit());
    } else {
      this.us.createUser(this.user).subscribe(() => this.saved.emit());
    }
  }
}
