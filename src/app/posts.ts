import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Article } from './article';

export interface SiteData {
  posts: Article[];
}
@Injectable({
  providedIn: 'root',
})
export class Posts {
  private readonly httpClient = inject(HttpClient);
  
  getProducts(): Observable<SiteData> {
    return this.httpClient.get<SiteData>("/data/data.json"); 
  }
}