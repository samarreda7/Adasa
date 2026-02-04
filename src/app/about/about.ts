import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

interface Author {
  name: string;
  avatar: string;
  role: string;
}

interface Post {
  author: Author;
  [key: string]: any;
}

interface SiteData {
  posts: Post[];
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  authors: Author[] = [];


  ngOnInit(): void {
    fetch('data/data.json')
      .then((res) => res.json())
      .then((data: SiteData) => {
        this.authors = data.posts.map((post) => post.author);
      })
      .catch(console.error);
  }
}
