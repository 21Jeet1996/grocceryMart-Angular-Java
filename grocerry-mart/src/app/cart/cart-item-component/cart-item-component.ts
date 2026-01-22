import { Component, Signal } from '@angular/core';
import { CartItem } from '../../interface/cartItemModel';
import { CartService } from '../service/cart-service';
import { Product } from '../../interface/product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart-item-component',
  imports: [CommonModule],
  templateUrl: './cart-item-component.html',
  styleUrl: './cart-item-component.css',
})
export class CartItemComponent {

  cart$!: Signal<CartItem[]>;

  constructor(private cartService: CartService){
    this.cart$ = this.cartService.cart$;
  }

   updateCartProductQuantity(quantity: number, product: Product) {
    this.cartService.addToCart(quantity, product);
  }

}
