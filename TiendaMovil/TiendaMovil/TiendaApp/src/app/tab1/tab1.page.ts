import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';   
import { IonicModule } from '@ionic/angular';    
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,   
  imports: [CommonModule, IonicModule]  
})
export class Tab1Page {
  products = [
    { name: 'iPhone 14 Pro', price: 4500000 },
    { name: 'Samsung Galaxy S23', price: 3800000 },
    { name: 'Motorola G54', price: 950000 }
  ];

  constructor(private cartService: CartService) {}

  addToCart(product: any) {
    this.cartService.addToCart(product);  // 🔥 aquí el cambio
    console.log('Producto agregado:', product);
  }
}