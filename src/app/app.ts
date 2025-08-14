import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComponentOne } from './component-one/component-one';
import { ComponentTwo } from './component-two/component-two';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ComponentOne, ComponentTwo],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('twoWayBinding');
}
