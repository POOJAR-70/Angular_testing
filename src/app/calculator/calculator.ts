import { Component } from '@angular/core';
import { MathService } from '../math-service';

@Component({
  selector: 'app-calculator',
  imports: [],
  templateUrl: './calculator.html',
  styleUrl: './calculator.css'
})
export class Calculator {
  constructor(private mathService: MathService) {}

  calculateSum(a:number,b:number):number{
     return this.mathService.add(a, b);
  }
  
  calculateMultiply(a:number,b:number):number{
    return this.mathService.multiply(a,b);
  }

}
