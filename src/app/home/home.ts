import { Component, inject, OnInit } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../article';
import { Posts } from '../posts';

export interface SiteData {
  posts: Article[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly productService = inject(Posts);
  private cdr = inject(ChangeDetectorRef);

  articles: Article[] = [];
  recentlyArticles: Article[] = [];
  lightingCount: number = 0;
  portraitCount: number = 0;
  landscapeCount: number = 0;
  techniquesCount: number = 0;
  equipmentCount: number = 0;
  ngOnInit() {
    this.getposts();
  }
  getposts(): void {
    this.productService.getProducts().subscribe({
      next: (data: SiteData) => {
        this.articles = data.posts.slice(0, 3);
        this.recentlyArticles = data.posts.slice(3, 6);
        this.lightingCount = data.posts.filter((post) => post.category === 'إضاءة').length;
        this.portraitCount = data.posts.filter((post) => post.category === 'بورتريه').length;
        this.landscapeCount = data.posts.filter((post) => post.category === 'مناظر طبيعية').length;
        this.techniquesCount = data.posts.filter((post) => post.category === 'تقنيات').length;
        this.equipmentCount = data.posts.filter((post) => post.category === 'معدات').length;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading data:', error);
        this.cdr.detectChanges();
      },
    });
  }
}
