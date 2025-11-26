import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirmar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirmacao.component.html',
  styleUrl: './confirmacao.component.css'
})
export class ConfirmacaoComponent {

  dados: any = {};

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    this.dados = nav?.extras.state ?? {};
  }

  modificar() {
    this.router.navigate(['/agendar'], { state: this.dados });
  }

  voltarHome() {
    this.router.navigate(['/']);
  }
}
