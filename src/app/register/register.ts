import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-register',
  imports: [ToastModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {}
