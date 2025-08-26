import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Book } from '../models';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BookListComponent implements OnInit {
  private apiService = inject(ApiService);

  books = signal<Book[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.apiService.getBooks().subscribe({
      next: (data) => {
        this.books.set(data);
      },
      error: (err) => {
        this.errorMessage.set('Failed to load books. The grimoires might be sealed.');
        console.error(err);
      }
    });
  }
}