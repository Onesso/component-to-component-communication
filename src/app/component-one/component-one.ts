import { Component } from '@angular/core';
import { Shared } from '../services/shared';

@Component({
  selector: 'app-component-one',
  templateUrl: './component-one.html',
  styleUrl: './component-one.scss',
})
export class ComponentOne {
  receivedValueFromComponentTwo = '';
  constructor(private sharedService: Shared) {}

  takeDataToSend(value: string) {
    this.sharedService.updateData(value);
  }
  ngOnInit() {
    this.sharedService.data$.subscribe((value) => {
      this.receivedValueFromComponentTwo = value;
    });
  }
}
