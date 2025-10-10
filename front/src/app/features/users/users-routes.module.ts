import {NgModule} from '@angular/core';
import {UserListComponent} from "./user-list/user-list.component";
import {RouterModule} from "@angular/router";


@NgModule({
  imports: [RouterModule.forChild([
    {
      path: '', component: UserListComponent
    },
    {
      path: '**',
      redirectTo: '',
    }
  ])],
})
export class UsersRoutesModule {
}
