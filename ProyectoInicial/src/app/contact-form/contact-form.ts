import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-form',
  standalone: false,
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm {
  onSubmit(form: any): void {
    if (form.valid) {
      console.log('Formulario perfecto, Se ha enviado!', form.value);
      console.log('form:', form.value);
    }else {
      console.log('Formulario no válido');
    }
} 
}
