import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CategoriesService } from './service/categories-service';
import { Category } from '../interface/productCategory';
import { CommonModule } from '@angular/common';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { Observable, of } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Product } from '../interface/product';
import { CartService } from '../cart/service/cart-service';


@Component({
  selector: 'app-categories',
  imports: [CommonModule,
    RouterModule,
    MatSidenavModule,
    MatButtonModule,
    MatToolbarModule,
    MatIconModule,
    MatListModule,
    MatTooltipModule
  ],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {

  categoriesList: Category[] = [];
  productList$: Observable<Product[]> = of([]);
  isMobile$: Observable<boolean>;
  selectedCategory: Category | null = null;
  successMessage: string = "";

  constructor(private categoriesService: CategoriesService, private cartService: CartService,
    private breakpointObserver: BreakpointObserver) {
    this.isMobile$ = this.breakpointObserver.observe('(max-width: 600px)')
      .pipe(
        map(result => result.matches),
        shareReplay()
      );
  }

  ngOnInit() {
    this.getCategoriesList();
    this.getAllProducts();
  }

  selectCategory(category: Category) {
    this.selectedCategory = category;
  }

  getCategoriesList() {
    this.categoriesService.getCategoriesList().subscribe(data => {
      this.categoriesList = data;
      //this.productList$ = data.flatMap(cat=>cat.products)
      // console.log('Fetch categories:', this.productList);
    },
      err => {
        console.error('Error fetching data:', err);
      }
    )
  }

  getAllProducts() {
    this.productList$ = this.categoriesService.getCategoriesList().pipe(map(data => data.flatMap(cat => cat.products)))
    console.log(this.productList$);
  }

  addToCart(product: Product) {
    //   this.cartService.addToCart(product).subscribe({
    //     next: data => {
    //       this.successMessage = data;
    //     },
    //     error: err => {
    //       console.error('error to fetch the data ', err);
    //     }
    //   });
    this.cartService.addToCart(1,product);
  }

}
