import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Basic } from './basic';

describe('Basic', () => {
  // let component: Basic;
  // let fixture: ComponentFixture<Basic>;

  // beforeEach(async () => {
  //   await TestBed.configureTestingModule({
  //     imports: [Basic]
  //   })
  //   .compileComponents();

  //   fixture = TestBed.createComponent(Basic);
  //   component = fixture.componentInstance;
  //   fixture.detectChanges();
  // });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });

  
  let basic: Basic;

  beforeEach(() => {
    basic = new Basic();
  });

  it('should add two numbers correctly', () => {
    expect(basic.add(10, 3)).toBe(13);
  });
    it('should subtract two numbers correctly', () => {
    expect(basic.sub(4, 3)).toBe(1);
  });

    it('should multiply two numbers correctly', () => {
    expect(basic.multiply(2, 3)).toBe(6);
  });

    it('should divide two numbers correctly', () => {
    expect(basic.div(6, 3)).toBe(2);
  });

  it('should throw an error',()=>{
    expect(() => basic.div(20,0)).toThrowError("Cannot divide by zero");
  })

});
//spies on jasmine
describe('Basics on spy',()=>{
  let basic:Basic;

  beforeEach(()=>{
    basic=new Basic();
  });

  it('should spy on add method',()=>{
    const spy=spyOn(basic,'add').and.returnValue(10);
    const result = basic.add(2,3);
    expect(spy).toHaveBeenCalled();//verify the spy is called
    expect(spy).toHaveBeenCalledWith(2,3);

    expect(result).toBe(10);// checks
  })


});