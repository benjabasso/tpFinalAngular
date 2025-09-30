import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Home } from './views/home/home';
import { Products } from './views/products/products';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Home, Products],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('clase-3');

  nombre: string = 'Benjamin';
  edad: number = 15;
  mascotas: string[] = ['Firulais', 'Michi', 'Nina' ];

  cambiarNombre() {
    this.nombre = 'Juan';
  }
  aumentarEdad() {
    this.edad++;
  }
  
}

