import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { IconArrowBack } from '../icons/icon-arrow-back/icon-arrow-back';

@Component({
  selector: 'app-register',
  imports: [ToastModule, RouterLink, IconArrowBack],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {}
