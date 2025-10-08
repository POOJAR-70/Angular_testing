// import { TestBed } from '@angular/core/testing';

// import { ProductHttp } from './product-http';
// import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';


// describe('ProductHttp', () => {
//   let service: ProductHttp;
//   let httpMock:HttpTestingController;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       imports:[HttpClientTestingModule],
//       providers:[ProductHttp]
//     });
//     service = TestBed.inject(ProductHttp);
//     httpMock=TestBed.inject(HttpTestingController);
//   });
//   afterEach(()=>{
//     httpMock.verify();
//   });

//   it('should be created', () => {
//     expect(service).toBeTruthy();
//   });


//   it('should fetch products from JSON',()=>{
//     const mockProducts =[
//       {name:'Cam',price:9000},
//       {name:'headphone',price:2000}
//     ];
//     service.getProducts().subscribe(res =>{
//       expect(res.length).toBe(2);
//       expect(res).toEqual(mockProducts);
//     });
//     const req = httpMock.expectOne('assets/product.json');
//     expect(req.request.method).toBe('GET');
//     req.flush(mockProducts);

//   });


//   it('should add product',()=>{
//     const newProduct = {name:'Phone',price:12000};
//     service.addProduct(newProduct).subscribe(res =>{
//       expect(res).toEqual(newProduct);
//     });

//     const req = httpMock.expectOne('assets/product.json');
//     expect(req.request.method).toBe('POST');
//     req.flush(newProduct);

//   });


//   it('should delete the product',()=>{
//     const productId = 1;
//     service.deleteProduct(productId).subscribe(res=>{
//       expect(res).toEqual(1);
//     });
    
//     const req = httpMock.expectOne(`assets/product.json/${productId}`);
//     expect(req.request.method).toBe('DELETE');
//     req.flush(1);
//   });

//   afterEach(() => {
//     httpMock.verify()

//   })
// });
