import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductList } from './product-list';
import { ProductService } from '../service/product-service';

describe('ProductList', () => {
  let component: ProductList;
  let service:ProductService
  let fixture: ComponentFixture<ProductList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductList],
      providers:[ProductService]
    })
    .compileComponents().then(()=>{
    fixture = TestBed.createComponent(ProductList);// instance creation
    component = fixture.componentInstance;//to access methods
    service = TestBed.inject(ProductService);
    fixture.detectChanges();

    })

   
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

it('should load products from service on init',()=>{
  const productList = service.getProducts();
  expect(component.products.length).toBe(productList.length)
});
it('should add a product',()=>{
  const initialLength = component.products.length;
  component.newProductName ='Phone';
  component.newProductPrice =2400;
  component.addProduct();

  expect(component.products.length).toBe(initialLength+1);
  expect(component.products[component.products.length -1 ].name).toBe('Phone');
});
// it('should delete a product',()=>{
//   component.products=[
//     {name:'Laptop',price:6500},
//     {name:'keyboard',price:6500}
//   ];

//   component.deleteProduct(0);
//   expect(component.products.length).toBe(1);
//   expect(component.products[0].name).toBe('keyboard');
// })

});
