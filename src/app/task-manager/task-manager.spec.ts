import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { TaskManager } from './task-manager';
import { FormsModule } from '@angular/forms';

describe('TaskManager', () => {
let component:TaskManager;
let fixture:ComponentFixture<TaskManager>;

beforeEach(()=>{
  TestBed.configureTestingModule({
   
    imports:[FormsModule,TaskManager]
  });

  fixture = TestBed.createComponent(TaskManager);
  component=fixture.componentInstance;
  fixture.detectChanges();
});



  it('should display the initial tasks',()=>{
    const listItems = fixture.nativeElement.querySelectorAll('li');
    expect(listItems.length).toBe(2);
    expect(listItems[0].textContent).toContain('Learn Angular');
  });

  // it('should add new task when btn is clicked',()=>{
  //   component.newTask='Learn Java'
  //   fixture.detectChanges();
  //   const btn = fixture.debugElement.queryAll(By.css('button'));
  //  // button.triggerEventHandler('click',null);
  //    btn[1].nativeElement.click();
  //   fixture.detectChanges();
  //   const listItems = fixture.nativeElement.querySelectorAll('li');
  //   expect(listItems.length).toBe(3);
  //   expect(listItems[2].textContent).toContain('Learn Java');

  // });
  





});
