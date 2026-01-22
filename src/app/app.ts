import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { CartComponent } from './components/cart/cart.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { Orders } from './components/orders/orders';
import { Product } from './models/models';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    NavbarComponent,
    ProductListComponent,
    ProductDetailComponent,
    CartComponent,
    CheckoutComponent,
    AdminDashboardComponent,
    Orders
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'ShopGro';
  currentPage = 'home';
  selectedProduct: Product | null = null;

  onNavigate(page: string) {
    this.currentPage = page;
    this.selectedProduct = null;
  }

  onGoBackFromDetail() {
    this.selectedProduct = null;
    this.currentPage = 'home';
  }
}
