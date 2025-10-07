import { TestBed } from '@angular/core/testing';
import { Calculator } from './calculator';
import { MathService } from '../math-service';

describe('spy on MathService', () => {
  let calculator: Calculator;
  let mathService: jasmine.SpyObj<MathService>;// fake version of MathService.It has spy methods like add and multiply.
//I want to mock behavior and track calls.

  beforeEach(() => {
    //  Create the spy object first
    const spy = jasmine.createSpyObj('MathService', ['add', 'multiply']);

    //  Configure TestBed inside beforeEach
    TestBed.configureTestingModule({
      providers: [
        Calculator,
        { provide: MathService, useValue: spy }
      ]
    });

    //  Inject services
    calculator = TestBed.inject(Calculator);
    mathService = TestBed.inject(MathService) as jasmine.SpyObj<MathService>;
  });

  it('should spy on add method', () => {
    mathService.add.and.returnValue(100);

    const result = calculator.calculateSum(10, 20);

    expect(mathService.add).toHaveBeenCalledWith(10, 20);
    expect(result).toBe(100);
  });

  it('should spy on multiply method', () => {
    mathService.multiply.and.returnValue(200);

    const result = calculator.calculateMultiply(10, 20);

    expect(mathService.multiply).toHaveBeenCalledWith(10, 20);
    expect(result).toBe(200);
  });
});