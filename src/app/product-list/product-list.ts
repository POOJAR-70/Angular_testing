import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import {  HttpClientModule } from '@angular/common/http';
import { ProductService } from '../service/product-service';
// import { ProductService } from '../service/product-service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [FormsModule, CommonModule,HttpClientModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  products: any[] = [];
  newProductName = '';
  newProductPrice: number | null = null;
  errorMessage = '';

  constructor(private productService: ProductService) { }

  ngOnInit(){
    this.products = this.productService.getProducts(); // getting products from service
    // this.loadProducts();

  }
  addProduct(){
    if(this.newProductName.trim() && this.newProductPrice != null){
      this.productService.addProducts(this.newProductName,this.newProductPrice);
      this.products = this.productService.getProducts();
      this.newProductName='';
      this.newProductPrice = null;
    }
    else{
      this.errorMessage = 'Enter both the name and price';
    }
  }

  deleteProduct(index:number){
    this.productService.deleteProduct(index);
    return 1;
  }

  // ngOnInit(): void {
  //   this.loadProducts();
  // }

  // loadProducts() {
  //   this.productService.getProducts().subscribe(data => {
  //     this.products = data;
  //   });
  // }

  // addProduct() {
  //   if (this.newProductName && this.newProductPrice != null) {
  //     const newProduct = {
  //       name: this.newProductName,
  //       price: this.newProductPrice
  //     };

  //     this.productService.addProduct(newProduct).subscribe(() => {
  //       this.loadProducts(); // refresh list
  //       this.newProductName = '';

  //       this.newProductPrice = null;
  //       this.errorMessage = '';
  //     });
  //   } 
  // }
  
  // deleteProduct(index: number) {
  //   this.productService.deleteProduct(index).subscribe(() => {
  //     this.loadProducts(); // refresh list
  //   });
  // }




}
