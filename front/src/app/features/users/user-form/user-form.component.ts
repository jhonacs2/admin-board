import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  userForm: FormGroup;
  isEditMode = false;
  userId: number | null = null;
  isLoading = false;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['user', Validators.required],
      status: ['active', Validators.required],
      phone: [''],
      address: [''],
      bio: ['']
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.userForm.valid) {
      this.isLoading = true;
      console.log('Form submitted', this.userForm.value);
      // Simular guardado
      setTimeout(() => {
        this.isLoading = false;
      }, 1500);
    } else {
      this.userForm.markAllAsTouched();
    }
  }

  cancel(): void {
    // Navegar de vuelta a la lista
    console.log('Cancel');
  }
}
