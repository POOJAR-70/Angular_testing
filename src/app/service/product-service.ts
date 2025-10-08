import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products =[ //array of products
    {name:'Iphone',price:65000},
    {name:'Laptop',price:250000},
    {name:'Tv',price:25000}
  ];

  //get all products
  getProducts(){
    return this.products;
  }
  //add products
  addProducts(name:string,price:number){
    const newProduct = {name,price};
    this.products.push(newProduct);
  }
  //delete product based on index
  deleteProduct(index:number){
    this.products.splice(index,1);
  }

  
}
