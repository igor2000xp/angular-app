import { Component, input } from '@angular/core';

@Component({
  selector: 'app-learning-basics',
  imports: [],
  templateUrl: './learning-basics.html',
  styleUrl: './learning-basics.scss'
})
export class LearningBasics {
  title = input<string>();
}
