import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ContactService } from '../services/contact.service'; // 🔥 ADD THIS

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  contactForm: FormGroup;
  isSubmitting = false;
  submitted = false;

  topics = [
    { icon: '✈️', label: 'Booking Help' },
    { icon: '💰', label: 'Payments' },
    { icon: '🗺️', label: 'Trip Planning' },
    { icon: '🔄', label: 'Cancellations' },
    { icon: '🎁', label: 'Offers & Deals' },
    { icon: '🐛', label: 'Report a Bug' },
  ];

  selectedTopic = '';

  get f() { return this.contactForm.controls; }
  get msgLen() { return this.f['message'].value?.length || 0; }

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService   // 🔥 INJECT SERVICE
  ) {
    this.contactForm = this.fb.group({
      name:    ['', [Validators.required, Validators.minLength(3)]],
      email:   ['', [Validators.required, Validators.email]],
      phone:   ['', [Validators.pattern(/^[0-9]{10}$/)]],
      message: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(500)]]
    });
  }

  selectTopic(label: string) {
    this.selectedTopic = this.selectedTopic === label ? '' : label;
  }

  // 🔥 SINGLE FUNCTION (FINAL)
  submit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const formData = {
      ...this.contactForm.value,
      topic: this.selectedTopic,
      createdAt: new Date()   // 🔥 bonus
    };

    this.contactService.addContact(formData)
      .then(() => {
        alert("Message sent successfully!");
        this.submitted = true;
        this.contactForm.reset();
        this.selectedTopic = '';
      })
      .catch(err => {
        console.error(err);
      })
      .finally(() => {
        this.isSubmitting = false;
      });
  }
}