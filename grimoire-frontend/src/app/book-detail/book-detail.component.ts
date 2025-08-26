import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';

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

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const bookId = +idParam;
      this.apiService.getBookById(bookId).subscribe(data => {
        this.book = data;
      });
    }
  }

  signAsRead(): void {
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
        setTimeout(() => this.router.navigate(['/profile']), 2000);
      },
      error: (err) => {
        this.feedbackMessage = 'Could not register reading. You may have already read this book.';
        this.isError = true;
        console.error(err);
      }
    });
  }
}