import { Component } from '@angular/core';
import { from } from 'rxjs';

@Component({
  selector: 'app-async-demo',
  imports: [],
  templateUrl: './async-demo.html',
  styleUrl: './async-demo.css'
})
export class AsyncDemo {
  message ="Waiting..."

  updateMsg(){
    
   setTimeout(() => {
      this.message = 'Updated!';
    }, 2000);
  }

  ngOnInit():void{
    const m = new Map();
    m.set(1,'Hello');
    m.set(2,'Map observable');
    const mapObs = from(m);
    mapObs.subscribe((val)=>console.log(val));
  }

  }


