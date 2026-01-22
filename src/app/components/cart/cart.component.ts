import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GroceryService } from '../../services/grocery.service';
import { CartItem } from '../../models/models';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="cart-container">
      <h2>Shopping Cart</h2>
      
      <div *ngIf="cartItems.length === 0" class="empty-cart">
        Your cart is empty.
      </div>

      <div *ngIf="cartItems.length > 0">
        <div class="cart-items">
          <div *ngFor="let item of cartItems" class="cart-item">
            <img [src]="item.product.imageUrl" [alt]="item.product.name" class="item-img">
            <div class="item-details">
              <h3>{{ item.product.name }}</h3>
              <p>{{ item.product.price | currency }}</p>
            </div>
            
            <div class="quantity-controls">
              <button (click)="updateQuantity(item, -1)">-</button>
              <span>{{ item.quantity }}</span>
              <button (click)="updateQuantity(item, 1)" [disabled]="item.quantity >= item.product.stock">+</button>
            </div>
            
            <div class="item-total">
              {{ item.product.price * item.quantity | currency }}
            </div>
            
            <button class="remove-btn" (click)="removeItem(item.product.id)">Remove</button>
          </div>
        </div>

        <div class="cart-summary">
          <h3>Total: {{ totalAmount | currency }}</h3>
          <!-- Navigation to checkout would normally be a routerLink -->
          <button class="checkout-btn" (click)="proceedToCheckout()">Proceed to Checkout</button> 
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-container { padding: 20px; max-width: 800px; margin: 0 auto; }
    .cart-item { display: flex; align-items: center; padding: 15px; border-bottom: 1px solid #eee; gap: 20px; }
    .item-img { width: 80px; height: 80px; object-fit: cover; }
    .item-details { flex: 1; }
    .quantity-controls { display: flex; align-items: center; gap: 10px; }
    .quantity-controls button { width: 30px; height: 30px; }
    .remove-btn { color: red; background: none; border: 1px solid red; padding: 5px 10px; border-radius: 4px; cursor: pointer; }
    .cart-summary { margin-top: 30px; text-align: right; }
    .checkout-btn { background: #28a745; color: white; padding: 15px 30px; border: none; border-radius: 5px; font-size: 1.1em; cursor: pointer; }
  `]
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  totalAmount: number = 0;

  constructor(private groceryService: GroceryService) {}

  ngOnInit(): void {
    this.groceryService.cart$.subscribe(items => {
      this.cartItems = items;
      this.totalAmount = this.groceryService.getCartTotal();
    });
  }

  updateQuantity(item: CartItem, change: number) {
    this.groceryService.updateCartQuantity(item.product.id, item.quantity + change);
  }

  removeItem(productId: number) {
    this.groceryService.removeFromCart(productId);
  }

  proceedToCheckout() {
    // Logic to navigate to checkout
    console.log('Navigate to checkout');
  }
}
