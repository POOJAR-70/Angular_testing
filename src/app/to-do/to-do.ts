import { CommonModule } from '@angular/common';
import { Component, effect, signal, untracked, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-to-do',
  imports: [CommonModule,FormsModule],
  templateUrl: './to-do.html',
  styleUrl: './to-do.css'
})
export class ToDo {

  //signal 
  todo:'' | undefined;
  todos:WritableSignal<string[]>=signal([]);

  addToDo(todo:HTMLInputElement):void{
    const item=todo.value;
    this.todos.update((todos)=>[item,...todos]);
    todo.value='';
    todo.focus();

  }
  removeToDo(index:number){
    this.todos.update(todos =>[...todos.slice(0,index),...todos.slice(index+1)

    ])
  }

//effect()
  enableListener =signal(false);
  constructor(){
    if(typeof window !== 'undefined'){
      effect((onCleanup)=>{
        if(this.enableListener()){
          const listener =()=>console.log('Event triggered');
          window.addEventListener('click',listener);
          console.log('Listener added');

          onCleanup(()=>{
            window.removeEventListener('click',listener);
            console.log('Event listener removed');

          })
        }
      });
    }
    console.log('Initial state: listerner disabled');
    setTimeout(()=>{
      this.enableListener.set(true);
      console.log('Signal set true:enabled ')
    },1000);

    setTimeout(()=>{
      this.enableListener.set(false);
      console.log('Signal set false :disabled ')

    },5000)
  }



  //untracking

  //  username =signal('Pooja');
  //  count =signal(0);

  //  effect(()=>{
  //   const user= untracked(()=>username());
  //  });

}
