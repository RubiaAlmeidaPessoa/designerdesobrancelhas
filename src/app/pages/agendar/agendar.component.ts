import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-agendar',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './agendar.component.html',
  styleUrl: './agendar.component.css'
})
export class AgendarComponent {

  constructor(private router: Router) {}

  servicos = [
    { nome: 'Design de Sobrancelhas', preco: 60 },
    { nome: 'Design + Henna', preco: 80 },
    { nome: 'Design + Tintura', preco: 90 },
    { nome: 'Micropigmentação Fio a Fio', preco: 350 },
    { nome: 'Shadow Line', preco: 300 },
    { nome: 'Brow Lamination', preco: 120 },
    { nome: 'Remoção a Laser', preco: 150 },
    { nome: 'Micropigmentação Labial', preco: 400 },
    { nome: 'Retoque Micropigmentação', preco: 150 },
    { nome: 'Avaliação', preco: 0 }
  ];

  horariosDisponiveis = [
    '09:00', '10:00', '11:00',
    '13:00', '14:00', '15:00',
    '16:00', '17:00'
  ];

  // dados do cliente
  servico = '';
  data = '';
  horario = '';
  nome = '';
  telefone = '';
  email = '';

  // 🔥 MÉTODO QUE FALTAVA
  confirmar() {
    // enviando tudo para a página de confirmação:
    this.router.navigate(['/confirmacao'], {
      state: {
        servico: this.servico,
        data: this.data,
        horario: this.horario,
        nome: this.nome,
        telefone: this.telefone,
        email: this.email
      }
    });
  }
}
