import { Component } from '@angular/core';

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

  }


