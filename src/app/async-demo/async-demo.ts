import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { from ,timer} from 'rxjs';

@Component({
  selector: 'app-async-demo',
  imports: [CommonModule],
  templateUrl: './async-demo.html',
  styleUrl: './async-demo.css'
})
export class AsyncDemo {
  message ="Waiting..."
  fetchData:string='';
  isLoading:boolean=true;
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

    timer(3000).subscribe(()=>{
      this.fetchData='Timer function executed...'

    })
  }
  

  }


