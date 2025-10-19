import {ChangeDetectionStrategy, Component} from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {AuthStateFacade} from "../../../core/store/auth/auth-state.facade";
import {share} from "rxjs/operators";

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = this._authStateFacade.selectIsLoading().pipe(share());
  errorMessage = this._authStateFacade.selectErrorMessage();
  showPassword = false;
  showConfirmPassword = false;

  constructor(private _authStateFacade: AuthStateFacade,
              private _router: Router,
              private _fb: FormBuilder,) {
    this.registerForm = this._fb.group({
      firstname: ['', [Validators.required, Validators.minLength(2)]],
      lastname: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      acceptTerms: [true, [Validators.requiredTrue]]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (!password || !confirmPassword) {
      return null;
    }

    return password.value === confirmPassword.value ? null : {passwordMismatch: true};
  }

  get firstname() {
    return this.registerForm.controls['firstname'].value;
  }

  get lastName() {
    return this.registerForm.controls['lastname'].value;
  }

  get email() {
    return this.registerForm.get('email');
  }

  get password() {
    return this.registerForm.get('password');
  }

  get confirmPassword() {
    return this.registerForm.get('confirmPassword');
  }

  get acceptTerms() {
    return this.registerForm.get('acceptTerms');
  }

  get passwordsMatch(): boolean {
    return !this.registerForm.errors?.['passwordMismatch'];
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this._authStateFacade.register({
        firstName: this.registerForm.get('firstname')?.value,
        lastName: this.registerForm.get('lastname')?.value,
        password: this.registerForm.get('password')?.value,
        email: this.registerForm.get('email')?.value,
      })
    } else {
      Object.keys(this.registerForm.controls).forEach(key => {
        const control = this.registerForm.get(key);
        if (control?.invalid) {
          control.markAsTouched();
        }
      });
    }
  }

  navigateToLogin(): void {
    this._router.navigate(['/auth/login']);
  }
}
