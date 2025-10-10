import { Component } from '@angular/core';
import { Observable ,of} from 'rxjs';
import {  CommonModule } from '@angular/common';
@Component({
  selector: 'app-demo',
  imports: [CommonModule],
  templateUrl: './demo.html',
  styleUrl: './demo.css'
})
export class Demo {
  // observable = new Observable<number>(observer =>{
  //   let count =0;
  //   setInterval(()=>{
  //     observer.next(count ++);
  //   },1000)
  // });
  // constructor(){
  //   const obs=this.observable.subscribe((data)=>{
  //     console.log('Data - ',data)
  //   });

  //   setTimeout(()=>{
  // obs.unsubscribe();
  // console.log('unsubscribed')
  //   },6000);
  // }
  value$:Observable<number[]>;
  
  constructor(){
    this.value$=new Observable<number[]>((observer)=>{
      setTimeout(()=>{
        observer.next([1,2,3,4,5]);
        observer.complete();
      },1000);
    });

    const data$=of({name:'user',age:65},[1,2,3]);
    data$.subscribe((val)=>console.log(val));
  }
  

 
}
