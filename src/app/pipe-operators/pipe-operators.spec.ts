import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipeOperators } from './pipe-operators';

describe('PipeOperators', () => {
  let component: PipeOperators;
  let fixture: ComponentFixture<PipeOperators>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PipeOperators]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PipeOperators);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
