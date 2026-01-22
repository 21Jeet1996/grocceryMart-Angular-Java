import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path:'home',
    loadComponent:()=>import('./home/home').then(m=>m.Home),
    title:'Groceries Delivered – Home'

  },
  {
    path: '',
    redirectTo:'home',
    pathMatch:'full',
  },
  {
    path: 'categories',
    loadComponent: () => import('./categories/categories').then(m => m.Categories),
    title: 'Categories'
  },
  {
    path: 'cart',
    loadComponent: () => import('./cart/cart').then(m => m.Cart),
    title: 'Cart'
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile').then(m => m.Profile),
    title: 'Profile'
  },
  {
    path: 'wishlist',
    loadComponent: () => import('./wishlist/wishlist').then(m => m.Wishlist),
    title: 'Wishlist'
  },
  {
    path: 'notifications',
    loadComponent: () => import('./notifications/notifications').then(m => m.Notifications),
    title: 'Notifications'
  },
  {
    path: 'login',
    loadComponent: () => import('./login-component/login-component').then(m=>m.LoginComponent),
    title: 'Login'
  }
];
