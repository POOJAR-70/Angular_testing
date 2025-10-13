import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductList } from './product-list/product-list';
import { FormsModule } from '@angular/forms';
import { TaskManager } from './task-manager/task-manager';
import { AsyncDemo } from './async-demo/async-demo';
import { Observable } from 'rxjs';
import { Demo } from './demo/demo';
import { PipeOperators } from './pipe-operators/pipe-operators';
import { ToDo } from './to-do/to-do';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductList,FormsModule,TaskManager,AsyncDemo,Demo,PipeOperators,ToDo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('product-list-app');
  // constructor(){
  //   const observable = new Observable((observer)=>{
  //     console.log('Observable executed');
  //   }).subscribe();
  // }
  observable = new Observable(observer=>{
    observer.next('Hello');
    observer.error('error occured');
    observer.complete();
  }).subscribe({
    next(value){
      console.log('Received',value)
    },
    error(err){
      console.log('Error:',err)
    },
    complete(){
      console.log('completed')
    }
  });

 

  
}
