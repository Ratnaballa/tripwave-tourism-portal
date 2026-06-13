import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class ContactService {

  constructor(private firestore: Firestore) {}

  addContact(data: any) {
    const ref = collection(this.firestore, 'contacts');
    return addDoc(ref, data);
  }
}