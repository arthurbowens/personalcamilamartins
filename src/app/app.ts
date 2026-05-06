import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly currentYear = new Date().getFullYear();

  /** Troque pelo DDD + número, só dígitos (ex.: 5521999887766). */
  readonly whatsappHref =
    'https://wa.me/5511999999999?text=' +
    encodeURIComponent('Olá, Camila! Gostaria de saber mais sobre seus treinos.');
}
