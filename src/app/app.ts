import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LearningBasics } from './learning-basics/learning-basics';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LearningBasics],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-app');
}
