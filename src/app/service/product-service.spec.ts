import { TestBed } from '@angular/core/testing';

import { ProductService } from './product-service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    // TestBed.configureTestingModule({
    //   providers:[ProductService]
    // });
    // service = TestBed.inject(ProductService);
    service = new ProductService();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return initial products',() =>{
    const products = service.getProducts();
    expect(products.length).toBeGreaterThan(0);
  });

  it('should add a new product',()=>{
    const initialCount = service.getProducts().length;
    service.addProducts('headphones',200);
    const newCount = service.getProducts().length;
    expect(newCount).toBe(initialCount + 1);

  });

  it('should delete a product',()=>{
    service.addProducts('Camera',9000);
    const countBefore = service.getProducts().length;
    service.deleteProduct(0);
    const countAfter =service.getProducts().length;
    expect(countAfter).toBe(countBefore - 1);
  })
});
