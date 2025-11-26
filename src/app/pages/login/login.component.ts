import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  email: string = '';
  senha: string = '';

  constructor(private router: Router) {}

  login() {
    const emailCorreto = 'dayse@designer.com';
    const senhaCorreta = '123456';

    if (this.email === emailCorreto && this.senha === senhaCorreta) {
      this.router.navigate(['/painel']);
    } else {
      alert('Email ou senha incorretos');
    }
  }
}

