// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class ProductHttp {
//   private apiUrl = 'assets/product.json';
//   constructor(private http:HttpClient){}

//   getProducts():Observable<any[]>{
//     return this.http.get<any[]>(this.apiUrl);
//   }
  
//   addProduct(product: { name: string; price: number }): Observable<any> {
   
//     return this.http.post(this.apiUrl, product);
//   }

//   // DELETE product (simulated)
//   deleteProduct(id: number): Observable<any> {
    
//     return this.http.delete(`${this.apiUrl}/${id}`);
//   }

  
// }
