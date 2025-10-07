import { Component } from '@angular/core';

@Component({
  selector: 'app-basic',
  imports: [],
  templateUrl: './basic.html',
  styleUrl: './basic.css'
})
export class Basic {
  

  add(a: number, b: number): number {
    return a + b;
  }
  sub(a: number, b: number): number {
    return a - b;
  }
  multiply(a: number, b: number): number {
    return a * b;
  }
  div(a: number, b: number): number {
    if(b === 0)
      throw new Error('Cannot divide by zero');
    return a / b;
  }
}



