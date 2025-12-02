import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import SignIn from '../models/signIn.model';
import SignUp from '../models/signUp.model';
import { Users } from '../models/users.model';
import { Router } from '@angular/router';
import { FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  constructor(private http: HttpClient, private _router: Router) { }

  private baseUrl = 'http://localhost:8080/api/users';
  getUsers() : Observable<any>{
    return this.http.get(`${this.baseUrl}/getAllUsers`, { withCredentials: true });
  }

  //הוספתי פונקציה כדי לשלוח נתוני SIGNIN
  signingIn(signIn: SignIn): Observable<any>{
    return this.http.post<any>(`${this.baseUrl}/signIn`,signIn);
  }

  singingUp(signUp:FormData) : Observable<any>{
    return this.http.post<any>(`${this.baseUrl}/signUp`,signUp);
  }

  // getThoughtsByUserId(userId: Number): Observable<any>{
  //   return this.http.get<any>(`GET http://localhost:8080/api/thoughts/getThoughtsByUserId/${userId}`);
  // }

  getUserById(userId: number): Observable<any>{
    return this.http.get<any>(`${this.baseUrl}/getUser/${userId}`);
  }

  //לעשות פונקציה כזו בJAVA
  // signingOut(userId: number): Observable<any>{
  //   return this.http.post<any>(`${this.baseUrl}/signOut`,{userId});
  // }
  signingOut(): Observable<any> {
    return this.http.post(`${this.baseUrl}/signOut`, {}, { responseType: 'text' as 'json' });
  }
  

  signOut(): void {
    this.signingOut().subscribe({
      next: (res) => {
        console.log("Signed out successfully", res);
        localStorage.removeItem("userId");
        alert("Signed out successfully")
      },
      error: (err) => {
        console.log("Error signing out", err);
      }
    });
  }

    signIn(signInForm : FormGroup) {
    // console.log(this.signInForm.value);
    this.signingIn(signInForm.value).subscribe({
      next: (res) => {
        console.log(res);
        alert("התחברת בהצלחה!");
        localStorage.setItem("userId", res.id);
        this._router.navigate(["/my-account"]);
      },
      error: (err) => {
        if (err.status === 409) {
          alert('שגיאה: משתמש אחר כבר מחובר למערכת!');
        }
        // console.log(err);
        console.log("no no no");
      }
    })

  }



}
