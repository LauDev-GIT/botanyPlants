import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from '../footer/footer.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OnInit } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Identity } from '../../models/identity';
@Component({
  selector: 'bpa-registration',
  standalone: true,
  imports: [FooterComponent, FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css',
})
export class RegistrationComponent implements OnInit {
  registerForm!: FormGroup;

  registerPreview$!: Observable<Identity>;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.registerForm = this.formBuilder.group(
      {
        // Define your form controls here

        last_name: ['Nom', [Validators.required]],
        first_name: ['Prenom', [Validators.required]],
        username: ['Nom Utilisateur', [Validators.required]],
        //imageUrl: [
        //'null',
        //[Validators.required, Validators.pattern(this.urlRegex)],
        //],
        //description: ['null', [Validators.required]],

        // location: ['null'],
      },
      {
        updateOn: 'blur', // Trigger validation on form submission
      },
    );
    //cote reactif du formulaire
    this.registerPreview$ = this.registerForm.valueChanges.pipe(
      map((formValue) => ({
        ...formValue,
        //createdDate: new Date(),
        //id: 0,
        //snapshot: 0,
      })),
    );
  }

  onSubmitForm(): void {
    console.log(this.registerForm.value);
  }
}
