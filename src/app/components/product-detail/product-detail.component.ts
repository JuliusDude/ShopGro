import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/models';
import { GroceryService } from '../../services/grocery.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetailComponent {
  @Input() product: Product | null = null;
  @Output() goBack = new EventEmitter<void>();

  constructor(private groceryService: GroceryService) { }

  onAddToCart() {
    if (this.product) {
      this.groceryService.addToCart(this.product);
    }
  }
}
