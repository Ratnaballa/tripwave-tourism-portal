import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css'
})
export class NotFound {
  constructor(private router: Router) {}
  goHome()        { this.router.navigate(['/home']); }
  goDestinations(){ this.router.navigate(['/destinations']); }
  goPackages()    { this.router.navigate(['/packages']); }
  goContact()     { this.router.navigate(['/contact']); }
}
