import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from "./user/user.component";
import { DUMMY_USERS } from './dummy-users';
import { TasksComponent } from "./tasks/tasks.component"; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users = DUMMY_USERS;
  selectedUserId = 'u1';

  onSelectedUser(id: string){
    this.selectedUserId = id;
    }

    get selectedUserName(){
     // return this.users.find(user => user.id == this.selectedUserId)!;

      for(let i = 0; i < this.users.length; i++){
        if(this.users[i].id == this.selectedUserId){
          return this.users[i].name;
        }
      }
      return '';
    }
}
