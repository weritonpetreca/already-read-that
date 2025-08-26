// Documentação: Este componente é responsável por exibir a página de perfil do usuário.
// Ele utiliza o 'localStorage' para descobrir qual bruxo está logado e, em seguida,
// usa o ApiService para buscar todos os dados detalhados desse bruxo.
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile.component.html'
})
export class ProfileComponent implements OnInit {
  witcher: any = null; // Propriedade para guardar os dados do bruxo
  errorMessage = '';

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    const witcherId = localStorage.getItem('witcherId');

    if (witcherId) {
      // Se encontrarmos um ID, pedimos ao serviço para buscar o perfil
      this.apiService.getWitcherById(+witcherId).subscribe({
        next: (data) => {
          this.witcher = data;
        },
        error: (err: any) => {
          this.errorMessage = 'Could not load the Witcher profile. Please try logging in again.';
          console.error(err);
        }
      });
    } else {
      this.errorMessage = 'No Witcher is currently logged in.';
    }
  }
}