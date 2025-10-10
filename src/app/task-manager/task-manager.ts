import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-manager',
  imports: [FormsModule,CommonModule],
  templateUrl: './task-manager.html',
  styleUrl: './task-manager.css'
})
export class TaskManager {
  tasks =[
    {title:'Learn Angular',completed:true},
    {title:'Learn Unit Testing',completed:false}
  ];
  newTask='';
  addTask(){
    if(this.newTask.trim()){
      this.tasks.push({title:this.newTask,completed:false});
      this.newTask='';
    }
  }
  markComplete(index:number){
    this.tasks[index].completed=true;
  }

}
