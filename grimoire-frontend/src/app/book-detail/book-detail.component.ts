import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';
import { forkJoin, of } from 'rxjs';
import { Book, Witcher } from '../models';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private apiService = inject(ApiService);

  book = signal<Book | null>(null);
  feedbackMessage = signal('');
  isError = signal(false);
  isAlreadyRead = signal(false);
  isLoggedIn = signal(false);
  justSignedAsRead = signal(false);

  // Signal computado para estado derivado
  xpGranted = computed(() => {
    const pages = this.book()?.pages;
    return pages ? 1 + Math.floor(pages / 100) : 0;
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const witcherIdString = localStorage.getItem('witcherId');
    this.isLoggedIn.set(!!witcherIdString);

    if (!idParam) {
      this.feedbackMessage.set('Book ID not found in URL.');
      this.isError.set(true);
      return;
    }

    const bookId = +idParam;

    const book$ = this.apiService.getBookById(bookId);
    const witcher$ = this.isLoggedIn()
      ? this.apiService.getWitcherById(+(witcherIdString as string))
      : of(null);

    forkJoin({ book: book$, witcher: witcher$ }).subscribe({
      next: ({ book, witcher }) => {
        this.book.set(book);
        if (witcher && book) {
          const hasRead = witcher.readBooks.some((b) => b.id === book.id);
          this.isAlreadyRead.set(hasRead);
        }
      },
      error: (err) => {
        console.error('Error fetching data:', err);
        this.feedbackMessage.set('Could not load book details.');
        this.isError.set(true);
      },
    });
  }

  signAsRead(): void {
    if (this.isAlreadyRead()) return;

    const witcherIdString = localStorage.getItem('witcherId');
    const currentBook = this.book();

    if (!witcherIdString || !currentBook) {
      this.feedbackMessage.set('Error: Witcher not authenticated or book not found.');
      this.isError.set(true);
      return;
    }

    const witcherId = +witcherIdString;
    const bookId = currentBook.id;

    this.apiService.signAsRead(witcherId, bookId).subscribe({
      next: () => {
        this.feedbackMessage.set('Reading registered successfully! Your grimoire has been updated.');
        this.isError.set(false);
        this.justSignedAsRead.set(true);
      },
      error: (err) => {
        this.feedbackMessage.set('An error occurred while registering the reading.');
        this.isError.set(true);
        console.error(err);
      }
    });
  }
}