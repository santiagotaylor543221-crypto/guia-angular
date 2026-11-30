import { Component } from '@angular/core';


interface Product{
  id:number;
  name:string;
  price:number;

}
@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})



export class Products {
  protected readonly products: Product[] = [
    {id: 1, name: 'Camisa', price: 9999},
    {id: 2, name: 'Pantalon', price: 15000},
    {id: 3, name: 'Camisa de botones', price: 15000},
    {id: 4, name: 'Bermuda', price: 9999},
    {id: 5, name: 'Gorra', price: 9999},
    
  ];

}
