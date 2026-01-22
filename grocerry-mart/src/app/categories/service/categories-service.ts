import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../../interface/productCategory';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {

  constructor(private httpClient: HttpClient){}

  getCategoriesList(): Observable<Category[]>{
   // return [...new Set(products.map(p=>p.category))];
   return this.httpClient.get<Category[]>('http://localhost:8080/product/getProducts');
  }  
}
