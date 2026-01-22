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
    .product-list-container { padding: 20px; background-color: var(--background); min-height: calc(100vh - 60px); }
    .filters { display: flex; gap: 20px; margin-bottom: 20px; padding: 20px; background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .filter-group { flex: 1; }
    .filter-group label { display: block; margin-bottom: 8px; font-weight: 600; color: var(--text); }
    .filter-group select, .filter-group input { width: 100%; padding: 8px; border: 1px solid var(--border); border-radius: 6px; }
    .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
    .product-card { border: 1px solid var(--border); padding: 15px; border-radius: 8px; text-align: center; background: white; box-shadow: 0 1px 3px rgba(0,0,0,0.1); transition: transform 0.2s, box-shadow 0.2s; }
    .product-card:hover { transform: translateY(-2px); box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
    .product-image { height: 150px; background-size: cover; background-position: center; margin-bottom: 10px; background-color: var(--background); border-radius: 6px; }
    .price { font-size: 1.2rem; font-weight: bold; color: var(--primary); margin: 8px 0; }
    .in-stock { color: var(--success); font-weight: 600; }
    .out-of-stock { color: var(--danger); font-weight: 600; }
    button { background: var(--primary); color: white; border: none; padding: 10px; cursor: pointer; border-radius: 6px; width: 100%; font-weight: 600; transition: background-color 0.2s; }
    button:hover { background: var(--primary-hover); }
    button:disabled { background: var(--border); cursor: not-allowed; color: var(--text-light); }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: Category[] = [];

  selectedCategory: number | null = null;
  maxPriceFilter: number = 100;

  constructor(private groceryService: GroceryService) { }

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
