import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconArrowBack } from '../icons/icon-arrow-back/icon-arrow-back';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { UserService } from '../../services/user-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  imports: [RouterLink, IconArrowBack, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private registerForm!: FormGroup;
  private userService: UserService;
  private formBuilder: FormBuilder;
  private name: FormControl;
  private email: FormControl;
  private password: FormControl;
  private repeatPassword: FormControl;

  constructor(formBuilder: FormBuilder, userService: UserService) {
    this.formBuilder = formBuilder;
    this.userService = userService;

    this.name = new FormControl('', [Validators.required, Validators.minLength(5)]);
    this.email = new FormControl('', [Validators.required, Validators.email]);
    this.password = new FormControl('', [Validators.required, Validators.minLength(8)]);
    this.repeatPassword = new FormControl('', [Validators.required, Validators.minLength(8)]);

    this.registerForm = new FormGroup({
      name: this.name,
      email: this.email,
      password: this.password,
      repeatPassword: this.repeatPassword,
    });
  }

  private createUser() {
    const createUserDTO = this.registerForm.value as Register;

    this.userService.create(createUserDTO).subscribe({
      next: (data) => {
        // Mostramos el mensaje de éxito del backend
        Swal.fire({
          title: 'Éxito',
          text: data.content,
          icon: 'success',
        });
      },
      error: (error) => {
        // Mostramos el mensaje de error del backend
        Swal.fire({
          title: 'Error',
          text: error.error.content,
          icon: 'error',
        });
      },
    });
  }

  public passwordMatchvalidator(formGroup: FormGroup) {
    const password: string = formGroup.get('password')?.value;
    const repeatPassword: string = formGroup.get('repeatPassword')?.value;

    return password == repeatPassword ? null : { passwordsMismatch: true };
  }
}
