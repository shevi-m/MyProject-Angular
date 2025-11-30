import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class LikesService {


  constructor(private http: HttpClient) { }
   private baseUrl = 'http://localhost:8080/api/likes';
  
     addLike(userId: number, thoughtId: number): Observable<any> {
        let params = new HttpParams()
      .set('userId', userId.toString()) // הופכים למחרוזת
      .set('thoughtId', thoughtId.toString());

    // 2. הגדרת אובייקט האפשרויות
    const options = {
        params: params
    };
      return this.http.post<any>(`${this.baseUrl}/addLikes`,{}, options);
    }
}