import { Injectable, signal } from '@angular/core';
import { Product } from '../../interface/product';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CartItem } from '../../interface/cartItemModel';
import { AuthSecurity } from '../../service/securityServices/auth-security';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  addProductToCart = signal<CartItem[]>([]);
  public readonly cart$ = this.addProductToCart.asReadonly();

  constructor(private httpClient:HttpClient, private authSecurity: AuthSecurity){
  }
  
  // addToCart(product: Product):Observable<string>{
  //   this.addProductToCart.update(item => [...item, product]);
  //   return this.httpClient.post<string>('',product);
  // }

  addToCart(quantity:number, product: Product){
    //this.addProductToCart.update(item => [...item, product]);

    this.addProductToCart.update(items=>{
      const index = items.findIndex(i=>i.product.id===product.id);
      if(index>-1){
        const update = [...items];
        update[index]={
          ...update[index],
          quantity: update[index].quantity+quantity
        };
        return update.filter(cr=>cr.quantity>0);
      }else{
        return [...items,{ id:product.id, product, quantity:quantity} ];
      }
    });
  }

  getCart():Observable<Product[]>{
    return this.httpClient.get<Product[]>('');
  }

  test():Observable<string>{
   // console.log("sussdvds***",this.authSecurity.accessToken());
    return this.httpClient.get<string>('http://localhost:8081/api/user/profile');
  }
}
