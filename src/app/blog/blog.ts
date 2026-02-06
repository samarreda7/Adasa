import { Article } from './../article';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Posts } from '../posts';

export interface SiteData {
  posts: Article[];
}

@Component({
  selector: 'app-blog',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog implements OnInit {
  private readonly productService = inject(Posts);
  private cdr = inject(ChangeDetectorRef);

  allArticles: Article[] = [];
  paginatedArticles: Article[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 6;
  totalPages: number = 0;
  pages: number[] = [];
  ArticlesCount: number = 0;

  ngOnInit() {
    this.getProducts();
  }

  getProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data: SiteData) => {
        this.allArticles = data.posts;
        this.ArticlesCount = data.posts.length;
        this.totalPages = Math.ceil(this.allArticles.length / this.itemsPerPage);
        this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        this.updatePaginatedArticles();
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading data:', error);
        this.cdr.detectChanges();
      },
    });
  }

  updatePaginatedArticles() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedArticles = this.allArticles.slice(startIndex, endIndex);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePaginatedArticles();
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedArticles();
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedArticles();
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  }
}
