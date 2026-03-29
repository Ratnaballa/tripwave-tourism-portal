import { Injectable } from '@angular/core';
import { Firestore, collection, collectionData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DestinationService {

  constructor(private firestore: Firestore) {}

  getDestinations(): Observable<any[]> {
    const ref = collection(this.firestore, 'destinations');
    return collectionData(ref, { idField: 'id' }) as Observable<any[]>;
  }
}