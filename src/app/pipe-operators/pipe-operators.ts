import { Component } from '@angular/core';
import { of,map } from 'rxjs';

@Component({
  selector: 'app-pipe-operators',
  imports: [],
  templateUrl: './pipe-operators.html',
  styleUrl: './pipe-operators.css'
})
export class PipeOperators {
  ngOnInit():void{
    const obs$ = of('London','India');
    const newObs$ = obs$.pipe(map(str=>str.toUpperCase()));
    newObs$.subscribe(val=>{
      console.log('Pipeable',val);
    })

  }

}