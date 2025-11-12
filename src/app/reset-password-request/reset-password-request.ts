import { Component } from '@angular/core';
import { IconArrowBack } from '../icons/icon-arrow-back/icon-arrow-back';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reset-password-request',
  imports: [IconArrowBack, RouterLink],
  templateUrl: './reset-password-request.html',
  styleUrl: './reset-password-request.css',
})
export class ResetPasswordRequest {
  step: 'request' | 'reset' = 'request';

  requestForm: FormGroup;
  resetForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.requestForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });

    this.resetForm = this.fb.group({
      code: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      repeatPassword: ['', [Validators.required]],
    });
  }

  onRequestSubmit() {
    if (this.requestForm.valid) {
      console.log('Enviando solicitud para:', this.requestForm.value.email);
      // Aquí iría la llamada HTTP al backend
      setTimeout(() => (this.step = 'reset'), 1000);
    }
  }

  onResetSubmit() {
    if (this.resetForm.valid) {
      const { code, newPassword } = this.resetForm.value;
      if (newPassword.trim()) {
        return;
      }
      console.log('Código:', code, 'Nueva contraseña:', newPassword);
      this.step = 'request';
      this.requestForm.reset();
      this.resetForm.reset();
    }
  }
}
