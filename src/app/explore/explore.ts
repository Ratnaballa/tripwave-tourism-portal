import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { DESTINATIONS } from '../destinations-data';
import { Currency } from '../currency';

@Component({
  selector: 'app-explore',
  imports: [CommonModule, RouterLink],
  templateUrl: './explore.html',
  styleUrl: './explore.css',
})
export class Explore {
  destinationId: string = '';
  destination: any;
  mapUrl: any;
  destinations = DESTINATIONS;

  constructor(
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
    private router: Router,
    public currencyService: Currency
  ) {}

  goToBooking() {
    this.router.navigate(['/bookings', this.destination.id]);
  }

  ngOnInit() {
  this.destinationId = this.route.snapshot.paramMap.get('id') || '';

  this.destination = this.destinations.find(
    d => d.id === +this.destinationId
  );

  if (this.destination) {
    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.google.com/maps?q=' +
      this.destination.lat +
      ',' +
      this.destination.lng +
      '&output=embed'
    );
  }
}
}