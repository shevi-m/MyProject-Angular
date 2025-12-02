import { Component, OnInit } from '@angular/core';
import { Thought } from '../models/thought.model';
import { ThoughtService } from '../services/thought.service';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { ChangeDetectorRef } from '@angular/core';
import { LikesService } from '../services/likes.service';
@Component({
  selector: 'app-thought-details',
  imports: [CommonModule, RouterOutlet],
  templateUrl: './thoughtDetails.html',
  styleUrl: './thoughtDetails.css',
})
export class ThoughtDetails implements OnInit {

  constructor(private _thoughtService: ThoughtService, private route: ActivatedRoute, private sanitizer: DomSanitizer, private router: Router, private cdRef: ChangeDetectorRef, private likesService:LikesService) { }

  thought!: Thought;
  //פונקציה המקבלת את ההגיג לי איידי מהשרת
  ngOnInit(): void {
    var id: number;
    this.route.params.subscribe((params) => {
      id = params['id']
      this._thoughtService.getThoughtById(id).subscribe({
        next: (res) => {
          this.thought = res;
          //לרענן את התצוגה
          this.cdRef.detectChanges();
          console.log(this.thought);
          console.log(this.thought.userDTO);
          
          

        },
        error: (err) => {
          console.log(err);
        }
      })
    })
  }

  //פונקצית המרת התמונה
  getImageUrl(base64Image: string): SafeUrl {
    const fullUrl = 'data:image/jpeg;base64,' + base64Image;
    // חובה לעקוף את מנגנון האבטחה של Angular (DomSanitizer) עבור Data URIs
    return this.sanitizer.bypassSecurityTrustUrl(fullUrl);
  }

  responsing(thoughtId: number) {
    localStorage.setItem("thoughtId", thoughtId.toString());
    this.router.navigate(['/add-response']);
  }
//אני פה
//בשגיאה שלי היא בשרת בפונקצית הוספת לייק
//פה אני בעצם שולפת את האיידי מהלוקאל סטורייג ולוקחת את האיידי של ההגיג ויחד שולחת אתום לשרת לפונקיה בקונרולר של הלייק הבודקת האם יש כבר כזה או לא
  like() {
    const userIdString = localStorage.getItem("userId");
    if(userIdString) {
      const userId = parseInt(userIdString);
        this.likesService.addLike(userId, this.thought.id).subscribe({
      next: (res) => {
        console.log("like added successfully");
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
    else {
      alert("first you need to log in");
      return;
    }
  }
}
