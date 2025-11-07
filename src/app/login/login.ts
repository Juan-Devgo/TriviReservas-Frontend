import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconArrowBack } from '../icons/icon-arrow-back/icon-arrow-back';

@Component({
  selector: 'app-login',
  imports: [RouterLink, IconArrowBack],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {}
