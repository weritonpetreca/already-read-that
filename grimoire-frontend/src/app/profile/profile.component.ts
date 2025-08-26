// Documentação: Este componente é responsável por exibir a página de perfil do usuário.
// Ele utiliza o 'localStorage' para descobrir qual bruxo está logado e, em seguida,
// usa o ApiService para buscar todos os dados detalhados desse bruxo.
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../services/api.service';
import { Witcher } from '../models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileComponent implements OnInit {
  private apiService = inject(ApiService);

  witcher = signal<Witcher | null>(null);
  errorMessage = signal('');

  ngOnInit(): void {
    const witcherId = localStorage.getItem('witcherId');

    if (witcherId) {
      // Se encontrarmos um ID, pedimos ao serviço para buscar o perfil
      this.apiService.getWitcherById(+witcherId).subscribe({
        next: (data: Witcher) => {
          this.witcher.set(data);
        },
        error: (err) => {
          this.errorMessage.set('Could not load the Witcher profile. Please try logging in again.');
          console.error(err);
        }
      });
    } else {
      this.errorMessage.set('No Witcher is currently logged in.');
    }
  }
}