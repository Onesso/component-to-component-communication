import { Component, OnInit } from '@angular/core';
import { Shared } from '../services/shared';

@Component({
  selector: 'app-component-two',
  imports: [],
  templateUrl: './component-two.html',
  styleUrl: './component-two.scss',
})
export class ComponentTwo implements OnInit {
  receivedValue = '';

  constructor(private sharedService: Shared) {}

  ngOnInit() {
    this.sharedService.data$.subscribe((value) => {
      this.receivedValue = value;
    });
  }

  takeDataToSendToComponentOne(value: string) {
    this.sharedService.updateData(value);
  }
}
