import { Component, Signal, signal, ViewChild, ViewContainerRef } from '@angular/core';
import { CartService } from './service/cart-service';
import { Product } from '../interface/product';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CartItem } from '../interface/cartItemModel';
import { AuthSecurity } from '../service/securityServices/auth-security';
import { AddressComponent } from '../common/address-component/address-component';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { PaymentComponent } from "../common/payment-component/payment-component";
import { CartItemComponent } from "./cart-item-component/cart-item-component";

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterModule, MatIconModule, MatStepperModule, MatButtonModule, MatInputModule, AddressComponent, PaymentComponent, CartItemComponent],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {

 // @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;
  selectIndex = signal(0);
  successMessage: string = "";
  cart$!: Signal<CartItem[]>;
  isSelcetAddress: boolean = false;

  constructor(private cartService: CartService, private autheSecurity: AuthSecurity, private router: Router) {
    this.cart$ = this.cartService.cart$;
  }

  ngOnInit() {
  }

  getCartForProduct() {
    // this.cartProduct = this.cartService.cart$();
    //  console.log("List of the product is available in cart", this.cartProduct);
    // this.cartService.addToCart(product).subscribe({
    //   next: data => {
    //     this.successMessage = data;
    //   },
    //   error: err => {
    //     console.error('error to fetch the data ', err);
    //   }
    // });
  }

  placedOrder() {
  //  this.container.clear();
    if (this.autheSecurity.isAuthenticated()) {
     // this.isSelcetAddress = true;
    //  this.container.createComponent(AddressComponent);
      this.selectIndex.set(1);
    } else {
      this.router.navigate(['login']);
    }
  }
}
