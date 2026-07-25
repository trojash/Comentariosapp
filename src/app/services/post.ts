import { HttpClient } from '@angular/common/http';
import { Injectable,inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PostModel } from '../models/post';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private http = inject(HttpClient);
  private apiUrl = "https://jsonplaceholder.typicode.com/comments"

  getPost(): Observable<PostModel[]>{
    return this.http.get<PostModel[]>(this.apiUrl);

  }
}


