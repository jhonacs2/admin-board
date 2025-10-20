import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../environments/environment";
import {ApiResponse} from "../../interfaces/api-response.model";
import {User} from "../store";
import {Observable} from "rxjs";
import {map, take} from "rxjs/operators";

@Injectable({providedIn: 'root'})
export class UsersService {
  private readonly API_URL = environment.apiUrl;

  constructor(private _http: HttpClient) {
  }

  public getProfile(token: string): Observable<User> {
    return this._http.get<ApiResponse<User>>(`${this.API_URL}/users/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      }
    })
      .pipe(map(user => user.data), take(1))
  }
}
