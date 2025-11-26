import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-painel',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './painel.component.html',
  styleUrl: './painel.component.css'
})
export class PainelComponent {

  agendamentos = [
    {
      nome: 'Maria Fernanda',
      servico: 'Design de Sobrancelhas',
      data: '25/03/2025',
      horario: '14:00',
      telefone: '(11) 99888-7766',
      email: 'maria@example.com'
    },
    {
      nome: 'Julia Santos',
      servico: 'Micropigmentação',
      data: '26/03/2025',
      horario: '09:00',
      telefone: '(11) 97777-1122',
      email: 'julia@example.com'
    }
  ];

}
