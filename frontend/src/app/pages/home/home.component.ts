import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './home.component.css',
  template: `
    <div class="hero-container">
      <!-- Animated gradient background elements -->
      <div class="bg-glow-1"></div>
      <div class="bg-glow-2"></div>

      <!-- Main Content Container (Glassmorphism) -->
      <div class="glass-panel">
        <h1 class="title">
          Site Escape
        </h1>
        <p class="description">
          Wkrocz do wirtualnego escape roomu. Rozwiązuj zagadki, odkrywaj tajemnice i znajdź wyjście. Czas ucieka.
        </p>
        
        <div class="button-group">
          <button routerLink="/rooms" class="btn-primary">
            Wybierz Pokój
          </button>
          <button class="btn-secondary">
            Zaloguj się
          </button>
        </div>
      </div>
    </div>
  `
})
export class HomeComponent {}
