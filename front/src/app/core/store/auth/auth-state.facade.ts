import {Injectable} from "@angular/core";
import {Store} from "@ngrx/store";
import {LoginRequest} from "./auth.models";
import {login, register} from "./auth.actions";
import {AppState} from "../app.state";
import {selectAccessToken, selectAuthError, selectAuthLoading} from "./auth.selectors";
import {Observable} from "rxjs";
import {CreateUserDto} from "../../../interfaces/user.model";
import * as AuthActions from '../../store/auth/auth.actions';

@Injectable({providedIn: 'root'})
export class AuthStateFacade {
  constructor(private store: Store<AppState>) {
  }

  public login(loginRequest: LoginRequest): void {
    this.store.dispatch(login({credentials: loginRequest}))
  }

  public register(createUserDto: CreateUserDto): void {
    this.store.dispatch(register({data: createUserDto}))
  }

  public logout(): void {
    this.store.dispatch(AuthActions.logout());
  }

  public refreshToken(): void {
    this.store.dispatch(AuthActions.refreshToken());
  }

  public selectIsLoading(): Observable<boolean> {
    return this.store.select(selectAuthLoading);
  }

  public selectErrorMessage(): Observable<string | null> {
    return this.store.select(selectAuthError);
  }

  public selectAccessToken(): Observable<string | null> {
    return this.store.select(selectAccessToken);
  }
}
