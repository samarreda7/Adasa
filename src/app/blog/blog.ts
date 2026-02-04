import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Author {
  name: string;
  avatar: string;
  role: string;
}

interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: Author;
  image: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
}

interface Category {
  name: string;
  count: number;
  color: string;
}

interface SiteData {
  posts: Article[];
  categories: Category[];
}

@Component({
  selector: 'app-blog',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog implements OnInit {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  
  allArticles: Article[] = [];
  paginatedArticles: Article[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 6;
  totalPages: number = 0;
  pages: number[] = [];
  categories: Category[] = [];

  isLoading: boolean = true;
  error: string | null = null;

  ngOnInit() {
    // Only load data in the browser
    if (isPlatformBrowser(this.platformId)) {
      this.loadData();
    } else {
      // On server, just set loading to false
      this.isLoading = false;
    }
  }

  private loadData() {
    this.http.get<SiteData>('/data/data.json').subscribe({
      next: (data) => {
        this.allArticles = data.posts;
        this.categories = data.categories;
        this.totalPages = Math.ceil(this.allArticles.length / this.itemsPerPage);
        this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        this.updatePaginatedArticles();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading data:', error);
        this.error = 'Failed to load articles';
        this.isLoading = false;
      }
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