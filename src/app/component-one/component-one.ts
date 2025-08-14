import { Component } from '@angular/core';
import { Shared } from '../services/shared';

@Component({
  selector: 'app-component-one',
  templateUrl: './component-one.html',
  styleUrl: './component-one.scss',
})
export class ComponentOne {
  constructor(private sharedService: Shared) {}

  takeDataToSend(value: string) {
    this.sharedService.updateData(value);
  }
}
