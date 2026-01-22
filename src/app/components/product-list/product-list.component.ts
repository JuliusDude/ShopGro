import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GroceryService } from '../../services/grocery.service';
import { Product, Category } from '../../models/models';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="product-list-container">
      <h2>Products</h2>
      
      <div class="filters">
        <div class="filter-group">
          <label>Category:</label>
          <select [(ngModel)]="selectedCategory" (change)="applyFilters()">
            <option [ngValue]="null">All</option>
            <option *ngFor="let cat of categories" [ngValue]="cat.id">{{ cat.name }}</option>
          </select>
        </div>
        
        <div class="filter-group">
          <label>Max Price: {{ maxPriceFilter | currency }}</label>
          <input type="range" min="0" max="100" [(ngModel)]="maxPriceFilter" (input)="applyFilters()">
        </div>
      </div>

      <div class="products-grid">
        <div *ngFor="let product of filteredProducts" class="product-card">
          <div [ngStyle]="{'background-image': 'url(' + product.imageUrl + ')'}" class="product-image"></div>
          <h3>{{ product.name }}</h3>
          <p class="price">{{ product.price | currency }}</p>
          <p [ngClass]="{'in-stock': product.stock > 0, 'out-of-stock': product.stock === 0}">
            {{ product.stock > 0 ? 'In Stock (' + product.stock + ')' : 'Out of Stock' }}
          </p>
          
          <button (click)="addToCart(product)" [disabled]="product.stock === 0">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-list-container { padding: 20px; }
    .filters { display: flex; gap: 20px; margin-bottom: 20px; padding: 10px; background: #f5f5f5; border-radius: 8px; }
    .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
    .product-card { border: 1px solid #ddd; padding: 15px; border-radius: 8px; text-align: center; }
    .product-image { height: 150px; background-size: cover; background-position: center; margin-bottom: 10px; background-color: #eee; }
    .in-stock { color: green; }
    .out-of-stock { color: red; }
    button { background: #007bff; color: white; border: none; padding: 10px; cursor: pointer; border-radius: 4px; width: 100%; }
    button:disabled { background: #ccc; cursor: not-allowed; }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: Category[] = [];
  
  selectedCategory: number | null = null;
  maxPriceFilter: number = 100;

  constructor(private groceryService: GroceryService) {}

  ngOnInit(): void {
    this.products = this.groceryService.getProducts();
    this.categories = this.groceryService.getCategories();
    this.applyFilters();
  }

  applyFilters() {
    this.filteredProducts = this.products.filter(p => {
      const matchCategory = this.selectedCategory ? p.categoryId === this.selectedCategory : true;
      const matchPrice = p.price <= this.maxPriceFilter;
      return matchCategory && matchPrice;
    });
  }

  addToCart(product: Product) {
    this.groceryService.addToCart(product);
    alert(`${product.name} added to cart!`);
  }
}
