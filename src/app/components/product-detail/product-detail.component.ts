import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/models';
import { GroceryService } from '../../services/grocery.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="product" class="detail-container">
      <button (click)="goBack.emit()" class="back-btn">← Back</button>
      
      <div class="content">
        <img [src]="product.imageUrl" [alt]="product.name">
        <div class="info">
          <h2>{{ product.name }}</h2>
          <p class="description">{{ product.description }}</p>
          <div class="price-stock">
            <span class="price">{{ product.price | currency }}</span>
            <span class="stock" [ngClass]="{'low-stock': product.stock < 10}">
              Stock: {{ product.stock }}
            </span>
          </div>
          
          <button (click)="onAddToCart()" [disabled]="product.stock === 0" class="add-btn">
            {{ product.stock > 0 ? 'Add to Cart' : 'Out of Stock' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .detail-container { padding: 20px; max-width: 800px; margin: 0 auto; }
    .content { display: flex; gap: 40px; margin-top: 20px; }
    img { width: 300px; height: 300px; object-fit: cover; border-radius: 8px; }
    .info { flex: 1; }
    .price { font-size: 1.5em; font-weight: bold; color: #333; }
    .stock { margin-left: 20px; color: #666; }
    .low-stock { color: orange; font-weight: bold; }
    .add-btn { display: block; margin-top: 20px; padding: 15px 30px; background: #28a745; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 1.1em; }
    .add-btn:disabled { background: #ccc; }
    .back-btn { background: none; border: none; cursor: pointer; text-decoration: underline; color: #007bff; }
  `]
})
export class ProductDetailComponent {
  @Input() product: Product | null = null;
  @Output() goBack = new EventEmitter<void>();

  constructor(private groceryService: GroceryService) {}

  onAddToCart() {
    if (this.product) {
      this.groceryService.addToCart(this.product);
    }
  }
}
