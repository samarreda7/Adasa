import { Component, OnInit } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';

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

interface SiteData {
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
  articles: Article[] = [];
  recentlyArticles: Article[] = [];
  lightingCount: number = 0;
  portraitCount: number = 0;
  landscapeCount: number = 0;
  techniquesCount: number = 0;
  equipmentCount: number = 0;

  ngOnInit() {
    fetch('data/data.json')
      .then((res) => res.json())
      .then((data: SiteData) => {
        this.articles = data.posts.slice(0, 3);
        this.recentlyArticles = data.posts.slice(3, 6);
        this.lightingCount = data.posts.filter((post) => post.category === 'إضاءة').length;
        this.portraitCount = data.posts.filter((post) => post.category === 'بورتريه').length;
        this.landscapeCount = data.posts.filter((post) => post.category === 'مناظر طبيعية').length;
        this.techniquesCount = data.posts.filter((post) => post.category === 'تقنيات').length;
        this.equipmentCount = data.posts.filter((post) => post.category === 'معدات').length;
      })
      .catch(console.error);
  }
}
