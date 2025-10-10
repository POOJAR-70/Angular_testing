import { ComponentFixture, fakeAsync, TestBed,tick } from '@angular/core/testing';

import { AsyncDemo } from './async-demo';

describe('AsyncDemo', () => {
  let component: AsyncDemo;
  let fixture: ComponentFixture<AsyncDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsyncDemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsyncDemo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update the message',fakeAsync(()=>{
    component.updateMsg();
    tick(2000);
    fixture.detectChanges();

    const para = fixture.nativeElement.querySelector('p');
    expect(para.textContent).toBe('Updated!');

  }))
});
