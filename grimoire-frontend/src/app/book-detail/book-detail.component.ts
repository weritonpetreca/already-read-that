import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-detail.component.html'
})
export class BookDetailComponent implements OnInit {
  book: any = null;
  feedbackMessage = '';
  isError = false;
  Math = Math;
  isAlreadyRead = false;
  isLoggedIn = false;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const witcherIdString = localStorage.getItem('witcherId');
    this.isLoggedIn = !!witcherIdString;

    if (idParam) {
      const bookId = +idParam;

      if (this.isLoggedIn) {
        const witcherId = +(witcherIdString as string);
        // Busca os dados do livro e do usuário simultaneamente
        forkJoin({
          book: this.apiService.getBookById(bookId),
          witcher: this.apiService.getWitcherById(witcherId)
        }).subscribe({
          next: ({ book, witcher }) => {
            this.book = book;
            // Verifica se o livro atual está na lista de livros lidos do usuário
            if (witcher?.readBooks?.some((b: any) => b.id === this.book.id)) {
              this.isAlreadyRead = true;
            }
          },
          error: (err) => {
            console.error('Error fetching data:', err);
            this.feedbackMessage = 'Could not load book or user details.';
            this.isError = true;
          }
        });
      } else {
        // Se o usuário não estiver logado, busca apenas os detalhes do livro
        this.apiService.getBookById(bookId).subscribe(data => {
          this.book = data;
        });
      }
    }
  }

  signAsRead(): void {
    if (this.isAlreadyRead) return;

    const witcherIdString = localStorage.getItem('witcherId');
    if (!witcherIdString || !this.book) {
      this.feedbackMessage = "Error: Witcher not authenticated or book not found.";
      this.isError = true;
      return;
    }
    const witcherId = +witcherIdString;
    const bookId = this.book.id;

    this.apiService.signAsRead(witcherId, bookId).subscribe({
      next: () => {
        this.feedbackMessage = 'Reading registered successfully! Your grimoire has been updated.';
        this.isError = false;
        this.isAlreadyRead = true; // Atualiza o estado da UI imediatamente
        // setTimeout(() => this.router.navigate(['/profile']), 2000); // Opcional: redirecionar
      },
      error: (err) => {
        this.feedbackMessage = 'An error occurred while registering the reading.';
        this.isError = true;
        console.error(err);
      }
    });
  }
}