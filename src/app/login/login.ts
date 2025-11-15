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
import { TokenService } from '../../services/token-service';
import { AuthService } from '../../services/auth-service';
import { LoginDTO } from '../models/login-dto';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  imports: [RouterLink, IconArrowBack, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  loginForm!: FormGroup;
  mode: FormControl;
  phone: FormControl;
  email: FormControl;
  password: FormControl;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private tokenService: TokenService,
    private router: Router
  ) {
    this.mode = new FormControl('', Validators.required);
    this.phone = new FormControl('', [Validators.minLength(10), Validators.maxLength(10)]);
    this.email = new FormControl('', Validators.email);
    this.password = new FormControl('', [Validators.required, Validators.minLength(8)]);

    this.loginForm = new FormGroup({
      mode: this.mode,
      phone: this.phone,
      email: this.email,
      password: this.password,
    });
  }

  public isModeValid() {
    if (this.mode.value === 'phone' && !this.phone) return null;
    if (this.mode.value === 'email' && !this.email) return null;

    return { modeInvalid: true };
  }

  handleSubmit() {
    console.log(this.loginForm.value);
  }

  public login() {
    const loginDTO = this.loginForm.value as LoginDTO;

    this.authService.login(loginDTO).subscribe({
      next: (data) => {
        this.tokenService.login(data.content.token); // Guardamos el token usando el servicio de token
        this.router.navigate(['/']).then(() => window.location.reload()); // Redireccionamos al inicio y recargamos la página
      },
      error: (error) => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.error.content, // Mostramos el mensaje de error del backend
        });
      },
    });
  }
}
