import { Component, OnInit, Output, EventEmitter } from '@angular/core';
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
    .cart-container { padding: 20px; max-width: 800px; margin: 0 auto; background-color: var(--background); min-height: calc(100vh - 60px); }
    .empty-cart { text-align: center; padding: 40px; color: var(--text-light); font-size: 1.1rem; }
    .cart-items { background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .cart-item { display: flex; align-items: center; padding: 15px; border-bottom: 1px solid var(--border); gap: 20px; }
    .cart-item:last-child { border-bottom: none; }
    .item-img { width: 80px; height: 80px; object-fit: cover; border-radius: 6px; }
    .item-details { flex: 1; }
    .item-details h3 { color: var(--text); margin-bottom: 4px; }
    .item-details p { color: var(--primary); font-weight: 600; }
    .quantity-controls { display: flex; align-items: center; gap: 10px; }
    .quantity-controls button { width: 30px; height: 30px; background: var(--primary); color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; transition: background-color 0.2s; }
    .quantity-controls button:hover { background: var(--primary-hover); }
    .quantity-controls button:disabled { background: var(--border); color: var(--text-light); }
    .quantity-controls span { min-width: 30px; text-align: center; font-weight: 600; }
    .item-total { font-weight: bold; color: var(--text); min-width: 80px; text-align: right; }
    .remove-btn { color: white; background: var(--danger); border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; transition: background-color 0.2s; }
    .remove-btn:hover { background: var(--danger-hover); }
    .cart-summary { margin-top: 30px; text-align: right; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .cart-summary h3 { color: var(--text); margin-bottom: 15px; }
    .checkout-btn { background: var(--success); color: white; padding: 15px 30px; border: none; border-radius: 6px; font-size: 1.1em; cursor: pointer; font-weight: 600; transition: background-color 0.2s; }
    .checkout-btn:hover { background: var(--success-hover); }
  `]
})
export class CartComponent implements OnInit {
  @Output() navigateEvent = new EventEmitter<string>();
  cartItems: CartItem[] = [];
  totalAmount: number = 0;

  constructor(private groceryService: GroceryService) { }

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
    this.navigateEvent.emit('checkout');
  }
}
