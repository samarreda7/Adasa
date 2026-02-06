import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  afterNextRender,
  ChangeDetectorRef,
  Component,
  inject,
} from '@angular/core';
import { Posts, SiteData } from '../posts';
import { Author } from '../article';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  authors: Author[] = [];
  private readonly productService = inject(Posts);
  private cdr = inject(ChangeDetectorRef);

  constructor() {
    afterNextRender(() => {
      this.getAuthors();
    });
  }

  getAuthors(): void {
    this.productService.getProducts().subscribe({
      next: (data: SiteData) => {
        const authorsMap = new Map<string, Author>();
        data.posts.forEach((post) => {
          if (!authorsMap.has(post.author.name)) {
            authorsMap.set(post.author.name, post.author);
          }
        });
        this.authors = Array.from(authorsMap.values());
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading data:', error);
        this.cdr.detectChanges();
      },
    });
  }
}
