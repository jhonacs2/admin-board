import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {first, map} from "rxjs/operators";
import {environment} from "../../../../environments/environment";
import {LoginRequest, LoginResponse} from "../../../core/store";
import {ApiResponse} from "../../../interfaces/api-response.model";
import {CreateUserDto} from "../../../interfaces/user.model";

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = environment.apiUrl;

  constructor(private http: HttpClient) {
  }

  public login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<ApiResponse<LoginResponse>>(`${this.API_URL}/auth/login`, credentials)
      .pipe(map(response => response.data), first());
  }

  public register(userData: CreateUserDto): Observable<LoginResponse> {
    return this.http.post<ApiResponse<LoginResponse>>(`${this.API_URL}/auth/register`, userData)
      .pipe(map(response => response.data), first());
  }

  public logout(): Observable<void> {
    return this.http.post<void>(`${this.API_URL}/auth/logout`, {});
  }

  public refreshToken(refreshToken: string): Observable<{ success: boolean; data: { accessToken: string } }> {
    return this.http.post<{ success: boolean; data: { accessToken: string } }>(
      `${this.API_URL}/auth/refresh`,
      {refreshToken}
    );
  }

  // /**
  //  * Obtener el perfil del usuario actual
  //  */
  // getProfile(accessToken?: string): Observable<User> {
  //   const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
  //   return this.http.get<User>(`${this.API_URL}/auth/profile`, { headers });
  // }
  //
  // /**
  //  * Solicitar recuperación de contraseña
  //  */
  // forgotPassword(email: string): Observable<{ success: boolean; message: string }> {
  //   return this.http.post<{ success: boolean; message: string }>(
  //     `${this.API_URL}/auth/forgot-password`,
  //     { email }
  //   );
  // }
  //
  // /**
  //  * Resetear contraseña
  //  */
  // resetPassword(token: string, newPassword: string): Observable<{ success: boolean; message: string }> {
  //   return this.http.post<{ success: boolean; message: string }>(
  //     `${this.API_URL}/auth/reset-password`,
  //     { token, newPassword }
  //   );
  // }
}
