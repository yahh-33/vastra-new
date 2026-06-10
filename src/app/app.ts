import { Component, signal } from '@angular/core';
import {RouterOutlet} from "@angular/router";
import { Navbar } from './navbar/navbar';
import { Carousel } from './carousel/carousel';
import { Footer } from "./footer/footer";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, RouterOutlet, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('vastra');
}