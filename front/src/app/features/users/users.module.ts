import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UserListComponent} from "./user-list/user-list.component";
import {UserFormComponent} from "./user-form/user-form.component";
import {UserDetailComponent} from "./user-detail/user-detail.component";
import {UsersRoutesModule} from "./users-routes.module";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {UsersService} from "../../core/services/users.service";


@NgModule({
  declarations: [
    UserListComponent,
    UserFormComponent,
    UserDetailComponent
  ],
  imports: [
    CommonModule,
    UsersRoutesModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    UsersService
  ]
})
export class UsersModule {
}
