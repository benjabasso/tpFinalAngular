import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import {ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [Header, Footer, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  contactForm;

  constructor(private fb: FormBuilder) {
    const {required, email, minLength} = Validators;
    this.contactForm = this.fb.group({
      name: ['', [required, minLength(3)]],
      email: ['', [required, email]],
      message: ['',[required, minLength(10)]]
    });
  }

  onSubmit() {
  if (this.contactForm.valid) {
    console.log('Form Submitted!', this.contactForm.value);
    this.contactForm.reset();
    alert('Gracias por contactarnos, te responderemos pronto.');
  } 
  }
}