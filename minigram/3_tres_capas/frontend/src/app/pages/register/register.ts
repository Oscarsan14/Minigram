import { Component, inject, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RestApiService } from '../../services/rest-api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  private api = inject(RestApiService);
  private router = inject(Router);

  protected username = signal('');
  protected email = signal('');
  protected password = signal('');
  protected confirmPassword = signal('');
  protected errorMessage = signal('');

  updateUsername(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.username.set(inputElement.value);
  }

  updateEmail(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.email.set(inputElement.value);
  }

  updatePassword(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.password.set(inputElement.value);
  }

  updateConfirmPassword(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.confirmPassword.set(inputElement.value);
  }

  onregister() {

    this.errorMessage.set('');

    if (!this.username() || !this.email() || !this.password()) {
      this.errorMessage.set('Completa todos los campos');
      return;
    }

    if (this.password() !== this.confirmPassword()) {
      this.errorMessage.set('Las contraseñas no coinciden');
      return;
    }

    this.api.register(
      this.username(),
      this.email(),
      this.password()
    ).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.error || 'Error en el registro'
        );
      }
    });
  }
}